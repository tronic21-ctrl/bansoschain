"use client";

import { useEffect, useRef, type CSSProperties } from "react";

/** Count-up length for the numbers ribbon. CSS motion constants live in globals.css. */
export const COUNT_UP_MS = 1100;

/** How much of an element must be on screen before it animates in. */
const REVEAL_RATIO = 0.2;

export function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Position in a staggered sequence, read by the CSS as --i. */
export function stagger(index: number): CSSProperties {
  return { "--i": index } as CSSProperties;
}

export const easeOutCubic = (progress: number) => 1 - (1 - progress) ** 3;

/**
 * Calls `onArm` if the element starts off screen and `onEnter` once it scrolls into view.
 * Elements that are already visible when the page loads are left alone, so nothing that
 * the visitor can already see disappears and comes back. Does nothing with reduced motion.
 */
export function useInView<T extends HTMLElement>(onArm: (el: T) => void, onEnter: (el: T) => void) {
  const ref = useRef<T>(null);
  const handlers = useRef({ onArm, onEnter });

  useEffect(() => {
    handlers.current = { onArm, onEnter };
  });

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    let firstReport = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (firstReport) {
          firstReport = false;
          if (entry.intersectionRatio > 0) {
            observer.disconnect();
            return;
          }
          handlers.current.onArm(el);
          return;
        }
        if (entry.intersectionRatio >= REVEAL_RATIO) {
          observer.disconnect();
          handlers.current.onEnter(el);
        }
      },
      { threshold: [0, REVEAL_RATIO] },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return ref;
}

/** Staggered reveal for the `.reveal-item` children of a group (see globals.css). */
export function useRevealGroup<T extends HTMLElement>() {
  return useInView<T>(
    (el) => {
      el.dataset.reveal = "armed";
    },
    (el) => {
      el.dataset.reveal = "shown";
    },
  );
}
