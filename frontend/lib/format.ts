export function shortenHex(value: string, chars = 6): string {
  return `${value.slice(0, chars + 2)}...${value.slice(-4)}`;
}

export function formatTimestamp(unixSeconds: number, locale = "id-ID"): string {
  return new Date(unixSeconds * 1000).toLocaleString(locale, {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export function formatAmount(weiString: string): string {
  const wei = BigInt(weiString);
  const divisor = BigInt(10) ** BigInt(18);
  const whole = wei / divisor;
  return `${whole.toString()} mDANA`;
}

/** A calendar date in WIB, so the snapshot date reads the same for every visitor. */
export function formatDateWIB(unixSeconds: number, locale: string, month: "long" | "short" = "long"): string {
  return new Intl.DateTimeFormat(locale, { day: "numeric", month, year: "numeric", timeZone: "Asia/Jakarta" }).format(
    new Date(unixSeconds * 1000),
  );
}
