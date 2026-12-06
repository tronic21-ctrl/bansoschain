"use client";

import { useAppKit } from "@reown/appkit/react";
import { useAccount, useReadContract } from "wagmi";
import { beneficiaryRegistryAbi } from "@/lib/abi";
import { REGISTRY, ZERO_ADDRESS } from "@/lib/contracts";
import { shortenHex } from "@/lib/format";
import type { IndexerSource } from "@/lib/graphql";
import { text, type Language } from "@/lib/i18n/text";
import { SNAPSHOT_BLOCK, snapshotDate } from "@/lib/snapshot";
import { useWrongNetwork } from "@/lib/web3-helpers";

/** Whether the connected wallet is a registered verifier (it then gets the admin link). */
export function useIsVerifier(): boolean {
  const { address, isConnected } = useAccount();
  const { data } = useReadContract({
    address: REGISTRY,
    abi: beneficiaryRegistryAbi,
    functionName: "isVerifier",
    args: [address ?? ZERO_ADDRESS],
    query: { enabled: isConnected && Boolean(address) },
  });
  return isConnected && Boolean(data);
}

const pill =
  "inline-flex shrink-0 items-center rounded-full px-4 py-2.5 font-sans text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-verified disabled:cursor-not-allowed";

export function ConnectButton({ lang }: { lang: Language }) {
  const t = text[lang].common;
  const { open } = useAppKit();
  const { address, isConnected } = useAccount();
  const { isWrongNetwork, isSwitching, trySwitch, switchChainAvailable } = useWrongNetwork();

  if (isConnected && isWrongNetwork) {
    return (
      <button
        type="button"
        onClick={() => (switchChainAvailable ? trySwitch() : open({ view: "Networks" }))}
        disabled={isSwitching}
        className={`${pill} bg-accent-warning text-background hover:bg-accent-warning/90`}
      >
        {isSwitching ? t.switching : t.switchToBsc}
      </button>
    );
  }

  return (
    <button type="button" onClick={() => open()} className={`${pill} bg-plane-ink text-background hover:bg-plane-ink/85`}>
      {isConnected && address ? <span className="font-mono">{shortenHex(address, 4)}</span> : t.connect}
    </button>
  );
}

/** Where the rows come from: the live indexer, or the bundled on-chain snapshot. */
export function IndexerBadge({ source, lang }: { source: IndexerSource; lang: Language }) {
  const t = text[lang];
  const live = source === "live";
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1 font-sans text-xs font-medium ${live ? "bg-accent-verified/10 text-accent-verified" : "bg-plane-cream text-foreground/70"}`}
      title={live ? undefined : t.dashboard.fallbackBanner(snapshotDate(lang), SNAPSHOT_BLOCK)}
    >
      <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${live ? "bg-accent-verified" : "bg-foreground/40"}`} />
      {live ? t.header.live : t.header.fallback(snapshotDate(lang, "short"))}
    </span>
  );
}
