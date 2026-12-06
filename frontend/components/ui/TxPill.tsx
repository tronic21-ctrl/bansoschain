import { bscscanTx } from "@/lib/contracts";
import { text, type Language } from "@/lib/i18n/text";
import { ArrowIcon } from "@/components/site/ArrowIcon";

/** A small ink pill that opens a transaction on BscScan. */
export function TxPill({ hash, lang }: { hash: string; lang: Language }) {
  return (
    <a
      href={bscscanTx(hash)}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-plane-ink px-3 py-1.5 text-xs font-medium text-background transition-colors hover:bg-plane-ink/85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-verified"
    >
      {text[lang].common.viewOnBscScan}
      <ArrowIcon className="h-3.5 w-3.5 -rotate-45" />
    </a>
  );
}
