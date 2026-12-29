'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

interface AnimatedCounterProps {
  value: string;
  suffix?: string;
}

/**
 * Smoothly counts numeric values upward when scrolled into view.
 * Non-numeric values (like "KNP") render cleanly without jitter.
 */
export function AnimatedCounter({ value, suffix = '' }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const numericTarget = /^\d+$/.test(value.trim()) ? parseInt(value.trim(), 10) : null;
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView || numericTarget === null) return;
    const duration = 1200;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = Math.round(eased * numericTarget);
      const padded =
        value.startsWith('0') && current < 10 ? `0${current}` : String(current);
      setDisplay(padded);
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, numericTarget, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix ? <span className="text-[#22E58A]">{suffix}</span> : null}
    </span>
  );
}
