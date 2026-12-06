"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { useAppKit } from "@reown/appkit/react";
import { useAccount, useReadContract } from "wagmi";
import { beneficiaryRegistryAbi } from "@/lib/abi";
import { REGISTRY, ZERO_ADDRESS } from "@/lib/contracts";
import { text, type Language } from "@/lib/i18n/text";
import { useLanguage } from "@/lib/i18n/useLanguage";
import { useAuditTrail } from "@/lib/useAuditTrail";
import { useWrongNetwork } from "@/lib/web3-helpers";
import { ConnectButton } from "@/components/audit/HeaderControls";
import { ProgramSummaryCard } from "@/components/audit/Summary";
import { useDocumentTitle } from "@/components/site/DocumentTitle";
import { SiteHeader } from "@/components/site/SiteHeader";
import { actionPill } from "@/components/ui/ActionParts";
import { Spinner } from "@/components/ui/Spinner";
import { RegisterForm } from "./RegisterForm";
import { StatusForm } from "./StatusForm";

export function AdminPanel() {
  const lang = useLanguage();
  const { admin, meta, nav } = text[lang];
  useDocumentTitle(meta.adminTitle);

  return (
    <>
      <a
        href="#konten"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-plane-ink focus:px-4 focus:py-2 focus:text-background"
      >
        {nav.skipToContent}
      </a>
      <SiteHeader lang={lang} action={<ConnectButton lang={lang} />} />

      <main id="konten" className="mx-auto w-full min-w-0 max-w-6xl flex-1 px-4 pb-16 pt-10 md:px-8 md:pt-14">
        <div className="max-w-3xl">
          <p className="font-mono text-label uppercase text-accent-verified">{admin.kicker}</p>
          <h1 className="mt-4 text-headline text-balance">{admin.title}</h1>
          <p className="mt-4 text-base leading-relaxed text-foreground/70">{admin.intro}</p>
        </div>
        <div className="mt-8">
          <AccessGate lang={lang} />
        </div>
      </main>
    </>
  );
}

/** Shows the forms only to a verifier wallet on BSC Testnet; otherwise says what is missing. */
function AccessGate({ lang }: { lang: Language }) {
  const { common, admin } = text[lang];
  const { open } = useAppKit();
  const { address, isConnected } = useAccount();
  const { isWrongNetwork, isSwitching, trySwitch, switchChainAvailable } = useWrongNetwork();
  const { data: isVerifierWallet, isLoading: checking } = useReadContract({
    address: REGISTRY,
    abi: beneficiaryRegistryAbi,
    functionName: "isVerifier",
    args: [address ?? ZERO_ADDRESS],
    query: { enabled: isConnected && Boolean(address) },
  });

  if (!isConnected) {
    return (
      <GateCard title={admin.connectTitle} body={admin.connect}>
        <button type="button" onClick={() => open()} className={`${actionPill} bg-plane-ink text-background hover:bg-plane-ink/85`}>
          {common.connect}
        </button>
      </GateCard>
    );
  }
  if (isWrongNetwork) {
    return (
      <GateCard title={admin.wrongNetworkTitle} body={admin.wrongNetwork}>
        <button
          type="button"
          onClick={() => (switchChainAvailable ? trySwitch() : open({ view: "Networks" }))}
          disabled={isSwitching}
          className={`${actionPill} bg-accent-warning text-background enabled:hover:bg-accent-warning/90`}
        >
          {isSwitching ? common.switching : common.switchToBsc}
        </button>
      </GateCard>
    );
  }
  if (checking) {
    return (
      <div className="flex min-h-[30dvh] flex-col items-center justify-center gap-3 rounded-panel bg-plane-paper">
        <Spinner label={common.loading} />
        <p className="text-sm text-foreground/60">{admin.checking}</p>
      </div>
    );
  }
  if (!isVerifierWallet) {
    return (
      <GateCard title={admin.notVerifier} body={admin.notVerifierBody(address ?? "")}>
        <Link href="/audit" className={`${actionPill} bg-plane-ink text-background hover:bg-plane-ink/85`}>
          {admin.toAudit}
        </Link>
      </GateCard>
    );
  }

  return (
    <div className="space-y-6">
      <ProgramList lang={lang} />
      <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
        <RegisterForm lang={lang} />
        <StatusForm lang={lang} />
      </div>
    </div>
  );
}

function GateCard({ title, body, children }: { title: string; body: string; children: ReactNode }) {
  return (
    <section className="max-w-2xl space-y-4 rounded-panel bg-plane-paper p-6 sm:p-8">
      <h2 className="text-title">{title}</h2>
      <p className="break-words text-sm leading-relaxed text-foreground/70">{body}</p>
      {children}
    </section>
  );
}

/** Programs from the indexer data (or the snapshot); each card reads its live state from the contract. */
function ProgramList({ lang }: { lang: Language }) {
  const { admin } = text[lang];
  const { data } = useAuditTrail();
  const programIds = data?.programIds ?? [];

  return (
    <section className="space-y-3">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
        <h2 className="font-mono text-label uppercase text-foreground/60">{admin.programs}</h2>
        <p className="text-xs leading-relaxed text-foreground/60">{admin.programsHint}</p>
      </div>
      {data && programIds.length === 0 && <p className="rounded-card bg-plane-paper p-4 text-sm text-foreground/60">{admin.noPrograms}</p>}
      <div className="grid gap-3 lg:grid-cols-2">
        {programIds.map((pid) => (
          <ProgramSummaryCard key={pid} programId={pid} lang={lang} />
        ))}
      </div>
    </section>
  );
}
