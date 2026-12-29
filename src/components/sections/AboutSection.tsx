'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import { ScrollRevealText } from '@/components/ui/ScrollRevealText';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { SectionTransition } from '@/components/ui/SectionTransition';

/**
 * Scroll-Scrubbed Editorial Manifesto + Drifting Giant Watermark +
 * Animated Count-Up 4-Column Metric Strip
 */
export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const watermarkX = useTransform(scrollYProgress, [0, 1], ['-8%', '12%']);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="micro-grid-dark relative scroll-mt-20 overflow-x-clip bg-[#07060D] py-28 text-[#F6F4FF] sm:py-36"
    >
      {/* Giant kinetic drifting watermark */}
      <motion.div
        aria-hidden="true"
        style={{ x: watermarkX }}
        className="pointer-events-none absolute -top-6 left-0 whitespace-nowrap font-display text-[clamp(6rem,18vw,16rem)] font-extrabold uppercase leading-none text-white/[0.03] select-none will-change-transform"
      >
        EXPRESSION • RHYTHM • ART •
      </motion.div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-20 h-96 w-96 rounded-full opacity-55"
        style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.28) 0%, transparent 70%)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-12 h-80 w-80 rounded-full opacity-55"
        style={{ background: 'radial-gradient(circle, rgba(34,229,138,0.2) 0%, transparent 70%)' }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Left brand badge card */}
          <div className="lg:col-span-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#22E58A]">
              <Sparkles className="h-3 w-3" />
              Studio Manifesto
            </div>

            <div className="glass-panel mt-7 flex items-center gap-4 rounded-3xl p-5 transition-transform duration-300 hover:-translate-y-1">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full ring-2 ring-[#E6B85C]/65">
                <Image
                  src="/images/jhankar-logo.png"
                  alt="Jhankar Dance Academy official logo"
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="font-display text-sm font-bold uppercase tracking-[0.14em] text-white">
                  {SITE_CONFIG.brandName}
                </p>
                <p className="mt-1 text-xs text-[#9F98B5]">{SITE_CONFIG.locationShort}, UP</p>
              </div>
            </div>

            <a
              href={SITE_CONFIG.social.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#C4B5FD] transition hover:text-[#22E58A]"
            >
              {SITE_CONFIG.social.instagramHandle}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          {/* Right Word-by-Word Scroll-Scrubbed Manifesto */}
          <div className="lg:col-span-8">
            <ScrollRevealText
              text="At Jhankar Dance Academy, dance is more than just movement — it is confidence, creativity, discipline, and fearless self-expression for every student."
              highlightWords={['confidence,', 'creativity,', 'discipline,', 'fearless', 'self-expression']}
              className="font-display text-[clamp(1.85rem,3.9vw,3.4rem)] font-bold leading-[1.12] tracking-[-0.025em]"
            />

            <p className="mt-7 max-w-2xl text-sm leading-relaxed text-[#A6A0B8] sm:text-base">
              Located at {SITE_CONFIG.locationFull}, we unite Dance, Zumba, and Gymnastics in a
              single inspiring studio where energy meets real skill development.
            </p>
          </div>
        </div>

        {/* Hairline 4-Column Animated Count-Up Metric Strip */}
        <div className="mt-20 grid grid-cols-2 divide-x divide-y divide-white/10 overflow-hidden rounded-[2rem] border border-white/12 bg-[#0D0B18]/85 md:grid-cols-4 md:divide-y-0">
          {SITE_CONFIG.stats.map((stat) => (
            <div
              key={stat.id}
              className="bento-spotlight group p-7 transition-colors duration-300 hover:bg-white/[0.03] sm:p-9"
            >
              <p className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-white/85">
                {stat.label}
              </p>
              {stat.note ? <p className="mt-1 text-[11px] text-[#8E88A3]">{stat.note}</p> : null}
            </div>
          ))}
        </div>
      </div>

      <SectionTransition accent="#22E58A" />
    </section>
  );
}
