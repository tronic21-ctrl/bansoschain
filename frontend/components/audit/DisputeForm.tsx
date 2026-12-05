"use client";

import { useState } from "react";
import { useWaitForTransactionReceipt, useWriteContract } from "wagmi";
import { disbursementPoolAbi } from "@/lib/abi";
import type { AuditRow } from "@/lib/audit";
import { POOL } from "@/lib/contracts";
import { text, type Language } from "@/lib/i18n/text";
import { parseContractError, useWrongNetwork } from "@/lib/web3-helpers";
import { ErrorNotice } from "@/components/ui/ErrorNotice";

export function DisputeForm({ row, lang }: { row: AuditRow; lang: Language }) {
  const { common, dispute } = text[lang];
  const [reason, setReason] = useState("");
  const { isConnected, isWrongNetwork, isSwitching, trySwitch } = useWrongNetwork();

  const { writeContract, data: hash, isPending, error: writeError, reset: resetWrite } = useWriteContract();
  const { isLoading: isConfirming, isSuccess, error: confirmError } = useWaitForTransactionReceipt({ hash });

  const rawError = writeError || confirmError;
  const errorMessage = rawError ? parseContractError(rawError, lang) : null;

  if (!row.programId) return null;

  return (
    <div className="space-y-3 border-t border-border pt-4">
      <label className="block text-sm text-foreground/60">{dispute.label}</label>
      <textarea
        value={reason}
        onChange={(e) => {
          if (rawError) resetWrite();
          setReason(e.target.value);
        }}
        placeholder={dispute.placeholder}
        rows={2}
        className="w-full border border-border p-2 font-sans text-sm bg-transparent"
      />

      {!isConnected ? (
        <p className="text-sm text-foreground/50">{dispute.connectFirst}</p>
      ) : isWrongNetwork ? (
        <button
          type="button"
          onClick={trySwitch}
          disabled={isSwitching}
          className="bg-accent-warning text-white px-4 py-2 font-sans text-sm hover:bg-accent-warning/90 transition-colors"
        >
          {isSwitching ? common.switching : dispute.switchToObject}
        </button>
      ) : (
        <button
          disabled={!reason || isPending || isConfirming}
          onClick={() =>
            writeContract({
              address: POOL,
              abi: disbursementPoolAbi,
              functionName: "ajukanSanggahan",
              args: [row.programId!, row.idHash, reason],
            })
          }
          className="border border-accent-rejected text-accent-rejected px-4 py-2 font-sans text-sm hover:bg-accent-rejected hover:text-background transition-colors disabled:opacity-40"
        >
          {isPending ? common.confirmInWallet
            : isConfirming ? common.sending
            : isSuccess ? dispute.submitted
            : dispute.submit}
        </button>
      )}

      {errorMessage && (
        <ErrorNotice title={dispute.failed} message={errorMessage} onClose={() => resetWrite()} closeLabel={common.close} />
      )}
    </div>
  );
}
