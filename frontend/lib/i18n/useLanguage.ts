"use client";

import { useEffect, useSyncExternalStore } from "react";
import type { Language } from "./text";

const STORAGE_KEY = "bansoschain-language";
const CHANGE_EVENT = "bansoschain-language";

const isLanguage = (value: unknown): value is Language => value === "id" || value === "en";

function readLanguage(): Language {
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (isLanguage(stored)) return stored;
  return window.navigator.language.toLowerCase().startsWith("id") ? "id" : "en";
}

function subscribe(onChange: () => void) {
  const handleStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) onChange();
  };
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", handleStorage);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", handleStorage);
  };
}

export function setLanguage(next: Language) {
  window.localStorage.setItem(STORAGE_KEY, next);
  window.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: next }));
}

/** Language from localStorage, falling back to the browser language. Server render uses "id". */
export function useLanguage(): Language {
  const lang = useSyncExternalStore(subscribe, readLanguage, () => "id" as const);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return lang;
}
