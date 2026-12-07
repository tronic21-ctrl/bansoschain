"use client";

import { useEffect } from "react";
import { text, type Language } from "@/lib/i18n/text";

export function PrototypeInfo({ onClose, lang }: { onClose: () => void; lang: Language }) {
  const t = text[lang];
  const about = t.about;

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/40 p-4 dark:bg-page/80"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="animate-fade-slide-up max-h-[calc(100dvh-2rem)] w-full max-w-2xl overflow-y-auto rounded-panel bg-plane-paper p-5 shadow-xl sm:p-8 dark:ring-1 dark:ring-border"
        role="dialog"
        aria-modal="true"
        aria-labelledby="prototype-info-title"
      >
        <div className="mb-5 flex items-start justify-between gap-4 border-b border-border pb-4">
          <div>
            <p className="mb-2 font-mono text-label uppercase text-accent-verified">
              {about.kicker}
            </p>
            <h2 id="prototype-info-title" className="text-2xl font-semibold tracking-tight">
              {about.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 rounded-full bg-plane-cream px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-page dark:inset-ring dark:inset-ring-border focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-verified"
          >
            {t.common.close}
          </button>
        </div>

        <div className="space-y-6 text-sm leading-relaxed">
          <section className="space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-wider text-foreground/65">{about.aboutHeading}</h3>
            <p className="text-base font-sans">{about.intro}</p>
            <p className="rounded-card bg-accent-warning p-4 text-background">{about.simulatedNotice}</p>
          </section>

          <section className="space-y-4 pt-4">
            <h3 className="font-mono text-xs uppercase tracking-wider text-foreground/65">{about.stepsHeading}</h3>
            <div className="space-y-3">
              {t.howItWorks.steps.map(({ number, title, description }) => (
                <div key={number} className="flex items-start gap-4 rounded-card bg-plane-cream p-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent-verified font-mono text-sm text-background">
                    {number}
                  </div>
                  <div>
                    <div className="font-sans font-medium text-base mb-1">{title}</div>
                    <p className="text-sm text-foreground/70">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-4 pt-4 border-t border-border mt-6">
            <h3 className="font-mono text-xs uppercase tracking-wider text-foreground/65">{about.benefitsHeading}</h3>
            <dl className="grid gap-4 sm:grid-cols-2">
              {about.benefits.map(({ title, description }) => (
                <div key={title} className="border-t border-border pt-3">
                  <dt className="font-sans font-medium text-base mb-1">{title}</dt>
                  <dd className="text-sm text-foreground/70">{description}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </section>
    </div>
  );
}
