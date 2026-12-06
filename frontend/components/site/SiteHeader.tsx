"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { text, type Language } from "@/lib/i18n/text";
import { ArrowCircleLink } from "./ArrowCircleLink";
import { LanguageToggle } from "./LanguageToggle";

/** An extra header entry: a link, or a button that runs an action (like opening a dialog). */
export type HeaderItem = { key: string; label: string; href?: string; onClick?: () => void };

type SiteHeaderProps = {
  lang: Language;
  /** Data-source badge. Shown in the pill on wide screens and in the menu below that. */
  status?: ReactNode;
  /** Replaces the default "Open audit" call to action. */
  action?: ReactNode;
  /** Entries after the main links, in the desktop nav and the mobile menu. */
  items?: HeaderItem[];
};

const navItemCls =
  "rounded-full px-3.5 py-2 text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent-verified";
const menuItemCls = "block w-full rounded-full px-4 py-3 text-left text-base text-foreground transition-colors hover:bg-plane-cream";

/** Floating pill header, shared by the landing page and /audit. */
export function SiteHeader({ lang, status, action, items = [] }: SiteHeaderProps) {
  const t = text[lang].nav;
  const pathname = usePathname();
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

  // Section links point at the landing page; from another route they need the "/" in front.
  const onHome = pathname === "/";
  const links: HeaderItem[] = [
    { key: "how", href: onHome ? "#cara-kerja" : "/#cara-kerja", label: t.howItWorks },
    { key: "audit", href: "/audit", label: t.audit },
    { key: "contracts", href: onHome ? "#kontrak" : "/#kontrak", label: t.contracts },
    ...items,
  ];
  const closeMenu = () => setMenuOpen(false);
  // With extra items the pill gets crowded, so the full nav waits for a wider screen.
  const wide = items.length > 0 || Boolean(status);

  const renderItem = (item: HeaderItem, inMenu: boolean) => {
    const current = item.href === pathname;
    const cls = inMenu
      ? `${menuItemCls} ${current ? "bg-plane-cream font-medium" : ""}`
      : `${navItemCls} ${current ? "bg-plane-cream text-foreground" : "text-foreground/70 hover:bg-plane-cream hover:text-foreground"}`;
    const onClick = () => {
      if (inMenu) closeMenu();
      item.onClick?.();
    };
    return item.href ? (
      <Link key={item.key} href={item.href} onClick={onClick} aria-current={current ? "page" : undefined} className={cls}>
        {item.label}
      </Link>
    ) : (
      <button key={item.key} type="button" onClick={onClick} className={cls}>
        {item.label}
      </button>
    );
  };

  return (
    <div className="sticky top-3 z-40 px-4 sm:top-4 md:px-8">
      <div ref={headerRef} className="relative mx-auto max-w-6xl">
        <header className="flex items-center justify-between gap-2 rounded-full bg-plane-paper py-1.5 pl-3 pr-1.5 shadow-sm sm:pl-4">
          <div className="flex min-w-0 items-center gap-3">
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
            {status && <div className="hidden xl:block">{status}</div>}
          </div>

          <nav aria-label={t.mainNav} className={`hidden items-center gap-1 ${wide ? "lg:flex" : "md:flex"}`}>
            {links.map((item) => renderItem(item, false))}
          </nav>

          <div className="flex items-center gap-2">
            <div className={`hidden ${wide ? "lg:block" : "md:block"}`}>
              <LanguageToggle lang={lang} />
            </div>
            {action ?? <ArrowCircleLink href="/audit">{t.openAudit}</ArrowCircleLink>}
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              aria-label={menuOpen ? t.closeMenu : t.menu}
              className={`flex h-10 w-10 items-center justify-center rounded-full text-foreground transition-colors hover:bg-plane-cream ${wide ? "lg:hidden" : "md:hidden"}`}
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </header>

        {menuOpen && (
          <div
            id="site-menu"
            className={`animate-menu-pop absolute inset-x-0 top-full mt-2 rounded-card bg-plane-paper p-2 shadow-sm ${wide ? "lg:hidden" : "md:hidden"}`}
          >
            <nav aria-label={t.mainNav}>{links.map((item) => renderItem(item, true))}</nav>
            {status && <div className="mt-2 border-t border-border px-4 pb-1 pt-3">{status}</div>}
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
