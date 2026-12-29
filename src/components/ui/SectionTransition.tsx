'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SectionTransitionProps {
  accent?: string;
}

/**
 * Cinematic scroll-triggered divider that draws smoothly outward from center
 * with a subtle luminous core pulse as the user transitions between sections.
 */
export function SectionTransition({ accent = '#E6B85C' }: SectionTransitionProps) {
  const lineRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !lineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleX: 0.25 },
        {
          scaleX: 1,
          duration: 0.95,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: lineRef.current,
            start: 'top 95%',
            once: true,
          },
        }
      );

      if (dotRef.current) {
        gsap.fromTo(
          dotRef.current,
          { scale: 0.6 },
          {
            scale: 1,
            duration: 0.6,
            delay: 0.15,
            ease: 'back.out(2)',
            scrollTrigger: {
              trigger: lineRef.current,
              start: 'top 95%',
              once: true,
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-center justify-center"
    >
      <div
        ref={lineRef}
        className="h-px w-full origin-center will-change-transform"
        style={{
          background: `linear-gradient(90deg, transparent 0%, rgba(139,92,246,0.5) 26%, ${accent} 50%, rgba(225,29,143,0.5) 74%, transparent 100%)`,
        }}
      />
      <span
        ref={dotRef}
        className="absolute h-1.5 w-1.5 rounded-full"
        style={{
          backgroundColor: accent,
          boxShadow: `0 0 14px ${accent}`,
        }}
      />
    </div>
  );
}
