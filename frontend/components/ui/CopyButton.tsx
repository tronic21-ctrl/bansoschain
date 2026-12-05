"use client";

import { useState } from "react";
import { text, type Language } from "@/lib/i18n/text";

export function CopyButton({ value, what, lang }: { value: string; what: string; lang: Language }) {
  const t = text[lang].common;
  const [state, setState] = useState<"idle" | "ok" | "fail">("idle");
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setState("ok");
    } catch {
      setState("fail");
    }
    setTimeout(() => setState("idle"), 1500);
  }
  const base = t.copy(what);
  const title = state === "ok" ? t.copied : state === "fail" ? t.copyFailed : base;
  const tone =
    state === "ok" ? "text-accent-verified"
    : state === "fail" ? "text-accent-rejected"
    : "text-foreground/50 hover:text-foreground";
  return (
    <span className="-my-1 inline-flex align-middle">
      <button
        type="button"
        onClick={copy}
        aria-label={base}
        title={title}
        className={`ml-1.5 inline-flex h-6 w-6 items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-verified ${tone}`}
      >
        <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter" aria-hidden="true">
          {state === "ok" ? (
            <path d="M4 12l5 5L20 6" />
          ) : state === "fail" ? (
            <path d="M6 6l12 12M18 6L6 18" />
          ) : (
            <>
              <rect x="9" y="9" width="11" height="11" />
              <path d="M5 15V5h10" />
            </>
          )}
        </svg>
      </button>
      <span className="sr-only" role="status">{state === "ok" ? t.copied : state === "fail" ? t.copyFailed : ""}</span>
    </span>
  );
}
