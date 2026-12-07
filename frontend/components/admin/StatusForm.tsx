"use client";

import { useEffect, useId, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useWaitForTransactionReceipt, useWriteContract } from "wagmi";
import { beneficiaryRegistryAbi } from "@/lib/abi";
import { REGISTRY } from "@/lib/contracts";
import { shortenHex } from "@/lib/format";
import { fetchPendingBeneficiaries } from "@/lib/graphql";
import { text, type Language } from "@/lib/i18n/text";
import { parseContractError } from "@/lib/web3-helpers";
import { actionPill, ReasonLine } from "@/components/ui/ActionParts";
import { ErrorNotice } from "@/components/ui/ErrorNotice";
import { Select, type SelectOption } from "@/components/ui/Select";
import { TxPill } from "@/components/ui/TxPill";
import { cardCls, inputCls, labelCls } from "./styles";
import { useBeneficiaryLookup } from "./useBeneficiaryLookup";

/** BeneficiaryStatus values a verifier can set (Pending is only the starting state). */
type NewStatus = "1" | "2" | "3";

export function StatusForm({ lang }: { lang: Language }) {
  const { common, admin } = text[lang];
  const ids = { idHash: useId(), status: useId(), reason: useId(), heading: useId() };
  const [idHashInput, setIdHashInput] = useState("");
  const [status, setStatus] = useState<NewStatus>("1");
  const lookup = useBeneficiaryLookup(idHashInput);

  const { writeContract, data: hash, isPending, error: writeError, reset } = useWriteContract();
  const { isLoading: isConfirming, isSuccess, error: confirmError } = useWaitForTransactionReceipt({ hash });
  const rawError = writeError || confirmError;
  const busy = isPending || isConfirming;

  const { refetch } = lookup;
  useEffect(() => {
    if (isSuccess) void refetch();
  }, [isSuccess, refetch]);

  // Only the live indexer knows which applications still wait; with the snapshot this list stays hidden.
  const { data: pending } = useQuery({
    queryKey: ["pending-beneficiaries"],
    queryFn: fetchPendingBeneficiaries,
    refetchInterval: 15_000,
  });

  const statusOptions: SelectOption<NewStatus>[] = [
    { value: "1", label: admin.statusNames[1], hint: admin.statusHints.verified },
    { value: "2", label: admin.statusNames[2], hint: admin.statusHints.rejected },
    { value: "3", label: admin.statusNames[3], hint: admin.statusHints.suspended },
  ];
  const currentName = lookup.status !== undefined ? admin.statusNames[lookup.status] : undefined;

  let reason: string | null = null;
  if (lookup.empty) reason = admin.reasons.needIdHash;
  else if (!lookup.valid) reason = admin.reasons.badIdHash;
  else if (lookup.checking) reason = admin.reasons.checkingId;
  else if (lookup.exists === false) reason = admin.reasons.notFound;
  else if (currentName && lookup.status === Number(status)) reason = admin.reasons.sameStatus(currentName);

  const clearSubmission = () => {
    if (hash || rawError) reset();
  };
  const chooseId = (value: string) => {
    clearSubmission();
    setIdHashInput(value);
  };

  return (
    <section aria-labelledby={ids.heading} className={cardCls}>
      <h2 id={ids.heading} className="text-title">
        {admin.update}
      </h2>

      {pending && pending.length > 0 && (
        <div className="rounded-card bg-plane-cream p-4">
          <p className="mb-2 font-mono text-label uppercase text-foreground/65">{admin.pending}</p>
          <ul className="divide-y divide-border">
            {pending.map((h) => (
              <li key={h} className="flex items-center justify-between gap-3 py-2 font-mono text-sm">
                <span className="min-w-0 truncate">{shortenHex(h)}</span>
                <button
                  type="button"
                  onClick={() => chooseId(h)}
                  aria-pressed={lookup.idHash.toLowerCase() === h.toLowerCase()}
                  className="shrink-0 rounded-full bg-plane-paper px-3 py-1 font-sans text-xs font-medium transition-colors hover:bg-page aria-pressed:bg-plane-ink aria-pressed:text-background dark:inset-ring dark:inset-ring-border dark:aria-pressed:inset-ring-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-verified"
                >
                  {admin.select}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div>
        <label htmlFor={ids.idHash} className={labelCls}>
          {admin.idHash}
        </label>
        <input
          id={ids.idHash}
          value={idHashInput}
          onChange={(e) => chooseId(e.target.value)}
          placeholder="0x…"
          spellCheck={false}
          autoComplete="off"
          aria-invalid={!lookup.empty && !lookup.valid}
          className={inputCls}
        />
        {lookup.exists && currentName && (
          <p className="mt-2 flex items-center gap-2 text-xs text-foreground/65">
            {admin.currentStatus}
            <span className="rounded-full bg-plane-cream px-2.5 py-0.5 font-medium text-foreground">{currentName}</span>
          </p>
        )}
      </div>

      <div>
        <span id={ids.status} className={labelCls}>
          {admin.newStatus}
        </span>
        <Select
          labelId={ids.status}
          value={status}
          options={statusOptions}
          onChange={(value) => {
            clearSubmission();
            setStatus(value);
          }}
        />
        <p className="mt-1.5 text-xs leading-relaxed text-foreground/65">{statusOptions.find((o) => o.value === status)?.hint}</p>
      </div>

      <div className="space-y-3">
        <button
          type="button"
          disabled={Boolean(reason) || busy || isSuccess}
          aria-describedby={reason && !isSuccess ? ids.reason : undefined}
          onClick={() =>
            writeContract({
              address: REGISTRY,
              abi: beneficiaryRegistryAbi,
              functionName: "perbaruiStatus",
              args: [lookup.idHash, Number(status)],
            })
          }
          className={`${actionPill} bg-accent-warning text-background enabled:hover:bg-accent-warning/90`}
        >
          {isPending ? common.confirmInWallet : isConfirming ? common.sending : isSuccess ? admin.updated : admin.updateButton}
        </button>

        {isSuccess && hash ? (
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-sm text-accent-verified">{admin.txRecorded}</p>
            <TxPill hash={hash} lang={lang} />
          </div>
        ) : (
          reason && !busy && <ReasonLine id={ids.reason}>{reason}</ReasonLine>
        )}

        {rawError && (
          <ErrorNotice title={admin.updateFailed} message={parseContractError(rawError, lang)} onClose={() => reset()} closeLabel={common.close} />
        )}
      </div>
    </section>
  );
}
