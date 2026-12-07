"use client";

import { text, type Language } from "@/lib/i18n/text";
import { setTheme, useTheme } from "@/lib/useTheme";

// The icons follow data-theme through the dark: variant rather than React state, so the
// server-rendered button already shows the right one before hydration.
const iconCls =
  "theme-icon absolute h-4 w-4 motion-safe:transition-[opacity,scale,rotate] motion-safe:duration-(--motion-hover) motion-safe:ease-(--motion-ease-out)";

/** Light/dark switch. Sits next to the language toggle and matches its height. */
export function ThemeToggle({ lang }: { lang: Language }) {
  const theme = useTheme();
  const t = text[lang].nav;
  const label = theme === "dark" ? t.themeToLight : t.themeToDark;
  return (
    <button
      type="button"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      aria-label={label}
      title={label}
      className="relative inline-flex h-7.5 w-11 items-center justify-center rounded-full border border-border text-foreground/70 transition-colors hover:bg-plane-cream hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent-verified"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        className={`${iconCls} dark:rotate-90 dark:scale-50 dark:opacity-0`}
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4L6 18M18 6l1.4-1.4" />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`${iconCls} -rotate-90 scale-50 opacity-0 dark:rotate-0 dark:scale-100 dark:opacity-100`}
      >
        <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
      </svg>
    </button>
  );
}
