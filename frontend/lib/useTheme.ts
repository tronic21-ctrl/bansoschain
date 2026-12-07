"use client";

import { useSyncExternalStore } from "react";
import { isTheme, THEME_STORAGE_KEY, type Theme } from "./theme";

const CHANGE_EVENT = "bansoschain-theme";
const DARK_QUERY = "(prefers-color-scheme: dark)";

function readTheme(): Theme {
  const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
  if (isTheme(stored)) return stored;
  return window.matchMedia(DARK_QUERY).matches ? "dark" : "light";
}

/** Swaps data-theme on <html>, with colour transitions held for one frame so everything changes together. */
function applyTheme(theme: Theme) {
  const root = document.documentElement;
  if (root.dataset.theme === theme) return;
  root.dataset.themeSwitching = "";
  root.dataset.theme = theme;
  // Reading a computed value forces the style recalc while transitions are still off.
  void window.getComputedStyle(document.body).backgroundColor;
  window.requestAnimationFrame(() => {
    delete root.dataset.themeSwitching;
  });
}

function subscribe(onChange: () => void) {
  // Another tab or the system setting can change the theme too; the document follows here
  // rather than in an effect, which would briefly apply the server snapshot during hydration.
  const sync = () => {
    applyTheme(readTheme());
    onChange();
  };
  const handleStorage = (event: StorageEvent) => {
    if (event.key === THEME_STORAGE_KEY) sync();
  };
  const media = window.matchMedia(DARK_QUERY);
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", handleStorage);
  media.addEventListener("change", sync);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", handleStorage);
    media.removeEventListener("change", sync);
  };
}

export function setTheme(next: Theme) {
  window.localStorage.setItem(THEME_STORAGE_KEY, next);
  applyTheme(next);
  window.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: next }));
}

/** Theme from localStorage, falling back to prefers-color-scheme. Server render uses "light". */
export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, readTheme, () => "light" as const);
}
