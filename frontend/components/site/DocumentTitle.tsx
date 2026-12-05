"use client";

import { useEffect } from "react";

/**
 * Keeps the tab title in the chosen language. The server always renders the
 * Indonesian title, and Next can write it back into <title> after hydration,
 * so re-apply whenever the head changes.
 */
export function useDocumentTitle(title: string) {
  useEffect(() => {
    const apply = () => {
      if (document.title !== title) document.title = title;
    };
    apply();
    const observer = new MutationObserver(apply);
    observer.observe(document.head, { childList: true, subtree: true, characterData: true });
    return () => observer.disconnect();
  }, [title]);
}

export function DocumentTitle({ title }: { title: string }) {
  useDocumentTitle(title);
  return null;
}
