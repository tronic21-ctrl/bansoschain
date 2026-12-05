"use client";

import { useEffect, useRef } from "react";
import { LANGUAGES, text, type Language } from "@/lib/i18n/text";
import { setLanguage } from "@/lib/i18n/useLanguage";
import { AdminLink } from "./HeaderControls";

type MenuButtonProps = {
  lang: Language;
  open: boolean;
  onToggle: () => void;
  onAbout: () => void;
};

export function MenuButton({ lang, open, onToggle, onAbout }: MenuButtonProps) {
  const t = text[lang].header;
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (event: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        onToggle();
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onToggle();
    };
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onToggle]);

  return (
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={t.menu}
        className="flex h-10 w-10 items-center justify-center border border-background/40 font-mono text-lg text-background hover:bg-background hover:text-foreground"
      >
        <span aria-hidden="true">☰</span>
      </button>
      {open && (
        <div className="absolute right-0 top-12 z-40 w-56 border border-border bg-surface p-3 shadow-lg animate-menu-pop" role="menu">
          <div className="mb-2 border-b border-border pb-2">
            <span className="mb-2 block font-mono text-[10px] uppercase tracking-wider text-foreground/50">{t.language}</span>
            <div className="flex gap-1">
              {LANGUAGES.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setLanguage(option)}
                  className={`border px-3 py-1 font-mono text-xs ${lang === option ? "border-foreground bg-foreground text-background" : "border-border hover:bg-foreground/5"}`}
                >
                  {option.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
          <AdminLink lang={lang} />
          <button
            type="button"
            onClick={onAbout}
            className="mt-2 block w-full border border-border px-3 py-2 text-left font-sans text-xs hover:bg-foreground hover:text-background"
            role="menuitem"
          >
            {t.about}
          </button>
        </div>
      )}
      <style jsx>{`
        @keyframes menuPop {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-menu-pop {
          transform-origin: top right;
          animation: menuPop 0.15s ease-out;
        }
      `}</style>
    </div>
  );
}
