"use client";

import { text } from "@/lib/i18n/text";
import { useLanguage } from "@/lib/i18n/useLanguage";
import { DocumentTitle } from "@/components/site/DocumentTitle";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Contracts, HonestNote, Hero, HowItWorks, Positioning, StatRibbon } from "./Sections";

export function LandingPage() {
  const lang = useLanguage();
  const t = text[lang];
  return (
    <>
      <DocumentTitle title={t.meta.homeTitle} />
      <a
        href="#konten"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-foreground focus:px-4 focus:py-2 focus:text-background"
      >
        {t.nav.skipToContent}
      </a>
      <SiteHeader lang={lang} />
      <main id="konten" className="flex-1">
        <Hero lang={lang} />
        <StatRibbon lang={lang} />
        <Positioning lang={lang} />
        <HowItWorks lang={lang} />
        <HonestNote lang={lang} />
        <Contracts lang={lang} />
      </main>
      <SiteFooter lang={lang} />
    </>
  );
}
