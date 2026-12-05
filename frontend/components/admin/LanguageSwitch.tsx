"use client";

import { LANGUAGES, type Language } from "@/lib/i18n/text";
import { setLanguage } from "@/lib/i18n/useLanguage";

export function LanguageSwitch({ lang }: { lang: Language }) {
  return (
    <div className="flex items-center gap-1 font-mono text-xs">
      {LANGUAGES.map((option) => (
        <button key={option} type="button" onClick={() => setLanguage(option)} className={`border px-2 py-1 ${lang === option ? "border-foreground bg-foreground text-background" : "border-border hover:bg-foreground/5"}`}>
          {option.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
