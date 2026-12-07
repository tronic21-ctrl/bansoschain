import Image from "next/image";
import Link from "next/link";
import { text, type Language } from "@/lib/i18n/text";
import { DEMO_VIDEO_URL, REPO_URL } from "@/lib/links";
import { ArrowCircleLink } from "./ArrowCircleLink";
import { LanguageToggle } from "./LanguageToggle";

export function SiteFooter({ lang }: { lang: Language }) {
  const t = text[lang];
  const f = t.landing.footer;
  const linkCls = "text-sm text-background/75 underline-offset-4 hover:text-background hover:underline";
  return (
    <footer className="rounded-t-panel bg-plane-ink text-background">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-12 md:px-8 md:py-16">
        <div className="md:col-span-6">
          <Link href="/" aria-label={t.nav.home} className="inline-flex">
            {/* The ink plane turns cream in the dark theme, so the logo flips the other way. */}
            <Image src="/logo-wordmark-dark.svg" alt="BanSOSChain" width={340} height={84} className="h-[38px] w-auto dark:hidden" />
            <Image src="/logo-wordmark-light.svg" alt="BanSOSChain" width={340} height={84} className="hidden h-[38px] w-auto dark:block" />
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-background/75">{f.tagline}</p>
          <div className="mt-6">
            <ArrowCircleLink href="/audit" tone="light">{t.nav.openAudit}</ArrowCircleLink>
          </div>
        </div>

        <nav aria-label={t.nav.mainNav} className="md:col-span-3">
          <ul className="space-y-3">
            <li><Link href="/audit" className={linkCls}>{t.nav.audit}</Link></li>
            <li><Link href="#cara-kerja" className={linkCls}>{t.nav.howItWorks}</Link></li>
            <li><Link href="#kontrak" className={linkCls}>{t.nav.contracts}</Link></li>
          </ul>
        </nav>

        <div className="md:col-span-3">
          <ul className="space-y-3">
            <li><a href={REPO_URL} target="_blank" rel="noopener noreferrer" className={linkCls}>{f.github}</a></li>
            <li><a href={DEMO_VIDEO_URL} target="_blank" rel="noopener noreferrer" className={linkCls}>{f.demoVideo}</a></li>
          </ul>
          <div className="mt-6">
            <LanguageToggle lang={lang} tone="light" />
          </div>
        </div>
      </div>
      <div className="border-t border-background/15">
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs text-background/60 md:px-8 dark:text-background/70">{f.builtFor}</p>
      </div>
    </footer>
  );
}
