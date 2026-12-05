import type { ReactNode } from "react";
import { bscscanTx } from "@/lib/contracts";
import type { Language } from "@/lib/i18n/text";
import { ExplorerLink } from "@/components/ui/ExplorerLink";

type TimelineItemProps = {
  label: string;
  date?: string;
  txHash?: string | null;
  linkLabel?: string;
  tone?: "reject";
  lang: Language;
  children?: ReactNode;
};

export function TimelineItem({ label, date, txHash, linkLabel, tone, lang, children }: TimelineItemProps) {
  const reject = tone === "reject";
  return (
    <li className="relative pl-5">
      <span
        aria-hidden="true"
        className={`absolute -left-[4px] top-1.5 h-2 w-2 ${reject ? "bg-accent-rejected" : "bg-foreground"}`}
      />
      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
        <span className={`font-medium ${reject ? "text-accent-rejected" : "text-foreground"}`}>{label}</span>
        {date && <span className="text-xs tabular-nums text-foreground/60">{date}</span>}
        {txHash && <ExplorerLink href={bscscanTx(txHash)} label={linkLabel} lang={lang} />}
      </div>
      {children && <div className="mt-1 space-y-0.5 break-words text-foreground/80">{children}</div>}
    </li>
  );
}
