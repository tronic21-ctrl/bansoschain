"use client";

import { useReadContract } from "wagmi";
import { disbursementPoolAbi } from "@/lib/abi";
import type { AuditRow } from "@/lib/audit";
import { POOL } from "@/lib/contracts";
import { formatAmount, shortenHex } from "@/lib/format";
import { text, type Language } from "@/lib/i18n/text";
import { CopyButton } from "@/components/ui/CopyButton";

export function SummaryStrip({ rows, lang }: { rows: AuditRow[]; lang: Language }) {
  const t = text[lang].dashboard;
  const submitted = rows.length;
  const approved = rows.filter((r) =>
    r.status === "disetujui_masa_sanggah" || r.status === "siap_cair" || r.status === "dicairkan"
  ).length;
  const disbursed = rows.filter((r) => r.status === "dicairkan").length;

  const stats = [
    { label: t.submitted, value: submitted },
    { label: t.approved, value: approved },
    { label: t.disbursed, value: disbursed },
  ];

  return (
    <dl className="grid min-w-0 grid-cols-3 rounded-card bg-plane-paper py-2">
      {stats.map((s, i) => (
        <div key={s.label} className={`flex min-w-0 flex-col-reverse px-4 py-3 sm:px-5 ${i > 0 ? "border-l border-border" : ""}`}>
          <dt className="mt-1 text-xs text-foreground/65 sm:text-sm">{s.label}</dt>
          <dd className="text-3xl font-semibold tracking-tight tabular-nums sm:text-4xl">{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function ProgramSummaryCard({ programId, lang }: { programId: `0x${string}`; lang: Language }) {
  const t = text[lang].dashboard;
  const { data: program } = useReadContract({
    address: POOL,
    abi: disbursementPoolAbi,
    functionName: "programs",
    args: [programId],
  });

  if (!program) return null;

  const totalCap = program[3];
  const totalDisbursed = program[4];
  const active = program[7];
  const pct = totalCap > 0n ? Number((totalDisbursed * 100n) / totalCap) : 0;

  return (
    <div className="min-w-0 space-y-3 rounded-card bg-plane-paper p-4 sm:p-5">
      <div className="flex flex-col gap-1 font-sans text-sm sm:flex-row sm:items-center sm:justify-between">
        <span className="min-w-0 break-words text-foreground/65">
          {t.program} <span>{shortenHex(programId)}</span><CopyButton value={programId} what="Program ID" lang={lang} />{!active && t.programInactive}
        </span>
        <span className="break-words tabular-nums sm:text-right">
          {formatAmount(totalDisbursed.toString())} / {formatAmount(totalCap.toString())}
        </span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-plane-cream">
        <div className="h-2 rounded-full bg-accent-verified" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
