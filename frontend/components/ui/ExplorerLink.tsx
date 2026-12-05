import { text, type Language } from "@/lib/i18n/text";

export function ExplorerLink({ href, label, lang }: { href: string; label?: string; lang: Language }) {
  const linkText = label ?? text[lang].common.viewOnBscScan;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={linkText}
      title={linkText}
      className="-my-1 ml-0.5 inline-flex h-6 w-6 items-center justify-center align-middle text-foreground/50 transition-colors hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-verified"
    >
      <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter" aria-hidden="true">
        <path d="M14 4h6v6" />
        <path d="M20 4L10 14" />
        <path d="M18 14v6H4V6h6" />
      </svg>
    </a>
  );
}
