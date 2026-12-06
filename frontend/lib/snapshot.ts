import { formatDateWIB } from "./format";
import type { Language } from "./i18n/text";
import { SNAPSHOT_META } from "./onchain-snapshot";

const LOCALE: Record<Language, string> = { id: "id-ID", en: "en-GB" };

/** The date the bundled on-chain snapshot runs up to, for the offline-indexer notices. */
export function snapshotDate(lang: Language, month: "long" | "short" = "long"): string {
  return formatDateWIB(SNAPSHOT_META.toBlockTimestamp, LOCALE[lang], month);
}

export const SNAPSHOT_BLOCK = SNAPSHOT_META.toBlock;
