'use client';

import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * Ultra-thin GPU-accelerated reading/scroll progress indicator pinned at top of viewport.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2px] origin-left will-change-transform"
    >
      <div
        className="h-full w-full"
        style={{
          background:
            'linear-gradient(90deg, #8B5CF6 0%, #E11D8F 45%, #F97316 76%, #E6B85C 100%)',
          boxShadow: '0 0 12px rgba(230, 184, 92, 0.55)',
        }}
      />
    </motion.div>
  );
}
