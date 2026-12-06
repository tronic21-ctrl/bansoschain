"use client";

import { text, type Language } from "@/lib/i18n/text";
import { useWrongNetwork } from "@/lib/web3-helpers";

export function NetworkWarning({ lang }: { lang: Language }) {
  const { common, dashboard } = text[lang];
  const { isWrongNetwork, isSwitching, trySwitch, chainId } = useWrongNetwork();

  if (!isWrongNetwork) return null;

  return (
    <div className="flex flex-col justify-between gap-3 rounded-card bg-accent-warning p-4 font-sans text-sm text-background sm:flex-row sm:items-center">
      <span>
        {dashboard.wrongNetworkLead(chainId)}<strong>{dashboard.wrongNetworkChain}</strong>.
      </span>
      <button
        onClick={trySwitch}
        disabled={isSwitching}
        className="whitespace-nowrap rounded-full bg-plane-paper px-4 py-2 font-sans text-xs font-medium text-accent-warning transition-colors hover:bg-plane-cream disabled:opacity-50"
      >
        {isSwitching ? common.switching : common.switchToBsc}
      </button>
    </div>
  );
}
