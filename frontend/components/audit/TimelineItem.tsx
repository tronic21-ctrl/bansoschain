import type { ReactNode } from "react";
import { bscscanTx } from "@/lib/contracts";
import type { Language } from "@/lib/i18n/text";
import { ExplorerLink } from "@/components/ui/ExplorerLink";

export type TimelineTone = "default" | "reject" | "warning";

type TimelineItemProps = {
  label: string;
  date?: string;
  txHash?: string | null;
  linkLabel?: string;
  tone?: TimelineTone;
  lang: Language;
  children?: ReactNode;
};

const TONE: Record<TimelineTone, { dot: string; label: string }> = {
  default: { dot: "bg-foreground", label: "text-foreground" },
  reject: { dot: "bg-accent-rejected", label: "text-accent-rejected" },
  warning: { dot: "bg-accent-warning", label: "text-accent-warning" },
};

export function TimelineItem({ label, date, txHash, linkLabel, tone = "default", lang, children }: TimelineItemProps) {
  return (
    <li className="relative pl-5">
      <span aria-hidden="true" className={`absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full ring-4 ring-plane-paper ${TONE[tone].dot}`} />
      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
        <span className={`font-medium ${TONE[tone].label}`}>{label}</span>
        {date && <span className="text-xs tabular-nums text-foreground/60">{date}</span>}
        {txHash && <ExplorerLink href={bscscanTx(txHash)} label={linkLabel} lang={lang} />}
      </div>
      {children && <div className="mt-1 space-y-0.5 break-words text-foreground/80">{children}</div>}
    </li>
  );
}
