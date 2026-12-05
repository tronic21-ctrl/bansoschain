"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { buildAuditRows, type AuditRow } from "@/lib/audit";
import { fetchAuditTrail } from "@/lib/graphql";
import { text } from "@/lib/i18n/text";
import { useLanguage } from "@/lib/i18n/useLanguage";
import { Spinner } from "@/components/ui/Spinner";
import { AuditHeader } from "./AuditHeader";
import { AuditSearch } from "./AuditSearch";
import { AuditTable } from "./AuditTable";
import { ContractList } from "./ContractList";
import { DetailPanel } from "./DetailPanel";
import { NetworkWarning } from "./NetworkWarning";
import { PrototypeInfo } from "./PrototypeInfo";
import { ProgramSummaryCard, SummaryStrip } from "./Summary";

export function AuditDashboard() {
  const [selected, setSelected] = useState<AuditRow | null>(null);
  const [showPrototypeInfo, setShowPrototypeInfo] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const lang = useLanguage();
  const t = text[lang];

  const { data, isLoading, error } = useQuery({
    queryKey: ["audit-trail"],
    queryFn: fetchAuditTrail,
    select: (result) => ({ rows: buildAuditRows(result.data), source: result.source }),
    refetchInterval: 15_000,
  });

  const filteredRows = data
    ? data.rows.filter((row) => {
        const q = searchQuery.trim().toLowerCase();
        if (!q) return true;
        return (
          row.idHash.toLowerCase().includes(q) ||
          t.status[row.status].toLowerCase().includes(q)
        );
      })
    : [];

  const programIds = data
    ? [...new Set(data.rows.map((r) => r.programId).filter((id): id is `0x${string}` => Boolean(id)))]
    : [];

  return (
    <>
      <AuditHeader
        lang={lang}
        source={data?.source}
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((value) => !value)}
        onAbout={() => {
          setMenuOpen(false);
          setShowPrototypeInfo(true);
        }}
      />

      <main className="mx-auto min-w-0 max-w-4xl space-y-6 overflow-x-hidden px-4 py-8">
        <div className={`space-y-1 ${data ? "" : "hidden"}`}>
          <h1 className="text-2xl">{t.dashboard.title}</h1>
          <p className="max-w-2xl text-sm text-foreground/70">{t.dashboard.intro}</p>
        </div>

        <NetworkWarning lang={lang} />

        {data && data.source === "fallback" && (
          <div className="border border-border bg-background p-3.5 font-sans text-xs text-foreground/70">
            {t.dashboard.fallbackBanner}
          </div>
        )}

        {isLoading && (
          <div className="flex min-h-[60dvh] flex-col items-center justify-center gap-3">
            <Spinner label={t.common.loading} />
            <p className="font-sans text-sm text-foreground/50">{t.dashboard.loadingData}</p>
          </div>
        )}
        {error && <p className="font-sans text-sm text-accent-rejected">{t.dashboard.loadFailed}</p>}

        {data && (
          <>
            <div className="space-y-6 animate-fade-slide-up">
              <SummaryStrip rows={data.rows} lang={lang} />

              {programIds.map((pid) => (
                <ProgramSummaryCard key={pid} programId={pid} lang={lang} />
              ))}

              <AuditSearch value={searchQuery} onChange={setSearchQuery} placeholder={t.dashboard.searchPlaceholder} />

              <AuditTable rows={filteredRows} hasAnyRows={data.rows.length > 0} onSelect={setSelected} lang={lang} />

              <ContractList lang={lang} />
            </div>

            {selected && (
              <DetailPanel
                row={data.rows.find((r) => r.idHash === selected.idHash) ?? selected}
                lang={lang}
                source={data.source}
                onClose={() => setSelected(null)}
              />
            )}
          </>
        )}

        {showPrototypeInfo && <PrototypeInfo lang={lang} onClose={() => setShowPrototypeInfo(false)} />}

        <style jsx>{`
          @keyframes fadeSlideUp {
            from {
              opacity: 0;
              transform: translateY(6px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          .animate-fade-slide-up {
            animation: fadeSlideUp 0.4s ease-out;
          }
        `}</style>
      </main>
    </>
  );
}
