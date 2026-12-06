"use client";

import { useEffect, useRef, useState } from "react";
import { COUNT_UP_MS, easeOutCubic, useInView } from "@/lib/motion";

type CountUpProps = {
  value: number;
  decimals: number;
  locale: string;
  prefix?: string;
};

/**
 * A number that counts up from zero the first time it scrolls into view. The final value is
 * what renders on the server and stays put when motion is reduced or the number is already
 * on screen at load. An invisible copy of the final value holds the width, so nothing shifts.
 */
export function CountUp({ value, decimals, locale, prefix = "" }: CountUpProps) {
  const [shown, setShown] = useState(value);
  const frame = useRef(0);
  const format = (n: number) =>
    prefix + new Intl.NumberFormat(locale, { minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(n);

  const ref = useInView<HTMLSpanElement>(
    () => setShown(0),
    () => {
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / COUNT_UP_MS);
        setShown(value * easeOutCubic(progress));
        if (progress < 1) frame.current = requestAnimationFrame(tick);
      };
      frame.current = requestAnimationFrame(tick);
    },
  );

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const final = format(value);
  return (
    <span ref={ref} className="tabular-nums">
      <span className="sr-only">{final}</span>
      <span aria-hidden="true" className="inline-grid">
        <span className="invisible [grid-area:1/1]">{final}</span>
        <span className="[grid-area:1/1]">{format(shown)}</span>
      </span>
    </span>
  );
}
