'use client';

import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Play } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { VelocityMarquee } from '@/components/ui/VelocityMarquee';

const LiquidStageScene = dynamic(
  () => import('@/components/three/LiquidStageScene').then((mod) => mod.LiquidStageScene),
  { ssr: false }
);

const MARQUEE_TOP = [
  { text: 'DANCE', solid: true },
  { text: 'ZUMBA', solid: false },
  { text: 'GYMNASTICS', solid: true },
  { text: 'KANPUR', solid: false },
];

const MARQUEE_BOTTOM = [
  { text: 'CHOREOGRAPHY', solid: false },
  { text: 'RHYTHM', solid: true },
  { text: 'EXPRESSION', solid: false },
  { text: 'FREESTYLE', solid: true },
];

function LiveKanpurClock() {
  const [time, setTime] = useState('--:--');

  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date());
        setTime(formatted);
      } catch {
        setTime('IST');
      }
    };
    update();
    const id = window.setInterval(update, 30000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="hidden text-right sm:block">
      <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#100B22]/55">
        Kanpur Time
      </p>
      <p className="font-display text-lg font-extrabold tabular-nums text-[#100B22]">{time}</p>
    </div>
  );
}

/**
 * Awwwards-level Living 3D Portfolio Hero
 * Lilac-to-Cosmic-Violet Aurora Sky + Architectural Micro-Grid +
 * Real-time Vertex-Morphing Iridescent 3D Liquid Sculpture +
 * Dual Velocity-Reactive Kinetic Marquees!
 */
export function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-[124svh] w-full flex-col justify-between overflow-x-clip text-[#100B22]"
      style={{
        background:
          'linear-gradient(180deg, #B49DF8 0%, #CFC0FD 30%, #F1ECFF 52%, #2B176F 76%, #0D0724 91%, #07060D 100%)',
      }}
    >
      {/* Architectural micro-grid */}
      <div
        aria-hidden="true"
        className="micro-grid-light pointer-events-none absolute inset-0 z-0 opacity-90"
      />

      {/* Animated drifting aurora blooms */}
      <div
        aria-hidden="true"
        className="animate-aurora pointer-events-none absolute -left-24 top-[6%] z-0 h-[460px] w-[460px] rounded-full bg-white/55 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="animate-aurora-slow pointer-events-none absolute -right-24 top-[18%] z-0 h-[480px] w-[480px] rounded-full bg-fuchsia-400/35 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="animate-aurora pointer-events-none absolute bottom-[26%] left-1/3 z-0 h-[360px] w-[460px] rounded-full bg-emerald-300/25 blur-[120px]"
      />

      {/* Main Hero Viewport */}
      <div className="relative flex min-h-[92svh] flex-col justify-between px-5 pb-12 pt-28 sm:px-8 lg:px-12">
        {/* Living 3D Liquid-Glass Sculpture (with CSS morph fallback for Android!) */}
        <LiquidStageScene />

        {/* Top Meta Bar */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between pt-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#100B22]/12 bg-white/65 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#100B22] shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22E58A] opacity-80" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22E58A]" />
            </span>
            Admissions Open • Kanpur
          </div>

          <span className="hidden rounded-full border border-[#100B22]/10 bg-white/50 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#100B22]/75 md:inline-block">
            {SITE_CONFIG.tagline}
          </span>
        </div>

        {/* Monumental Split-Weight Centered Headline */}
        <div className="relative z-[1] mx-auto my-auto flex w-full max-w-7xl flex-col items-center justify-center text-center">
          <motion.p
            initial={{ y: 18 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mb-3 text-[11px] font-semibold uppercase tracking-[0.4em] text-[#2A166F]"
          >
            Official Studio Portfolio
          </motion.p>

          <motion.h1
            initial={{ y: 28 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[clamp(3.35rem,13.2vw,11.2rem)] uppercase leading-[0.84] tracking-[-0.045em] text-[#100B22] select-none"
          >
            <span className="font-light tracking-[-0.055em]">JHA</span>
            <span className="font-extrabold">NKAR</span>
          </motion.h1>

          <motion.p
            initial={{ y: 24 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 font-display text-[clamp(1.1rem,2.6vw,2.2rem)] font-bold uppercase tracking-[0.16em] text-[#100B22]/90"
          >
            Dance • <span className="text-stroke-dark">Zumba</span> • Gymnastics
          </motion.p>
        </div>

        {/* Bottom Hero Bar (Dribbble bio + live clock + magnetic CTAs) */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-sm">
            <p className="text-sm font-semibold leading-relaxed text-[#100B22]/90 sm:text-base">
              Feel the rhythm. Live the dance. Unleashing energy, confidence &amp; creative
              expression.
            </p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#2A166F]/75">
              {SITE_CONFIG.locationShort}, Uttar Pradesh
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <LiveKanpurClock />

            <MagneticButton
              href="/#gallery"
              className="border border-[#100B22]/18 bg-white/80 px-5 py-3 text-[11px] font-bold text-[#100B22] shadow-sm hover:bg-white"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              Watch Reels
            </MagneticButton>

            <MagneticButton
              href="/#enquiry"
              className="cta-sheen bg-[#100B22] px-6 py-3 text-[11px] font-bold text-white shadow-[0_18px_40px_-10px_rgba(16,12,34,0.65)] hover:bg-[#2A166F]"
            >
              Join Academy
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#22E58A] text-[#07060D]">
                <ArrowUpRight className="h-3 w-3" />
              </span>
            </MagneticButton>

            <a
              href="#about"
              aria-label="Scroll to next section"
              className="hidden h-11 w-11 items-center justify-center rounded-full border border-[#100B22]/20 bg-white/65 text-[#100B22] transition hover:translate-y-1 sm:flex"
            >
              <ArrowDown className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Cosmic Violet Transition Band + Dual Opposite Velocity Marquees */}
      <div className="relative z-10 overflow-hidden px-5 pb-14 pt-20 text-center text-[#F6F4FF] sm:px-8">
        <div
          aria-hidden="true"
          className="animate-aurora pointer-events-none absolute left-1/2 top-1/2 h-64 w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/40 blur-[120px]"
        />
        <h2 className="relative z-10 font-display text-[clamp(2.25rem,5.6vw,4.8rem)] font-bold leading-[0.98] tracking-[-0.03em] text-[#F6F4FF]">
          Movement made{' '}
          <span className="font-serif-accent font-semibold italic text-gradient-aurora">
            alive
          </span>
          <span className="text-[#22E58A]">.</span>
        </h2>
        <p className="relative z-10 mx-auto mt-3 max-w-md text-xs uppercase tracking-[0.28em] text-[#C4B5FD]/85">
          Scroll to experience the energy
        </p>

        <div className="mt-16 space-y-4 border-y border-white/10 py-5">
          <VelocityMarquee
            items={MARQUEE_TOP}
            direction={1}
            speed={0.8}
            className="font-display text-3xl uppercase tracking-[0.12em] sm:text-5xl"
          />
          <VelocityMarquee
            items={MARQUEE_BOTTOM}
            direction={-1}
            speed={0.65}
            className="font-display text-3xl uppercase tracking-[0.12em] sm:text-5xl"
          />
        </div>
      </div>
    </section>
  );
}
