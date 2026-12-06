import { STATUS_PILL, type AuditRow, type DisplayStatus } from "@/lib/audit";
import { formatTokens, shortenHex } from "@/lib/format";
import { text, type Language } from "@/lib/i18n/text";

type AuditTableProps = {
  rows: AuditRow[];
  /** Whether the unfiltered list is empty, to pick the right empty message. */
  hasAnyRows: boolean;
  selectedId: string | null;
  onSelect: (row: AuditRow) => void;
  lang: Language;
};

export function AuditTable({ rows, hasAnyRows, selectedId, onSelect, lang }: AuditTableProps) {
  const t = text[lang];
  const shortStatus: Partial<Record<DisplayStatus, string>> = t.statusShort;
  return (
    <div className="w-full min-w-0 overflow-hidden rounded-card bg-plane-paper">
      <table className="w-full table-fixed font-sans text-xs sm:text-sm">
        <thead>
          <tr className="border-b border-border text-left text-foreground/60">
            <th className="w-[34%] px-3 py-3 font-medium sm:px-5">{t.dashboard.recipient}</th>
            <th className="w-[44%] px-3 py-3 font-medium sm:px-5">{t.dashboard.status}</th>
            <th className="w-[22%] px-3 py-3 font-medium sm:px-5">{t.dashboard.amount}</th>
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={3} className="p-8 text-center text-foreground/60">
                {hasAnyRows ? t.dashboard.noMatches : t.dashboard.empty}
              </td>
            </tr>
          ) : (
            rows.map((row) => {
              const selected = row.idHash === selectedId;
              return (
                <tr
                  key={row.idHash}
                  data-row-id={row.idHash}
                  onClick={() => onSelect(row)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onSelect(row);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-pressed={selected}
                  aria-label={t.dashboard.viewRowDetails(shortenHex(row.idHash))}
                  className={`cursor-pointer border-b border-border transition-colors last:border-b-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent-verified ${selected ? "bg-plane-cream" : "hover:bg-plane-cream/60"}`}
                >
                  <td className={`whitespace-nowrap px-3 py-3 sm:px-5 ${selected ? "font-medium" : ""}`}>
                    {/* 390px leaves about 98px here; the shorter form always fits, even in medium weight. */}
                    <span className="sm:hidden">{shortenHex(row.idHash, 4)}</span>
                    <span className="hidden sm:inline">{shortenHex(row.idHash)}</span>
                  </td>
                  <td className="px-3 py-3 sm:px-5">
                    <span className="flex flex-wrap items-center gap-1.5">
                      <span className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${STATUS_PILL[row.status]}`}>
                        {/* Narrow cells get the short label; the panel and wide screens keep the full one. */}
                        <span className="sm:hidden">{shortStatus[row.status] ?? t.status[row.status]}</span>
                        <span className="hidden sm:inline">{t.status[row.status]}</span>
                      </span>
                      {row.disputes.length > 0 && (
                        <span className="inline-flex items-center rounded-full bg-accent-rejected/10 px-2.5 py-1 text-xs font-medium text-accent-rejected">
                          {row.disputes.length} {row.disputes.length > 1 ? t.dashboard.objectionBadge.other : t.dashboard.objectionBadge.one}
                        </span>
                      )}
                    </span>
                  </td>
                  <td className="break-words px-3 py-3 tabular-nums sm:px-5">
                    {row.amountPerBeneficiary ? formatTokens(row.amountPerBeneficiary) : "-"}
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}
