"use client";

import Image from "next/image";
import Link from "next/link";
import type { IndexerSource } from "@/lib/graphql";
import { text, type Language } from "@/lib/i18n/text";
import { ConnectButton, IndexerBadge } from "./HeaderControls";
import { MenuButton } from "./MenuButton";

type AuditHeaderProps = {
  lang: Language;
  /** Undefined while the audit trail is still loading. */
  source: IndexerSource | undefined;
  menuOpen: boolean;
  onToggleMenu: () => void;
  onAbout: () => void;
};

export function AuditHeader({ lang, source, menuOpen, onToggleMenu, onAbout }: AuditHeaderProps) {
  return (
    <header className="w-full border-b-4 border-accent-verified bg-foreground">
      <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-y-4 gap-x-2 px-4 py-4">

        {/* Logo: top left on mobile, far left on desktop */}
        <div className="flex min-w-0 items-center order-1">
          <Link href="/" className="flex min-w-0 items-center">
            <Image
              src="/logo-wordmark-dark.svg"
              alt="BanSOSChain"
              width={170}
              height={42}
              priority
              className="h-auto w-[133px] sm:h-[42px] sm:w-auto"
            />
          </Link>
        </div>

        {/* Menu: top right on mobile, far right on desktop */}
        <div className="flex items-center order-2 sm:order-4">
          <MenuButton lang={lang} open={menuOpen} onToggle={onToggleMenu} onAbout={onAbout} />
        </div>

        {/* Line break, mobile only */}
        <div className="w-full order-3 sm:hidden" />

        {/* Badges: bottom left on mobile, middle left on desktop */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 order-4 sm:order-2 sm:ml-4 sm:flex-1">
          {source && (
            <>
              <span className="min-w-0"><IndexerBadge source={source} lang={lang} /></span>
              <span className="border border-border px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-background/70">
                {text[lang].header.prototype}
              </span>
            </>
          )}
        </div>

        {/* Connect: bottom right on mobile, middle right on desktop */}
        <div className="flex items-center order-5 sm:order-3">
          <ConnectButton lang={lang} />
        </div>

      </div>
    </header>
  );
}
