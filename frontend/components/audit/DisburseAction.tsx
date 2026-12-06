"use client";

import { useId } from "react";
import { useAppKit } from "@reown/appkit/react";
import { useSimulateContract, useWaitForTransactionReceipt, useWriteContract } from "wagmi";
import { disbursementPoolAbi } from "@/lib/abi";
import type { AuditRow } from "@/lib/audit";
import { bscscanTx, POOL } from "@/lib/contracts";
import { formatDateWIB } from "@/lib/format";
import { LOCALE, text, type Language } from "@/lib/i18n/text";
import { parseContractError, useWrongNetwork } from "@/lib/web3-helpers";
import { ArrowIcon } from "@/components/site/ArrowIcon";
import { ErrorNotice } from "@/components/ui/ErrorNotice";
import { actionPill, ReasonLine } from "./ActionParts";

const NO_PROGRAM = `0x${"0".repeat(64)}` as const;

/** Where the story ends: a plain status line instead of a button that can never be used. */
function FinalStatus({ row, lang }: { row: AuditRow; lang: Language }) {
  const { common, detail } = text[lang];
  if (row.status === "ditolak") {
    return <p className="rounded-card bg-accent-rejected/10 px-4 py-3 text-sm font-medium text-accent-rejected">{detail.rejectedFinal}</p>;
  }
  const date = row.disbursedAt ? formatDateWIB(row.disbursedAt, LOCALE[lang], "short") : null;
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-card bg-accent-verified/10 px-4 py-3">
      <p className="text-sm font-medium text-accent-verified">{detail.disbursedOn(date)}</p>
      {row.disbursedTxHash && (
        <a
          href={bscscanTx(row.disbursedTxHash)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-plane-ink px-3 py-1.5 text-xs font-medium text-background transition-colors hover:bg-plane-ink/85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-verified"
        >
          {common.viewOnBscScan}
          <ArrowIcon className="h-3.5 w-3.5 -rotate-45" />
        </a>
      )}
    </div>
  );
}

/**
 * "Disburse funds". Final rows (paid out, rejected) get a status line instead; for the rest the
 * button is always shown, and when it cannot be used the reason sits right under it.
 */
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

  if (row.status === "dicairkan" || row.status === "ditolak") return <FinalStatus row={row} lang={lang} />;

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
