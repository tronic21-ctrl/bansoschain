"use client";

import { useId } from "react";
import { useAppKit } from "@reown/appkit/react";
import { useSimulateContract, useWaitForTransactionReceipt, useWriteContract } from "wagmi";
import { disbursementPoolAbi } from "@/lib/abi";
import type { AuditRow } from "@/lib/audit";
import { POOL } from "@/lib/contracts";
import { text, type Language } from "@/lib/i18n/text";
import { parseContractError, useWrongNetwork } from "@/lib/web3-helpers";
import { ErrorNotice } from "@/components/ui/ErrorNotice";
import { actionPill, ReasonLine } from "./ActionParts";

const NO_PROGRAM = `0x${"0".repeat(64)}` as const;

/** "Disburse funds". Always shown; when it cannot be used, the reason sits right under it. */
export function DisburseAction({ row, lang }: { row: AuditRow; lang: Language }) {
  const { common, detail } = text[lang];
  const reasonId = useId();
  const { open } = useAppKit();
  const { isConnected, isWrongNetwork, isSwitching, trySwitch } = useWrongNetwork();
  const { writeContract, data: hash, isPending, error: writeError, reset: resetWrite } = useWriteContract();
  const { isLoading: isConfirming, isSuccess, error: confirmError } = useWaitForTransactionReceipt({ hash });

  const ready = row.status === "siap_cair" && row.programId !== null;
  const args = [row.programId ?? NO_PROGRAM, row.idHash] as const;

  const { error: simulateError } = useSimulateContract({
    address: POOL,
    abi: disbursementPoolAbi,
    functionName: "cairkan",
    args,
    query: { enabled: ready && isConnected && !isWrongNetwork },
  });

  const busy = isPending || isConfirming;
  const rawError = writeError || confirmError;
  const errorMessage = rawError ? parseContractError(rawError, lang) : null;

  // Why the button is off, in the order the contract would refuse.
  let reason: string | null = null;
  if (!ready) {
    reason = row.status === "siap_cair" ? detail.cannotDisburseBecause.noProgram : detail.cannotDisburseBecause[row.status];
  } else if (!isConnected) {
    reason = detail.connectToDisburse;
  } else if (simulateError && !busy && !isSuccess) {
    reason = parseContractError(simulateError, lang);
  }

  if (ready && isConnected && isWrongNetwork) {
    return (
      <button type="button" onClick={trySwitch} disabled={isSwitching} className={`${actionPill} bg-accent-warning text-background enabled:hover:bg-accent-warning/90`}>
        {isSwitching ? common.switching : detail.switchToDisburse}
      </button>
    );
  }

  return (
    <div className="space-y-2">
      <button
        type="button"
        disabled={Boolean(reason) || busy || isSuccess}
        aria-describedby={reason ? reasonId : undefined}
        onClick={() => writeContract({ address: POOL, abi: disbursementPoolAbi, functionName: "cairkan", args })}
        className={`${actionPill} bg-accent-verified text-background enabled:hover:bg-accent-verified/90`}
      >
        {isPending ? common.confirmInWallet : isConfirming ? detail.processing : isSuccess ? detail.disbursedDone : detail.disburse}
      </button>

      {reason && (
        <ReasonLine id={reasonId} connectLabel={ready && !isConnected ? common.connect : undefined} onConnect={() => open()}>
          {reason}
        </ReasonLine>
      )}

      {errorMessage && (
        <ErrorNotice title={detail.disburseFailed} message={errorMessage} onClose={() => resetWrite()} closeLabel={common.close} />
      )}
    </div>
  );
}
