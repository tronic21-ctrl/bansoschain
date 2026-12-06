"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { text, type Language } from "@/lib/i18n/text";
import { ArrowCircleLink } from "./ArrowCircleLink";
import { LanguageToggle } from "./LanguageToggle";

/** Floating pill header for the landing page. */
export function SiteHeader({ lang }: { lang: Language }) {
  const t = text[lang].nav;
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handlePointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) setMenuOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const links = [
    { href: "#cara-kerja", label: t.howItWorks },
    { href: "/audit", label: t.audit },
    { href: "#kontrak", label: t.contracts },
  ];
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="sticky top-3 z-40 px-4 sm:top-4 md:px-8">
      <div ref={headerRef} className="relative mx-auto max-w-6xl">
        <header className="flex items-center justify-between gap-2 rounded-full bg-plane-paper py-1.5 pl-3 pr-1.5 shadow-sm sm:pl-4">
          <Link href="/" aria-label={t.home} className="flex shrink-0 items-center">
            <Image
              src="/logo-wordmark-light.svg"
              alt="BanSOSChain"
              width={340}
              height={84}
              priority
              className="h-[32px] w-auto sm:h-[40px]"
            />
          </Link>

          <nav aria-label={t.mainNav} className="hidden items-center gap-1 md:flex">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full px-3.5 py-2 text-sm text-foreground/70 transition-colors hover:bg-foreground/5 hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden md:block">
              <LanguageToggle lang={lang} />
            </div>
            <ArrowCircleLink href="/audit">{t.openAudit}</ArrowCircleLink>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              aria-label={menuOpen ? t.closeMenu : t.menu}
              className="flex h-10 w-10 items-center justify-center rounded-full text-foreground hover:bg-foreground/5 md:hidden"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="square" aria-hidden="true">
                {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </header>

        {menuOpen && (
          <div id="site-menu" className="animate-menu-pop absolute inset-x-0 top-full mt-2 rounded-card bg-plane-paper p-2 shadow-sm md:hidden">
            <nav aria-label={t.mainNav}>
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className="block rounded-full px-4 py-3 text-base text-foreground hover:bg-plane-cream"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="mt-2 flex items-center justify-between border-t border-border px-4 pb-1 pt-3">
              <span className="font-mono text-xs uppercase tracking-wider text-foreground/60">{t.language}</span>
              <LanguageToggle lang={lang} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
