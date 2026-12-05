"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useWaitForTransactionReceipt, useWriteContract } from "wagmi";
import { beneficiaryRegistryAbi } from "@/lib/abi";
import { REGISTRY } from "@/lib/contracts";
import { shortenHex } from "@/lib/format";
import { fetchPendingBeneficiaries } from "@/lib/graphql";
import { text, type Language } from "@/lib/i18n/text";
import { parseContractError } from "@/lib/web3-helpers";
import { btnBase, inputCls, labelCls } from "./styles";

export function StatusForm({ lang }: { lang: Language }) {
  const { common, admin } = text[lang];
  const [idHash, setIdHash] = useState("");
  const [status, setStatus] = useState<"1" | "2" | "3">("1");
  const { writeContract, data: hash, isPending, error: writeError, reset } = useWriteContract();
  const { isLoading: isConfirming, isSuccess, error: confirmError } = useWaitForTransactionReceipt({ hash });
  const errorMsg = (writeError || confirmError) && parseContractError(writeError || confirmError, lang);

  const { data: pending } = useQuery({
    queryKey: ["pending-beneficiaries"],
    queryFn: fetchPendingBeneficiaries,
    refetchInterval: 15_000,
  });

  return (
    <div className="border-t border-border pt-6 mt-6">
      <h2 className="font-sans text-xl mb-1">{admin.update}</h2>
      {pending && pending.length > 0 && (
        <div className="mb-4 animate-fade-slide-up">
          <p className="text-xs text-foreground/60 mb-1">{admin.pending}</p>
          {pending.map((h) => (
            <div key={h} className="flex justify-between py-1.5 border-b border-border text-sm font-mono">
              <span>{shortenHex(h)}</span>
              <button onClick={() => setIdHash(h)} className="text-xs underline hover:text-foreground/70">{admin.select}</button>
            </div>
          ))}
        </div>
      )}
      <div className="space-y-3">
        <div>
          <label className={labelCls}>{admin.idHash}</label>
          <input value={idHash} onChange={(e) => { if (writeError || confirmError) reset(); setIdHash(e.target.value); }} placeholder="0x…" className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>{admin.newStatus}</label>
          <select value={status} onChange={(e) => setStatus(e.target.value as "1" | "2" | "3")} className={inputCls}>
            <option value="1">{admin.verified}</option>
            <option value="2">{admin.rejected}</option>
            <option value="3">{admin.suspended}</option>
          </select>
        </div>
        <button
          disabled={!idHash || isPending || isConfirming}
          onClick={() => writeContract({ address: REGISTRY, abi: beneficiaryRegistryAbi, functionName: "perbaruiStatus", args: [idHash as `0x${string}`, Number(status)] })}
          className={`${btnBase} border-accent-warning text-accent-warning hover:bg-accent-warning hover:text-background`}
        >
          {isPending ? common.confirmInWallet : isConfirming ? common.sending : isSuccess ? admin.updated : admin.updateButton}
        </button>
        {errorMsg && <p className="text-xs font-sans text-accent-rejected">{errorMsg}</p>}
      </div>
    </div>
  );
}
