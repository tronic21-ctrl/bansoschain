"use client";

import Link from "next/link";
import type { AuditRow } from "@/lib/audit";
import { bscscanTx } from "@/lib/contracts";
import { formatAmount, formatTimestamp, shortenHex } from "@/lib/format";
import type { IndexerSource } from "@/lib/graphql";
import { LOCALE, text, type Language } from "@/lib/i18n/text";
import { stagger } from "@/lib/motion";
import { snapshotDate } from "@/lib/snapshot";
import { useAuditTrail } from "@/lib/useAuditTrail";
import { ArrowIcon } from "@/components/site/ArrowIcon";

/** The most recent disbursement, or undefined when none has happened yet. */
function latestDisbursement(rows: AuditRow[]): AuditRow | undefined {
  return rows
    .filter((row) => row.status === "dicairkan" && row.disbursedAt)
    .sort((a, b) => (b.disbursedAt ?? 0) - (a.disbursedAt ?? 0))[0];
}

/** A real disbursement from the audit trail, laid out as a receipt. */
export function ReceiptCard({ lang }: { lang: Language }) {
  const t = text[lang];
  const { data } = useAuditTrail();
  const row = data ? latestDisbursement(data.rows) : undefined;

  return (
    <figure>
      <div className="overflow-hidden rounded-card bg-plane-paper font-mono text-sm">
        <div className="flex items-center justify-between gap-4 border-b border-dashed border-border px-5 py-4 md:px-6">
          <span className="text-label uppercase text-foreground/65">{t.landing.receipt.label}</span>
          {row && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-verified px-3 py-1 font-sans text-xs font-medium text-background">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-background" />
              {t.status.dicairkan}
            </span>
          )}
        </div>

        {!data ? (
          <p className="px-5 py-16 text-center font-sans text-foreground/65" role="status">{t.landing.receipt.loading}</p>
        ) : !row ? (
          <p className="px-5 py-16 text-center font-sans text-foreground/65">{t.landing.receipt.empty}</p>
        ) : (
          <ReceiptBody row={row} source={data.source} lang={lang} />
        )}
      </div>
      <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-sm text-foreground/65">
        <span>{t.landing.receipt.caption}</span>
        <Link href="/audit" className="group inline-flex items-center gap-1.5 font-medium text-foreground hover:underline">
          {t.landing.receipt.seeAll}
          <ArrowIcon className="motion-nudge h-4 w-4" />
        </Link>
      </figcaption>
    </figure>
  );
}

function ReceiptBody({ row, source, lang }: { row: AuditRow; source: IndexerSource; lang: Language }) {
  const r = text[lang].landing.receipt;
  const date = (unix: number) => formatTimestamp(unix, LOCALE[lang]);

  // Keys stay the same across languages, so switching language does not replay the print.
  const lines: Array<[key: string, label: string, value: string]> = [
    ["recipient", r.recipient, shortenHex(row.idHash)],
    ["program", r.program, row.programId ? shortenHex(row.programId) : "-"],
    ["submitted", r.submitted, date(row.registeredAt)],
  ];
  if (row.approvedAt) lines.push(["approved", r.approved, date(row.approvedAt)]);
  // A fixed rule rather than a computed end time: the indexer keeps the first approval,
  // while the contract restarts the window from the latest one.
  lines.push(["window", r.objectionWindow, r.objectionWindowValue]);
  // Only the on-chain snapshot carries status history, so these rows appear only when it exists.
  row.suspensions.forEach((s, i) => {
    lines.push([`suspended-${i}`, r.suspended, date(s.suspendedAt)]);
    if (s.restoredAt) lines.push([`restored-${i}`, r.restored, date(s.restoredAt)]);
  });
  if (row.disbursedAt) lines.push(["disbursed", r.disbursed, date(row.disbursedAt)]);
  lines.push(["objections", r.objections, String(row.disputes.length)]);

  const [amount, unit] = row.amountPerBeneficiary ? formatAmount(row.amountPerBeneficiary).split(" ") : ["-", ""];

  return (
    <>
      <dl className="divide-y divide-dashed divide-border px-5 md:px-6">
        {lines.map(([key, label, value], i) => (
          <div key={key} className="motion-print flex items-baseline justify-between gap-4 py-2.5" style={stagger(i)}>
            <dt className="font-sans text-foreground/65">{label}</dt>
            <dd className="text-right tabular-nums text-foreground">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="motion-print border-t border-dashed border-border px-5 py-5 md:px-6" style={stagger(lines.length)}>
        <div className="font-sans text-sm text-foreground/65">{r.amount}</div>
        <div className="mt-1 font-sans text-4xl font-semibold tracking-tight tabular-nums">
          {amount} <span className="text-xl font-medium text-foreground/65">{unit}</span>
        </div>
        <p className="mt-2 font-sans text-xs text-foreground/65">{r.tokenNote}</p>
      </div>

      <div
        className="motion-print flex flex-wrap items-center justify-between gap-x-4 gap-y-2 bg-plane-cream px-5 py-3.5 font-sans text-xs md:px-6"
        style={stagger(lines.length + 1)}
      >
        <span className="inline-flex items-center gap-1.5 text-foreground/65">
          <span
            aria-hidden="true"
            className={`h-1.5 w-1.5 rounded-full ${source === "live" ? "bg-accent-verified" : "bg-foreground/40"}`}
          />
          {source === "live" ? r.sourceLive : r.sourceFallback(snapshotDate(lang, "short"))}
        </span>
        {row.disbursedTxHash ? (
          <a
            href={bscscanTx(row.disbursedTxHash)}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 rounded-full bg-plane-ink px-3 py-1.5 font-medium text-background transition-colors hover:bg-plane-ink/85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-verified"
          >
            {r.viewTx}
            <ArrowIcon className="h-3.5 w-3.5 -rotate-45" />
          </a>
        ) : (
          <span className="text-foreground/65">{r.noTx}</span>
        )}
      </div>
    </>
  );
}
