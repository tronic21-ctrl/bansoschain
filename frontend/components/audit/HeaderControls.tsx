"use client";

import { useAppKit } from "@reown/appkit/react";
import { useAccount, useReadContract } from "wagmi";
import { beneficiaryRegistryAbi } from "@/lib/abi";
import { REGISTRY, ZERO_ADDRESS } from "@/lib/contracts";
import { shortenHex } from "@/lib/format";
import { text, type Language } from "@/lib/i18n/text";
import { SNAPSHOT_BLOCK, snapshotDate } from "@/lib/snapshot";
import { useWrongNetwork } from "@/lib/web3-helpers";

export function AdminLink({ lang }: { lang: Language }) {
  const { address, isConnected } = useAccount();
  const { data: isVerifierWallet } = useReadContract({
    address: REGISTRY,
    abi: beneficiaryRegistryAbi,
    functionName: "isVerifier",
    args: [address ?? ZERO_ADDRESS],
    query: { enabled: isConnected && Boolean(address) },
  });

  if (!isConnected || !isVerifierWallet) return null;

  return (
    <a
      href="/admin"
      className="border border-border px-3 py-1.5 font-sans text-xs hover:bg-foreground hover:text-background transition-colors"
    >
      {text[lang].header.adminLink}
    </a>
  );
}

export function ConnectButton({ lang }: { lang: Language }) {
  const t = text[lang].common;
  const { open } = useAppKit();
  const { address, isConnected } = useAccount();
  const { isWrongNetwork, isSwitching, trySwitch, switchChainAvailable } = useWrongNetwork();

  if (isConnected && isWrongNetwork) {
    return (
      <div className="flex items-center gap-2">
        <button
          onClick={() => (switchChainAvailable ? trySwitch() : open({ view: "Networks" }))}
          disabled={isSwitching}
          className="bg-accent-warning text-white px-3 py-1.5 font-sans text-xs hover:bg-accent-warning/90 transition-colors"
        >
          {isSwitching ? t.switching : t.switchToBsc}
        </button>
        <button
          onClick={() => open()}
          className="rounded-none border border-background/40 px-3 py-1.5 font-sans text-xs text-background hover:bg-background hover:text-foreground transition-colors"
        >
          {address ? shortenHex(address) : "Wallet"}
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={() => open()}
      className="rounded-none border border-background/40 px-4 py-2 font-sans text-sm text-background hover:bg-background hover:text-foreground transition-colors"
    >
      {isConnected && address ? shortenHex(address) : t.connect}
    </button>
  );
}

export function IndexerBadge({ source, lang }: { source: "live" | "fallback"; lang: Language }) {
  const t = text[lang];
  if (source === "live") {
    return (
      <span className="inline-flex items-center gap-1.5 font-sans text-xs text-accent-verified-dark">
        <span className="h-1.5 w-1.5 rounded-full bg-accent-verified-dark" />
        {t.header.live}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 font-sans text-xs text-background/70" title={t.dashboard.fallbackBanner(snapshotDate(lang), SNAPSHOT_BLOCK)}>
      <span className="h-1.5 w-1.5 rounded-full bg-background/50" />
      {t.header.fallback(snapshotDate(lang, "short"))}
    </span>
  );
}
