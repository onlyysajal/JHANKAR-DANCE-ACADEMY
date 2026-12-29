'use client';

import React, { useEffect, useRef } from 'react';

interface MarqueeWord {
  text: string;
  solid?: boolean;
}

interface VelocityMarqueeProps {
  items: MarqueeWord[];
  direction?: 1 | -1;
  speed?: number;
  className?: string;
}

/**
 * Studio Freight / Locomotive-inspired velocity-reactive marquee.
 * Continuously glides at 60fps via GPU translate3d and dynamically accelerates
 * & subtly skews based on the user's real-time vertical scroll velocity!
 */
export function VelocityMarquee({
  items,
  direction = 1,
  speed = 0.75,
  className = '',
}: VelocityMarqueeProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let offset = 0;
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;
    let rafId = 0;

    const onScroll = () => {
      const current = window.scrollY;
      scrollVelocity = Math.max(-45, Math.min(45, current - lastScrollY));
      lastScrollY = current;
    };

    const tick = () => {
      scrollVelocity *= 0.92;
      const move = (speed + Math.abs(scrollVelocity) * 0.22) * direction;
      offset += move;

      const halfWidth = track.scrollWidth / 2;
      if (halfWidth > 0) {
        if (offset >= halfWidth) offset -= halfWidth;
        if (offset < 0) offset += halfWidth;
      }

      const skew = Math.max(-6, Math.min(6, scrollVelocity * 0.14 * direction));
      track.style.transform = `translate3d(${-offset.toFixed(2)}px, 0, 0) skewX(${skew.toFixed(2)}deg)`;
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafId);
    };
  }, [direction, speed]);

  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <div
        ref={trackRef}
        className="flex w-max items-center gap-10 will-change-transform sm:gap-14"
      >
        {repeated.map((item, idx) => (
          <span key={idx} className="inline-flex items-center gap-10 sm:gap-14">
            <span
              className={
                item.solid
                  ? 'font-extrabold text-[#F6F4FF]'
                  : 'text-stroke-light font-semibold'
              }
            >
              {item.text}
            </span>
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#22E58A] shadow-[0_0_12px_#22E58A]" />
          </span>
        ))}
      </div>
    </div>
  );
}
