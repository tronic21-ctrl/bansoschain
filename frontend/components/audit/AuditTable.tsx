import { STATUS_COLOR, type AuditRow, type DisplayStatus } from "@/lib/audit";
import { formatAmount, shortenHex } from "@/lib/format";
import { text, type Language } from "@/lib/i18n/text";

// Statuses still in progress get a hollow marker; final ones a filled marker.
const HOLLOW_MARKER: DisplayStatus[] = ["menunggu_verifikasi", "disetujui_masa_sanggah", "siap_cair"];

type AuditTableProps = {
  rows: AuditRow[];
  /** Whether the unfiltered list is empty, to pick the right empty message. */
  hasAnyRows: boolean;
  onSelect: (row: AuditRow) => void;
  lang: Language;
};

export function AuditTable({ rows, hasAnyRows, onSelect, lang }: AuditTableProps) {
  const t = text[lang];
  return (
    <div className="w-full min-w-0">
      <table className="w-full table-fixed border border-border bg-surface font-sans text-xs sm:text-sm">
        <thead>
          <tr className="bg-foreground text-left text-background">
            <th className="w-[37%] p-2 sm:p-3 font-normal">{t.dashboard.recipient}</th>
            <th className="w-[37%] p-2 sm:p-3 font-normal">{t.dashboard.status}</th>
            <th className="w-[26%] p-2 sm:p-3 font-normal">{t.dashboard.amount}</th>
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={3} className="p-6 text-center text-foreground/50">
                {hasAnyRows ? t.dashboard.noMatches : t.dashboard.empty}
              </td>
            </tr>
          ) : (
            rows.map((row) => (
              <tr
                key={row.idHash}
                onClick={() => onSelect(row)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelect(row);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={t.dashboard.viewRowDetails(shortenHex(row.idHash))}
                className="border-b border-border last:border-b-0 cursor-pointer hover:bg-foreground/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent-verified"
              >
                <td className="break-words p-2 sm:p-3">{shortenHex(row.idHash)}</td>
                <td className={`break-words p-2 sm:p-3 ${STATUS_COLOR[row.status]}`}>
                  <span className="inline-flex items-center gap-2"><span aria-hidden="true" className={`inline-block h-2.5 w-2.5 ${HOLLOW_MARKER.includes(row.status) ? "border-[1.5px] border-current" : "bg-current"}`} />{t.status[row.status]}</span>
                  {row.disputes.length > 0 && (
                    <span className="ml-2 inline-block border border-accent-rejected px-1.5 py-0.5 align-middle text-[10px] font-sans text-accent-rejected">
                      {row.disputes.length} {row.disputes.length > 1 ? t.dashboard.objectionBadge.other : t.dashboard.objectionBadge.one}
                    </span>
                  )}
                </td>
                <td className="break-words p-2 sm:p-3 tabular-nums">{row.amountPerBeneficiary ? formatAmount(row.amountPerBeneficiary) : "-"}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
