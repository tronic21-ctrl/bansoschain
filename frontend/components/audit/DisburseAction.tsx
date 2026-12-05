"use client";

import { useSimulateContract, useWaitForTransactionReceipt, useWriteContract } from "wagmi";
import { disbursementPoolAbi } from "@/lib/abi";
import type { AuditRow } from "@/lib/audit";
import { POOL } from "@/lib/contracts";
import { text, type Language } from "@/lib/i18n/text";
import { parseContractError, useWrongNetwork } from "@/lib/web3-helpers";
import { ErrorNotice } from "@/components/ui/ErrorNotice";

/** The "Disburse funds" control. Render only for rows that are ready (siap_cair) with a program. */
export function DisburseAction({ row, lang }: { row: AuditRow; lang: Language }) {
  const { common, detail } = text[lang];
  const { isConnected, isWrongNetwork, isSwitching, trySwitch } = useWrongNetwork();
  const { writeContract, data: hash, isPending, error: writeError, reset: resetWrite } = useWriteContract();
  const { isLoading: isConfirming, isSuccess, error: confirmError } = useWaitForTransactionReceipt({ hash });

  const rawError = writeError || confirmError;
  const errorMessage = rawError ? parseContractError(rawError, lang) : null;

  const { error: simulateError } = useSimulateContract({
    address: POOL,
    abi: disbursementPoolAbi,
    functionName: "cairkan",
    args: [row.programId!, row.idHash],
    query: { enabled: isConnected && !isWrongNetwork },
  });
  const preflightError =
    simulateError && !isPending && !isConfirming && !isSuccess ? parseContractError(simulateError, lang) : null;

  return (
    <div className="space-y-2">
      {!isConnected ? (
        <p className="text-sm text-foreground/50">{detail.connectToDisburse}</p>
      ) : isWrongNetwork ? (
        <button
          type="button"
          onClick={trySwitch}
          disabled={isSwitching}
          className="border border-accent-warning bg-accent-warning/10 text-accent-warning px-4 py-2 font-sans text-sm hover:bg-accent-warning/20 transition-colors"
        >
          {isSwitching ? common.switching : detail.switchToDisburse}
        </button>
      ) : (
        <button
          disabled={isPending || isConfirming || isSuccess || Boolean(simulateError)}
          onClick={() =>
            writeContract({
              address: POOL,
              abi: disbursementPoolAbi,
              functionName: "cairkan",
              args: [row.programId!, row.idHash],
            })
          }
          className="border border-accent-verified text-accent-verified px-4 py-2 font-sans text-sm hover:bg-accent-verified hover:text-background transition-colors disabled:opacity-40"
        >
          {isPending ? common.confirmInWallet
            : isConfirming ? detail.processing
            : isSuccess ? detail.disbursedDone
            : detail.disburse}
        </button>
      )}

      {preflightError && <ErrorNotice title={detail.cannotDisburse} message={preflightError} />}

      {errorMessage && (
        <ErrorNotice title={detail.disburseFailed} message={errorMessage} onClose={() => resetWrite()} closeLabel={common.close} />
      )}
    </div>
  );
}
