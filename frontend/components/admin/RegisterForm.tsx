"use client";

import { useState } from "react";
import { useWaitForTransactionReceipt, useWriteContract } from "wagmi";
import { beneficiaryRegistryAbi } from "@/lib/abi";
import { REGISTRY } from "@/lib/contracts";
import { text, type Language } from "@/lib/i18n/text";
import { parseContractError } from "@/lib/web3-helpers";
import { btnBase, inputCls, labelCls } from "./styles";

export function RegisterForm({ lang }: { lang: Language }) {
  const { common, admin } = text[lang];
  const [idHash, setIdHash] = useState("");
  const [wallet, setWallet] = useState("");
  const [btype, setBtype] = useState<"0" | "1">("0");
  const [metadataURI, setMetadataURI] = useState("");
  const { writeContract, data: hash, isPending, error: writeError, reset } = useWriteContract();
  const { isLoading: isConfirming, isSuccess, error: confirmError } = useWaitForTransactionReceipt({ hash });
  const errorMsg = (writeError || confirmError) && parseContractError(writeError || confirmError, lang);

  return (
    <div>
      <h2 className="font-sans text-xl mb-3">{admin.register}</h2>
      <div className="space-y-3">
        <div>
          <label className={labelCls}>{admin.idHash}</label>
          <input value={idHash} onChange={(e) => { if (writeError || confirmError) reset(); setIdHash(e.target.value); }} placeholder="0x…" className={inputCls} />
          <p className="text-xs text-foreground/50 mt-1">{admin.manualHash}</p>
        </div>
        <div>
          <label className={labelCls}>{admin.wallet}</label>
          <input value={wallet} onChange={(e) => setWallet(e.target.value)} placeholder="0x…" className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>{admin.type}</label>
          <select value={btype} onChange={(e) => setBtype(e.target.value as "0" | "1")} className={inputCls}>
            <option value="0">{admin.individual}</option>
            <option value="1">{admin.group}</option>
          </select>
        </div>
        <div>
          <label className={labelCls}>{admin.metadata}</label>
          <textarea
            value={metadataURI}
            onChange={(e) => setMetadataURI(e.target.value)}
            placeholder="https://…"
            rows={2}
            className={`${inputCls} resize-y break-all`}
          />
        </div>
        <button
          disabled={!idHash || !wallet || !metadataURI || isPending || isConfirming}
          onClick={() => writeContract({ address: REGISTRY, abi: beneficiaryRegistryAbi, functionName: "usulkanPenerima", args: [idHash as `0x${string}`, wallet as `0x${string}`, Number(btype), metadataURI] })}
          className={`${btnBase} border-accent-verified text-accent-verified hover:bg-accent-verified hover:text-background`}
        >
          {isPending ? common.confirmInWallet : isConfirming ? common.sending : isSuccess ? admin.registered : admin.submit}
        </button>
        {errorMsg && <p className="text-xs font-sans text-accent-rejected">{errorMsg}</p>}
      </div>
    </div>
  );
}
