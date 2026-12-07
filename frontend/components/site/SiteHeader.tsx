"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { text, type Language } from "@/lib/i18n/text";
import { ArrowCircleLink } from "./ArrowCircleLink";
import { LanguageToggle } from "./LanguageToggle";
import { ThemeToggle } from "./ThemeToggle";

/** An extra header entry: a link, or a button that runs an action (like opening a dialog). */
export type HeaderItem = { key: string; label: string; href?: string; onClick?: () => void };

type SiteHeaderProps = {
  lang: Language;
  /** Data-source badge. In the pill from 1440px; below that in the "More" dropdown and the mobile menu. */
  status?: ReactNode;
  /** Replaces the default "Open audit" call to action. */
  action?: ReactNode;
  /** Extra entries: in the desktop "More" dropdown, and after the main links in the mobile menu. */
  items?: HeaderItem[];
};

const navItemCls =
  "whitespace-nowrap rounded-full px-3.5 py-2 text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent-verified";
const menuItemCls = "block w-full rounded-full px-4 py-3 text-left text-base text-foreground transition-colors hover:bg-plane-cream";
const dropdownItemCls =
  "block w-full whitespace-nowrap rounded-full px-4 py-2.5 text-left text-sm text-foreground transition-colors hover:bg-plane-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent-verified";

type OpenPanel = "menu" | "more" | null;

/** Floating pill header, shared by the landing page, /audit and /admin. */
export function SiteHeader({ lang, status, action, items = [] }: SiteHeaderProps) {
  const t = text[lang].nav;
  const pathname = usePathname();
  const [openPanel, setOpenPanel] = useState<OpenPanel>(null);
  const menuOpen = openPanel === "menu";
  const moreOpen = openPanel === "more";
  const headerRef = useRef<HTMLDivElement>(null);
  const moreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!openPanel) return;
    // The mobile menu belongs to the whole header; the More dropdown only to its own button.
    const scope = openPanel === "more" ? moreRef : headerRef;
    const handlePointerDown = (event: PointerEvent) => {
      if (scope.current && !scope.current.contains(event.target as Node)) setOpenPanel(null);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenPanel(null);
    };
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [openPanel]);

  // Section links point at the landing page; from another route they need the "/" in front.
  const onHome = pathname === "/";
  const mainLinks: HeaderItem[] = [
    { key: "how", href: onHome ? "#cara-kerja" : "/#cara-kerja", label: t.howItWorks },
    { key: "audit", href: "/audit", label: t.audit },
    { key: "contracts", href: onHome ? "#kontrak" : "/#kontrak", label: t.contracts },
  ];
  const closePanels = () => setOpenPanel(null);
  // Extra items or a badge crowd the pill: the full nav waits for lg and the extras sit in a "More"
  // dropdown; the badge joins the pill from 1440px. Rendered at 1024-1920, ID and EN, with and without
  // a verifier wallet: everything stays on one line. Extras inline next to the badge would need about
  // 40px more than the 1152px pill once the Admin link is there, so they stay in the dropdown.
  const wide = items.length > 0 || Boolean(status);

  const renderItem = (item: HeaderItem, place: "nav" | "menu" | "dropdown") => {
    const current = item.href === pathname;
    const cls =
      place === "menu"
        ? `${menuItemCls} ${current ? "bg-plane-cream font-medium" : ""}`
        : place === "dropdown"
          ? `${dropdownItemCls} ${current ? "bg-plane-cream font-medium" : ""}`
          : `${navItemCls} ${current ? "bg-plane-cream text-foreground" : "text-foreground/70 hover:bg-plane-cream hover:text-foreground"}`;
    const onClick = () => {
      if (place === "menu" || place === "dropdown") closePanels();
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
        <header className="flex items-center justify-between gap-2 rounded-full bg-plane-paper py-1.5 pl-3 pr-1.5 shadow-sm sm:pl-4 dark:ring-1 dark:ring-border">
          <div className="flex min-w-0 items-center gap-3">
            <Link href="/" aria-label={t.home} className="flex shrink-0 items-center">
              {/* Both logos are rendered and CSS picks one, so the server HTML is right for either theme. */}
              <Image
                src="/logo-wordmark-light.svg"
                alt="BanSOSChain"
                width={340}
                height={84}
                priority
                className="h-[32px] w-auto sm:h-[40px] dark:hidden"
              />
              <Image
                src="/logo-wordmark-dark.svg"
                alt="BanSOSChain"
                width={340}
                height={84}
                priority
                className="hidden h-[32px] w-auto sm:h-[40px] dark:block"
              />
            </Link>
            {status && <div className="hidden hd:block">{status}</div>}
          </div>

          <nav aria-label={t.mainNav} className={`hidden items-center gap-1 ${wide ? "lg:flex" : "md:flex"}`}>
            {mainLinks.map((item) => renderItem(item, "nav"))}
            {wide && (
              <div ref={moreRef} className="relative">
                <button
                  type="button"
                  onClick={() => setOpenPanel(moreOpen ? null : "more")}
                  aria-expanded={moreOpen}
                  aria-controls="site-more"
                  className={`${navItemCls} inline-flex items-center gap-1 ${moreOpen ? "bg-plane-cream text-foreground" : "text-foreground/70 hover:bg-plane-cream hover:text-foreground"}`}
                >
                  {t.more}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className={`h-4 w-4 motion-safe:transition-transform motion-safe:duration-200 ${moreOpen ? "motion-safe:rotate-180" : ""}`}
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </button>
                {moreOpen && (
                  <div
                    id="site-more"
                    className="animate-menu-pop absolute right-0 top-full z-10 mt-3 min-w-56 rounded-card bg-plane-paper p-2 shadow-sm ring-1 ring-border"
                  >
                    {items.map((item) => renderItem(item, "dropdown"))}
                    {status && <div className={`px-4 pb-1.5 pt-3 hd:hidden ${items.length > 0 ? "mt-2 border-t border-border" : ""}`}>{status}</div>}
                  </div>
                )}
              </div>
            )}
          </nav>

          <div className="flex items-center gap-2">
            <div className={`hidden items-center gap-2 ${wide ? "lg:flex" : "md:flex"}`}>
              <LanguageToggle lang={lang} />
              <ThemeToggle lang={lang} />
            </div>
            {action ?? <ArrowCircleLink href="/audit">{t.openAudit}</ArrowCircleLink>}
            <button
              type="button"
              onClick={() => setOpenPanel(menuOpen ? null : "menu")}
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
            className={`animate-menu-pop absolute inset-x-0 top-full mt-2 rounded-card bg-plane-paper p-2 shadow-sm dark:ring-1 dark:ring-border ${wide ? "lg:hidden" : "md:hidden"}`}
          >
            <nav aria-label={t.mainNav}>{[...mainLinks, ...items].map((item) => renderItem(item, "menu"))}</nav>
            {status && <div className="mt-2 border-t border-border px-4 pb-1 pt-3">{status}</div>}
            <div className="mt-2 flex items-center justify-between border-t border-border px-4 pb-1 pt-3">
              <span className="font-mono text-xs uppercase tracking-wider text-foreground/60">{t.language}</span>
              <LanguageToggle lang={lang} />
            </div>
            <div className="flex items-center justify-between px-4 pb-1 pt-3">
              <span className="font-mono text-xs uppercase tracking-wider text-foreground/60">{t.theme}</span>
              <ThemeToggle lang={lang} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
