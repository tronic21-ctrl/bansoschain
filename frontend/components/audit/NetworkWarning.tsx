"use client";

import { text, type Language } from "@/lib/i18n/text";
import { useWrongNetwork } from "@/lib/web3-helpers";

export function NetworkWarning({ lang }: { lang: Language }) {
  const { common, dashboard } = text[lang];
  const { isWrongNetwork, isSwitching, trySwitch, chainId } = useWrongNetwork();

  if (!isWrongNetwork) return null;

  return (
    <div className="bg-accent-warning p-3.5 font-sans text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-white">
      <span>
        {dashboard.wrongNetworkLead(chainId)}<strong>{dashboard.wrongNetworkChain}</strong>.
      </span>
      <button
        onClick={trySwitch}
        disabled={isSwitching}
        className="px-3 py-1.5 bg-white text-accent-warning font-sans text-xs whitespace-nowrap transition-colors disabled:opacity-50 hover:bg-background"
      >
        {isSwitching ? common.switching : common.switchToBsc}
      </button>
    </div>
  );
}
