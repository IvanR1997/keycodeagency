"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { useIsReducedMotion } from "@/lib/useReducedMotion";

export function StatCounter({
  value,
  suffix = "",
  label,
  dark = false,
}: {
  value: number;
  suffix?: string;
  label: string;
  dark?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const shouldReduceMotion = useIsReducedMotion();
  const [display, setDisplay] = useState(0);
  const shown = shouldReduceMotion ? value : display;

  useEffect(() => {
    if (!isInView || shouldReduceMotion) return;
    const duration = 1400;
    const start = performance.now();

    function tick(now: number) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) requestAnimationFrame(tick);
    }

    const frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isInView, shouldReduceMotion, value]);

  return (
    <div ref={ref}>
      <div
        className={`font-display text-[clamp(2rem,4vw,3rem)] font-semibold ${
          dark ? "text-dark-foreground" : "text-foreground"
        }`}
      >
        {shown}
        <span className="text-gradient">{suffix}</span>
      </div>
      <div className={`mt-1 text-sm ${dark ? "text-dark-muted" : "text-muted"}`}>{label}</div>
    </div>
  );
}
