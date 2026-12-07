"use client";

import { useId, useState } from "react";
import { useAppKit } from "@reown/appkit/react";
import { useWaitForTransactionReceipt, useWriteContract } from "wagmi";
import { disbursementPoolAbi } from "@/lib/abi";
import type { AuditRow } from "@/lib/audit";
import { POOL } from "@/lib/contracts";
import { text, type Language } from "@/lib/i18n/text";
import { parseContractError, useWrongNetwork } from "@/lib/web3-helpers";
import { ErrorNotice } from "@/components/ui/ErrorNotice";
import { actionPill, ReasonLine } from "@/components/ui/ActionParts";

/** "Submit objection". Always shown; when it cannot be used, the reason sits right under it. */
export function DisputeForm({ row, lang }: { row: AuditRow; lang: Language }) {
  const { common, dispute } = text[lang];
  const fieldId = useId();
  const reasonId = useId();
  const [reason, setReason] = useState("");
  const { open } = useAppKit();
  const { isConnected, isWrongNetwork, isSwitching, trySwitch } = useWrongNetwork();

  const { writeContract, data: hash, isPending, error: writeError, reset: resetWrite } = useWriteContract();
  const { isLoading: isConfirming, isSuccess, error: confirmError } = useWaitForTransactionReceipt({ hash });

  const rawError = writeError || confirmError;
  const errorMessage = rawError ? parseContractError(rawError, lang) : null;

  // The contract only accepts objections once the application has an approval (BelumDisetujui).
  const approved = Boolean(row.programId && row.approvedAt);
  let blocked: string | null = null;
  if (!approved) blocked = dispute.notApproved;
  else if (!isConnected) blocked = dispute.connectFirst;
  else if (!reason.trim()) blocked = dispute.needReason;

  const busy = isPending || isConfirming;

  return (
    <div className="space-y-3">
      <label htmlFor={fieldId} className="block text-sm font-medium text-foreground">
        {dispute.label}
      </label>
      <textarea
        id={fieldId}
        value={reason}
        disabled={!approved}
        onChange={(e) => {
          if (rawError) resetWrite();
          setReason(e.target.value);
        }}
        placeholder={dispute.placeholder}
        rows={3}
        className="w-full resize-y rounded-card bg-plane-cream dark:inset-ring dark:inset-ring-border px-4 py-3 font-sans text-sm placeholder:text-foreground/65 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-verified disabled:cursor-not-allowed disabled:opacity-60"
      />

      {approved && isConnected && isWrongNetwork ? (
        <button type="button" onClick={trySwitch} disabled={isSwitching} className={`${actionPill} bg-accent-warning text-background enabled:hover:bg-accent-warning/90`}>
          {isSwitching ? common.switching : dispute.switchToObject}
        </button>
      ) : (
        <button
          type="button"
          disabled={Boolean(blocked) || busy}
          aria-describedby={blocked ? reasonId : undefined}
          onClick={() =>
            writeContract({
              address: POOL,
              abi: disbursementPoolAbi,
              functionName: "ajukanSanggahan",
              args: [row.programId!, row.idHash, reason],
            })
          }
          className={`${actionPill} bg-accent-rejected text-background enabled:hover:bg-accent-rejected/90`}
        >
          {isPending ? common.confirmInWallet : isConfirming ? common.sending : isSuccess ? dispute.submitted : dispute.submit}
        </button>
      )}

      {blocked && (
        <ReasonLine id={reasonId} connectLabel={approved && !isConnected ? common.connect : undefined} onConnect={() => open()}>
          {blocked}
        </ReasonLine>
      )}

      {errorMessage && (
        <ErrorNotice title={dispute.failed} message={errorMessage} onClose={() => resetWrite()} closeLabel={common.close} />
      )}
    </div>
  );
}
