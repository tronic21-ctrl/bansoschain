"use client";

import { useEffect, useRef, useState } from "react";
import { text } from "@/lib/i18n/text";
import { useLanguage } from "@/lib/i18n/useLanguage";
import { prefersReducedMotion } from "@/lib/motion";
import { SNAPSHOT_BLOCK, snapshotDate } from "@/lib/snapshot";
import { useAuditTrail } from "@/lib/useAuditTrail";
import { DocumentTitle } from "@/components/site/DocumentTitle";
import { SiteHeader, type HeaderItem } from "@/components/site/SiteHeader";
import { Spinner } from "@/components/ui/Spinner";
import { AuditSearch } from "./AuditSearch";
import { AuditTable } from "./AuditTable";
import { ContractList } from "./ContractList";
import { DetailPanel } from "./DetailPanel";
import { ConnectButton, IndexerBadge, useIsVerifier } from "./HeaderControls";
import { NetworkWarning } from "./NetworkWarning";
import { PrototypeInfo } from "./PrototypeInfo";
import { ProgramSummaryCard, SummaryStrip } from "./Summary";

/** Matches Tailwind's lg breakpoint, where the detail panel sits beside the table. */
const SIDE_BY_SIDE = "(min-width: 1024px)";

export function AuditDashboard() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showPrototypeInfo, setShowPrototypeInfo] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const panelRef = useRef<HTMLDivElement>(null);
  const lang = useLanguage();
  const t = text[lang];
  const isVerifier = useIsVerifier();

  const { data, isLoading, error } = useAuditTrail();

  // On narrow screens the panel sits below the table: bring it into view and move focus to it.
  useEffect(() => {
    if (!selectedId || window.matchMedia(SIDE_BY_SIDE).matches) return;
    const panel = panelRef.current;
    if (!panel) return;
    panel.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
    panel.querySelector<HTMLElement>("#detail-title")?.focus({ preventScroll: true });
  }, [selectedId]);

  const closePanel = () => {
    const id = selectedId;
    setSelectedId(null);
    // Hand focus back to the row the panel belonged to.
    if (id) document.querySelector<HTMLElement>(`[data-row-id="${id}"]`)?.focus();
  };

  const query = searchQuery.trim().toLowerCase();
  const filteredRows = data
    ? data.rows.filter((row) => !query || row.idHash.toLowerCase().includes(query) || t.status[row.status].toLowerCase().includes(query))
    : [];
  const selectedRow = data?.rows.find((r) => r.idHash === selectedId) ?? null;
  const programIds = data
    ? [...new Set(data.rows.map((r) => r.programId).filter((id): id is `0x${string}` => Boolean(id)))]
    : [];

  const headerItems: HeaderItem[] = [
    { key: "about", label: t.header.about, onClick: () => setShowPrototypeInfo(true) },
    ...(isVerifier ? [{ key: "admin", label: t.header.adminLink, href: "/admin" }] : []),
  ];

  return (
    <>
      <DocumentTitle title={t.meta.auditTitle} />
      <a
        href="#konten"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-plane-ink focus:px-4 focus:py-2 focus:text-background"
      >
        {t.nav.skipToContent}
      </a>
      <SiteHeader
        lang={lang}
        status={data ? <IndexerBadge source={data.source} lang={lang} /> : undefined}
        action={<ConnectButton lang={lang} />}
        items={headerItems}
      />

      <main id="konten" className="mx-auto w-full min-w-0 max-w-6xl flex-1 px-4 pb-16 pt-10 md:px-8 md:pt-14">
        <div className="max-w-3xl">
          <p className="font-mono text-label uppercase text-accent-verified">{t.dashboard.kicker}</p>
          <h1 className="mt-4 text-headline text-balance">{t.dashboard.title}</h1>
          <p className="mt-4 text-base leading-relaxed text-foreground/70">{t.dashboard.intro}</p>
        </div>

        <div className="mt-6 space-y-3">
          <NetworkWarning lang={lang} />
          {data && data.source === "fallback" && (
            <p className="flex items-start gap-2.5 rounded-card bg-plane-paper px-4 py-3 text-xs leading-relaxed text-foreground/70 sm:text-sm">
              <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/40" />
              {t.dashboard.fallbackBanner(snapshotDate(lang), SNAPSHOT_BLOCK)}
            </p>
          )}
        </div>

        {isLoading && (
          <div className="flex min-h-[50dvh] flex-col items-center justify-center gap-3">
            <Spinner label={t.common.loading} />
            <p className="font-sans text-sm text-foreground/60">{t.dashboard.loadingData}</p>
          </div>
        )}
        {error && <p className="mt-6 font-sans text-sm text-accent-rejected">{t.dashboard.loadFailed}</p>}

        {data && (
          <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-start">
            <div className="min-w-0 space-y-4 lg:col-span-7">
              <SummaryStrip rows={data.rows} lang={lang} />
              {programIds.map((pid) => (
                <ProgramSummaryCard key={pid} programId={pid} lang={lang} />
              ))}
              <AuditSearch value={searchQuery} onChange={setSearchQuery} placeholder={t.dashboard.searchPlaceholder} />
              <AuditTable
                rows={filteredRows}
                hasAnyRows={data.rows.length > 0}
                selectedId={selectedId}
                onSelect={(row) => setSelectedId(row.idHash)}
                lang={lang}
              />
              <ContractList lang={lang} />
            </div>

            <div className="min-w-0 lg:sticky lg:top-24 lg:col-span-5">
              {selectedRow ? (
                <div
                  ref={panelRef}
                  key={selectedRow.idHash}
                  className="animate-fade-slide-up scroll-quiet scroll-mt-24 lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto lg:rounded-panel"
                >
                  <DetailPanel row={selectedRow} lang={lang} onClose={closePanel} />
                </div>
              ) : (
                <p className="hidden rounded-panel bg-plane-cream p-8 text-sm leading-relaxed text-foreground/60 lg:block">
                  {t.dashboard.selectPrompt}
                </p>
              )}
            </div>
          </div>
        )}

        {showPrototypeInfo && <PrototypeInfo lang={lang} onClose={() => setShowPrototypeInfo(false)} />}
      </main>
    </>
  );
}
