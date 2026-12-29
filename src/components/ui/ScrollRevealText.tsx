'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';

interface RevealWordProps {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  highlight?: boolean;
}

function RevealWord({ word, progress, range, highlight }: RevealWordProps) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return (
    <span className="relative mr-[0.26em] inline-block">
      <motion.span
        style={{ opacity }}
        className={
          highlight
            ? 'font-serif-accent font-semibold italic text-[#22E58A]'
            : 'text-[#F6F4FF]'
        }
      >
        {word}
      </motion.span>
    </span>
  );
}

interface ScrollRevealTextProps {
  text: string;
  highlightWords?: string[];
  className?: string;
}

/**
 * Word-by-word scroll-scrubbed editorial manifesto reveal.
 * Each word smoothly illuminates from 22% to 100% brightness as the user scrolls past.
 * Never invisible/black (starts readable at 22%+ opacity!).
 */
export function ScrollRevealText({
  text,
  highlightWords = [],
  className = '',
}: ScrollRevealTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 86%', 'end 44%'],
  });

  const words = text.split(' ');
  const highlightSet = new Set(highlightWords.map((w) => w.toLowerCase()));

  return (
    <p ref={ref} className={`flex flex-wrap ${className}`}>
      {words.map((word, idx) => {
        const start = idx / words.length;
        const end = Math.min(1, start + 1.15 / words.length);
        const clean = word.replace(/[^a-zA-Z]/g, '').toLowerCase();
        return (
          <RevealWord
            key={`${word}-${idx}`}
            word={word}
            progress={scrollYProgress}
            range={[start, end]}
            highlight={highlightSet.has(clean)}
          />
        );
      })}
    </p>
  );
}
