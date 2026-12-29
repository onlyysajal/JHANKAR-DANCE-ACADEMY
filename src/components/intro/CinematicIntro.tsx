'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

const SESSION_KEY = 'jhankar_intro_seen_v1';

interface Particle {
  left: string;
  top: string;
  size: number;
  delay: number;
  duration: number;
  color: string;
}

const INTRO_PARTICLES: Particle[] = Array.from({ length: 24 }, (_, idx) => {
  const seed = (idx + 1) * 37.9;
  const pseudo = (n: number) => {
    const x = Math.sin(n) * 43758.5453;
    return x - Math.floor(x);
  };
  const colors = ['#E6B85C', '#8B5CF6', '#E11D8F', '#F97316'];
  return {
    left: `${(pseudo(seed) * 100).toFixed(2)}%`,
    top: `${(pseudo(seed + 11.3) * 100).toFixed(2)}%`,
    size: 2 + Math.round(pseudo(seed + 23.7) * 3),
    delay: Number((pseudo(seed + 5.1) * 1.4).toFixed(2)),
    duration: Number((2.8 + pseudo(seed + 19.4) * 2.2).toFixed(2)),
    color: colors[idx % colors.length],
  };
});

export function CinematicIntro() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const alreadySeen = window.sessionStorage.getItem(SESSION_KEY) === 'true';
    const totalDuration = alreadySeen ? 850 : 2500;

    setVisible(true);
    document.body.style.overflow = 'hidden';

    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / totalDuration) * 100));
      setProgress(pct);
      if (elapsed < totalDuration) {
        rafId = requestAnimationFrame(tick);
      } else {
        setExiting(true);
        window.sessionStorage.setItem(SESSION_KEY, 'true');
        window.setTimeout(() => {
          setVisible(false);
          document.body.style.overflow = '';
        }, 700);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.style.overflow = '';
    };
  }, []);

  const handleSkip = () => {
    window.sessionStorage.setItem(SESSION_KEY, 'true');
    setExiting(true);
    window.setTimeout(() => {
      setVisible(false);
      document.body.style.overflow = '';
    }, 450);
  };

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="jhankar-cinematic-intro"
          role="dialog"
          aria-label="Jhankar Dance Academy opening experience"
          initial={{ opacity: 1, scale: 1 }}
          animate={
            exiting
              ? { opacity: 0, scale: 1.04 }
              : { opacity: 1, scale: 1 }
          }
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center overflow-hidden bg-[#040406] text-white"
        >
          {/* Ambient radial glow backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 45%, rgba(139,92,246,0.22) 0%, rgba(225,29,143,0.12) 28%, rgba(230,184,92,0.08) 46%, rgba(4,4,6,0) 70%)',
            }}
          />

          {/* Subtle ambient particles */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            {INTRO_PARTICLES.map((p, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: [0.1, 0.75, 0.1], y: [-8, 12, -8] }}
                transition={{
                  repeat: Infinity,
                  duration: p.duration,
                  delay: p.delay,
                  ease: 'easeInOut',
                }}
                style={{
                  left: p.left,
                  top: p.top,
                  width: p.size,
                  height: p.size,
                  backgroundColor: p.color,
                  boxShadow: `0 0 12px ${p.color}`,
                }}
                className="absolute rounded-full"
              />
            ))}
          </div>

          {/* Center Emblem with 3D perspective entrance & dual golden/purple halo */}
          <div className="relative flex flex-col items-center px-6 text-center">
            <div className="relative mb-8 flex items-center justify-center [perspective:1000px]">
              {/* Outer spinning glowing ring */}
              <motion.div
                aria-hidden="true"
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1, rotate: 360 }}
                transition={{
                  scale: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
                  opacity: { duration: 0.8 },
                  rotate: { repeat: Infinity, duration: 18, ease: 'linear' },
                }}
                className="absolute h-40 w-40 rounded-full sm:h-48 sm:w-48"
                style={{
                  background:
                    'conic-gradient(from 0deg, rgba(230,184,92,0.8), rgba(139,92,246,0.15), rgba(225,29,143,0.75), rgba(139,92,246,0.8), rgba(230,184,92,0.8))',
                  filter: 'blur(12px)',
                  opacity: 0.65,
                }}
              />

              {/* Crisp orbital hairline ring */}
              <motion.div
                aria-hidden="true"
                initial={{ scale: 0.65, opacity: 0, rotateX: 60 }}
                animate={{ scale: 1, opacity: 0.8, rotateX: 0, rotateZ: -360 }}
                transition={{
                  scale: { duration: 1, ease: [0.22, 1, 0.36, 1] },
                  opacity: { duration: 0.8 },
                  rotateX: { duration: 1.1, ease: [0.22, 1, 0.36, 1] },
                  rotateZ: { repeat: Infinity, duration: 24, ease: 'linear' },
                }}
                className="absolute h-36 w-36 rounded-full border border-[#E6B85C]/45 sm:h-44 sm:w-44"
              />

              {/* Official Circular Jhankar Logo */}
              <motion.div
                initial={{ scale: 0.6, opacity: 0, rotateY: -55 }}
                animate={{ scale: 1, opacity: 1, rotateY: 0 }}
                transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
                className="relative h-28 w-28 overflow-hidden rounded-full ring-2 ring-[#E6B85C]/50 shadow-[0_0_55px_rgba(139,92,246,0.55)] sm:h-36 sm:w-36"
              >
                <Image
                  src="/images/jhankar-logo.png"
                  alt="Jhankar Dance Academy Official Emblem"
                  fill
                  sizes="144px"
                  priority
                  className="object-cover"
                />
              </motion.div>
            </div>

            {/* Brand typography */}
            <motion.p
              initial={{ opacity: 0, y: 14, letterSpacing: '0.5em' }}
              animate={{ opacity: 1, y: 0, letterSpacing: '0.32em' }}
              transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-xl font-bold uppercase tracking-[0.32em] text-[#F7F5F2] sm:text-3xl"
            >
              JHANKAR
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 0.82, y: 0 }}
              transition={{ duration: 0.7, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2 text-[11px] font-medium uppercase tracking-[0.42em] text-[#E6B85C] sm:text-xs"
            >
              Dance Academy • Kanpur
            </motion.p>

            {/* Progress indicator */}
            <div className="mt-10 w-52 sm:w-64">
              <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/12">
                <div
                  className="h-full rounded-full transition-[width] duration-75 ease-out"
                  style={{
                    width: `${progress}%`,
                    background:
                      'linear-gradient(90deg, #8B5CF6 0%, #E11D8F 52%, #E6B85C 100%)',
                  }}
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-[10px] uppercase tracking-[0.26em] text-white/50">
                <span>Sound off</span>
                <span className="tabular-nums text-white/75">{progress}%</span>
              </div>
            </div>
          </div>

          {/* Skip control */}
          <button
            type="button"
            onClick={handleSkip}
            className="absolute bottom-8 right-8 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-white/70 backdrop-blur-md transition hover:border-white/35 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
          >
            Skip Intro
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
