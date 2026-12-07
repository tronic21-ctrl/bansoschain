"use client";

import { LANGUAGES, text, type Language } from "@/lib/i18n/text";
import { setLanguage } from "@/lib/i18n/useLanguage";

/** ID/EN switch. Writes the same localStorage key the dashboard reads. */
export function LanguageToggle({ lang, tone = "dark" }: { lang: Language; tone?: "dark" | "light" }) {
  const frame = tone === "dark" ? "border-border" : "border-background/30";
  const active = tone === "dark" ? "bg-foreground text-background" : "bg-background text-foreground";
  const idle = tone === "dark" ? "text-foreground/65 hover:text-foreground" : "text-background/70 hover:text-background";
  return (
    <div role="group" aria-label={text[lang].nav.language} className={`inline-flex rounded-full border p-0.5 font-mono text-xs ${frame}`}>
      {LANGUAGES.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={lang === option}
          onClick={() => setLanguage(option)}
          className={`rounded-full px-2.5 py-1 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent-verified ${lang === option ? active : idle}`}
        >
          {option.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
