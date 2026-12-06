"use client";

import Link from "next/link";
import type { AuditRow } from "@/lib/audit";
import { bscscanTx } from "@/lib/contracts";
import { formatAmount, formatTimestamp, shortenHex } from "@/lib/format";
import type { IndexerSource } from "@/lib/graphql";
import { text, type Language } from "@/lib/i18n/text";
import { snapshotDate } from "@/lib/snapshot";
import { useAuditTrail } from "@/lib/useAuditTrail";
import { ArrowIcon } from "@/components/site/ArrowIcon";

const LOCALE: Record<Language, string> = { id: "id-ID", en: "en-GB" };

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
      <div className="border border-border bg-surface font-mono text-sm shadow-sm">
        <div className="flex items-center justify-between gap-4 border-b border-dashed border-border px-5 py-4">
          <span className="text-label uppercase text-foreground/60">{t.landing.receipt.label}</span>
          {row && (
            <span className="inline-flex items-center gap-2 font-sans text-sm text-accent-verified">
              <span aria-hidden="true" className="inline-block h-2.5 w-2.5 bg-current" />
              {t.status.dicairkan}
            </span>
          )}
        </div>

        {!data ? (
          <p className="px-5 py-16 text-center font-sans text-foreground/60" role="status">{t.landing.receipt.loading}</p>
        ) : !row ? (
          <p className="px-5 py-16 text-center font-sans text-foreground/60">{t.landing.receipt.empty}</p>
        ) : (
          <ReceiptBody row={row} source={data.source} lang={lang} />
        )}
      </div>
      <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-sm text-foreground/60">
        <span>{t.landing.receipt.caption}</span>
        <Link href="/audit" className="group inline-flex items-center gap-1.5 font-medium text-foreground hover:underline">
          {t.landing.receipt.seeAll}
          <ArrowIcon className="h-4 w-4 transition-transform motion-safe:group-hover:translate-x-0.5" />
        </Link>
      </figcaption>
    </figure>
  );
}

function ReceiptBody({ row, source, lang }: { row: AuditRow; source: IndexerSource; lang: Language }) {
  const r = text[lang].landing.receipt;
  const date = (unix: number) => formatTimestamp(unix, LOCALE[lang]);

  const lines: Array<[string, string]> = [
    [r.recipient, shortenHex(row.idHash)],
    [r.program, row.programId ? shortenHex(row.programId) : "-"],
    [r.submitted, date(row.registeredAt)],
  ];
  if (row.approvedAt) lines.push([r.approved, date(row.approvedAt)]);
  // A fixed rule rather than a computed end time: the indexer keeps the first approval,
  // while the contract restarts the window from the latest one.
  lines.push([r.objectionWindow, r.objectionWindowValue]);
  if (row.disbursedAt) lines.push([r.disbursed, date(row.disbursedAt)]);
  lines.push([r.objections, String(row.disputes.length)]);

  const [amount, unit] = row.amountPerBeneficiary ? formatAmount(row.amountPerBeneficiary).split(" ") : ["-", ""];

  return (
    <>
      <dl className="divide-y divide-dashed divide-border px-5">
        {lines.map(([label, value]) => (
          <div key={label} className="flex items-baseline justify-between gap-4 py-2.5">
            <dt className="font-sans text-foreground/60">{label}</dt>
            <dd className="text-right tabular-nums text-foreground">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="border-t border-dashed border-border px-5 py-5">
        <div className="font-sans text-sm text-foreground/60">{r.amount}</div>
        <div className="mt-1 font-sans text-4xl font-semibold tracking-tight tabular-nums">
          {amount} <span className="text-xl font-medium text-foreground/60">{unit}</span>
        </div>
        <p className="mt-2 font-sans text-xs text-foreground/60">{r.tokenNote}</p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-border bg-background px-5 py-3 font-sans text-xs">
        <span className="inline-flex items-center gap-1.5 text-foreground/60">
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
            className="group inline-flex items-center gap-1 font-medium text-foreground hover:underline"
          >
            {r.viewTx}
            <ArrowIcon className="h-3.5 w-3.5 -rotate-45" />
          </a>
        ) : (
          <span className="text-foreground/60">{r.noTx}</span>
        )}
      </div>
    </>
  );
}
