import type { Text } from "@/lib/i18n/text";

/** "Siti Aminah" -> "S**i A****h", like the official aid-checking portal. */
export function maskName(fullName: string): string {
  return fullName
    .split(" ")
    .map((word) => {
      if (word.length <= 2) return word;
      return word[0] + "*".repeat(word.length - 2) + word[word.length - 1];
    })
    .join(" ");
}

export const proofLabel = (label: string, t: Text) => t.proofLabels[label] ?? label;
