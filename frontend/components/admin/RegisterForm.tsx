"use client";

import { useEffect, useId, useState } from "react";
import { isAddress } from "viem";
import { useWaitForTransactionReceipt, useWriteContract } from "wagmi";
import { beneficiaryRegistryAbi } from "@/lib/abi";
import { REGISTRY } from "@/lib/contracts";
import { text, type Language } from "@/lib/i18n/text";
import { parseContractError } from "@/lib/web3-helpers";
import { actionPill, ReasonLine } from "@/components/ui/ActionParts";
import { ErrorNotice } from "@/components/ui/ErrorNotice";
import { Select, type SelectOption } from "@/components/ui/Select";
import { TxPill } from "@/components/ui/TxPill";
import { cardCls, hintCls, inputCls, labelCls, textareaCls } from "./styles";
import { useBeneficiaryLookup } from "./useBeneficiaryLookup";

type BeneficiaryType = "0" | "1";

export function RegisterForm({ lang }: { lang: Language }) {
  const { common, admin } = text[lang];
  const ids = { idHash: useId(), wallet: useId(), type: useId(), metadata: useId(), reason: useId(), heading: useId() };
  const [idHashInput, setIdHashInput] = useState("");
  const [wallet, setWallet] = useState("");
  const [btype, setBtype] = useState<BeneficiaryType>("0");
  const [metadataURI, setMetadataURI] = useState("");
  const lookup = useBeneficiaryLookup(idHashInput);

  const { writeContract, data: hash, isPending, error: writeError, reset } = useWriteContract();
  const { isLoading: isConfirming, isSuccess, error: confirmError } = useWaitForTransactionReceipt({ hash });
  const rawError = writeError || confirmError;
  const busy = isPending || isConfirming;

  const { refetch } = lookup;
  useEffect(() => {
    if (isSuccess) void refetch();
  }, [isSuccess, refetch]);

  const typeOptions: SelectOption<BeneficiaryType>[] = [
    { value: "0", label: admin.individual },
    { value: "1", label: admin.group },
  ];

  // The first thing that stops the transaction, in the order of the fields.
  const walletValue = wallet.trim();
  let reason: string | null = null;
  if (lookup.empty) reason = admin.reasons.needIdHash;
  else if (!lookup.valid) reason = admin.reasons.badIdHash;
  else if (lookup.checking) reason = admin.reasons.checkingId;
  else if (lookup.exists) reason = admin.reasons.alreadyRegistered;
  else if (!walletValue) reason = admin.reasons.needWallet;
  else if (!isAddress(walletValue)) reason = admin.reasons.badWallet;
  else if (!metadataURI.trim()) reason = admin.reasons.needMetadata;

  // Any edit starts a new submission.
  const clearSubmission = () => {
    if (hash || rawError) reset();
  };

  return (
    <section aria-labelledby={ids.heading} className={cardCls}>
      <h2 id={ids.heading} className="text-title">
        {admin.register}
      </h2>

      <div>
        <label htmlFor={ids.idHash} className={labelCls}>
          {admin.idHash}
        </label>
        <input
          id={ids.idHash}
          value={idHashInput}
          onChange={(e) => {
            clearSubmission();
            setIdHashInput(e.target.value);
          }}
          placeholder="0x…"
          spellCheck={false}
          autoComplete="off"
          aria-invalid={!lookup.empty && !lookup.valid}
          className={inputCls}
        />
        <p className={hintCls}>{admin.manualHash}</p>
      </div>

      <div>
        <label htmlFor={ids.wallet} className={labelCls}>
          {admin.wallet}
        </label>
        <input
          id={ids.wallet}
          value={wallet}
          onChange={(e) => {
            clearSubmission();
            setWallet(e.target.value);
          }}
          placeholder="0x…"
          spellCheck={false}
          autoComplete="off"
          aria-invalid={walletValue !== "" && !isAddress(walletValue)}
          className={inputCls}
        />
      </div>

      <div>
        <span id={ids.type} className={labelCls}>
          {admin.type}
        </span>
        <Select labelId={ids.type} value={btype} options={typeOptions} onChange={(value) => {
            clearSubmission();
            setBtype(value);
          }} />
      </div>

      <div>
        <label htmlFor={ids.metadata} className={labelCls}>
          {admin.metadata}
        </label>
        <textarea
          id={ids.metadata}
          value={metadataURI}
          onChange={(e) => {
            clearSubmission();
            setMetadataURI(e.target.value);
          }}
          placeholder="https://…"
          rows={2}
          spellCheck={false}
          className={textareaCls}
        />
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
              functionName: "usulkanPenerima",
              args: [lookup.idHash, walletValue as `0x${string}`, Number(btype), metadataURI.trim()],
            })
          }
          className={`${actionPill} bg-accent-verified text-background enabled:hover:bg-accent-verified/90`}
        >
          {isPending ? common.confirmInWallet : isConfirming ? common.sending : isSuccess ? admin.registered : admin.submit}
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
          <ErrorNotice title={admin.registerFailed} message={parseContractError(rawError, lang)} onClose={() => reset()} closeLabel={common.close} />
        )}
      </div>
    </section>
  );
}
