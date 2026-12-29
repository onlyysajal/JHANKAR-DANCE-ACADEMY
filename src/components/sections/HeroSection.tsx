'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Play } from 'lucide-react';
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
        setTime(
          new Intl.DateTimeFormat('en-IN', {
            timeZone: 'Asia/Kolkata',
            hour: '2-digit',
            minute: '2-digit',
            hour12: false,
          }).format(new Date())
        );
      } catch {
        setTime('IST');
      }
    };
    update();
    const id = window.setInterval(update, 30000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="tabular-nums text-white/80">
      Kanpur • {time} IST
    </span>
  );
}

/**
 * Clean, High-Fashion Asymmetric Obsidian Hero (60-120fps smooth!)
 * - Left: Razor-legible monumental typography, magnetic CTAs, quick program jump tabs.
 * - Right: Official Circular Jhankar Emblem floating inside smooth 3D orbital rings.
 * - Zero text overlap, zero laggy CPU vertex morphing, zero jarring color clash!
 */
export function HeroSection() {
  return (
    <section
      id="home"
      className="micro-grid-dark relative flex min-h-[100svh] w-full flex-col justify-between overflow-x-clip bg-[#07060D] pt-28 text-[#F6F4FF]"
      style={{
        backgroundImage:
          'radial-gradient(ellipse 60% 55% at 74% 42%, rgba(139,92,246,0.22), transparent 68%), radial-gradient(ellipse 46% 42% at 22% 28%, rgba(230,184,92,0.12), transparent 65%), radial-gradient(ellipse 45% 40% at 80% 80%, rgba(34,229,138,0.09), transparent 65%), linear-gradient(to right, rgba(196,181,253,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(196,181,253,0.05) 1px, transparent 1px)',
        backgroundSize: 'auto, auto, auto, 36px 36px, 36px 36px',
      }}
    >
      <div className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 items-center gap-12 px-5 pb-12 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-10">
        {/* Left Editorial Column (100% legible, generous breathing room) */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ y: 14 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.04] px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.26em] text-white/85"
          >
            <span className="h-2 w-2 rounded-full bg-[#22E58A] shadow-[0_0_10px_#22E58A]" />
            {SITE_CONFIG.locationShort} • Admissions Open
          </motion.div>

          <motion.h1
            initial={{ y: 22 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[clamp(2.9rem,6.8vw,5.8rem)] font-extrabold uppercase leading-[0.94] tracking-[-0.035em] text-[#F6F4FF]"
          >
            <span className="block font-light text-white/80">Feel The</span>
            <span className="block text-gradient-aurora">Rhythm.</span>
            <span className="mt-1 block font-serif-accent text-[1.08em] font-semibold italic normal-case tracking-normal text-white">
              Live the Dance.
            </span>
          </motion.h1>

          <motion.p
            initial={{ y: 18 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#A8A1BE] sm:text-lg"
          >
            Jhankar Dance Academy brings together Dance, Zumba, and Gymnastics in Kanpur — built
            for confidence, energy, and bold self-expression.
          </motion.p>

          {/* Clean Magnetic CTAs */}
          <motion.div
            initial={{ y: 18 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              href="/#enquiry"
              className="cta-sheen bg-[#22E58A] px-7 py-3.5 text-xs font-bold text-[#07060D] shadow-[0_14px_38px_-12px_rgba(34,229,138,0.5)] hover:bg-white"
            >
              Join The Academy
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>

            <MagneticButton
              href="/#gallery"
              className="border border-white/15 bg-white/[0.04] px-6 py-3.5 text-xs font-bold text-white hover:border-[#C4B5FD] hover:bg-white/[0.08]"
            >
              <Play className="h-3.5 w-3.5 fill-current text-[#E6B85C]" />
              Watch Reels
            </MagneticButton>
          </motion.div>

          {/* Sleek Quick Jump Tabs */}
          <div className="mt-12 flex flex-wrap items-center gap-6 border-t border-white/10 pt-6 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/55">
            <a href="#classes" className="inline-flex items-center gap-1.5 transition hover:text-[#E6B85C]">
              01 Dance <ArrowDownRight className="h-3.5 w-3.5" />
            </a>
            <a href="#classes" className="inline-flex items-center gap-1.5 transition hover:text-[#22E58A]">
              02 Zumba <ArrowDownRight className="h-3.5 w-3.5" />
            </a>
            <a href="#classes" className="inline-flex items-center gap-1.5 transition hover:text-[#C4B5FD]">
              03 Gymnastics <ArrowDownRight className="h-3.5 w-3.5" />
            </a>
            <span className="ml-auto hidden sm:inline">
              <LiveKanpurClock />
            </span>
          </div>
        </div>

        {/* Right Dedicated 3D Orbital Stage framing the Official Circular Jhankar Emblem */}
        <div className="relative flex aspect-square w-full max-w-[460px] items-center justify-center justify-self-center lg:col-span-5 lg:max-w-none">
          <LiquidStageScene />

          {/* Official Jhankar Emblem suspended at center of 3D rings */}
          <motion.div
            initial={{ scale: 0.92 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-36 w-36 items-center justify-center rounded-full p-2 ring-1 ring-[#E6B85C]/45 shadow-[0_0_70px_rgba(139,92,246,0.38)] sm:h-44 sm:w-44"
          >
            <div className="relative h-full w-full overflow-hidden rounded-full ring-2 ring-[#E6B85C]/70">
              <Image
                src="/images/jhankar-logo.png"
                alt="Jhankar Dance Academy Official Emblem"
                fill
                priority
                sizes="176px"
                className="object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Smooth Velocity-Reactive Marquee Ribbon */}
      <div className="relative z-10 space-y-3 border-y border-white/10 bg-[#0A0814]/80 py-5">
        <VelocityMarquee
          items={MARQUEE_TOP}
          direction={1}
          speed={0.65}
          className="font-display text-2xl uppercase tracking-[0.14em] sm:text-4xl"
        />
        <VelocityMarquee
          items={MARQUEE_BOTTOM}
          direction={-1}
          speed={0.5}
          className="font-display text-2xl uppercase tracking-[0.14em] sm:text-4xl"
        />
      </div>
    </section>
  );
}
