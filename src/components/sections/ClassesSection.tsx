'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Flame, X } from 'lucide-react';
import { ACADEMY_CLASSES, type AcademyClass } from '@/config/classes';
import { LivingProgramCanvas } from '@/components/ui/LivingProgramCanvas';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { SectionTransition } from '@/components/ui/SectionTransition';

/**
 * Monumental Alternating Portfolio Showcase Bands for Dance, Zumba & Gymnastics
 * Features 60fps LIVING generative Canvas2D motion art — zero AI images, nonstop energy!
 */
export function ClassesSection() {
  const [activeModal, setActiveModal] = useState<AcademyClass | null>(null);

  useEffect(() => {
    if (!activeModal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveModal(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeModal]);

  return (
    <section
      id="classes"
      className="relative scroll-mt-20 overflow-x-clip bg-[#0B0914] py-28 sm:py-36"
    >
      <div
        aria-hidden="true"
        className="animate-aurora-slow pointer-events-none absolute left-1/2 top-0 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-violet-700/18 blur-[150px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#22E58A]">
              <Flame className="h-3.5 w-3.5" />
              Selected Disciplines
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.3rem,5.2vw,4.5rem)] uppercase leading-[0.94] tracking-[-0.03em] text-white">
              <span className="font-light text-white/75">OUR </span>
              <span className="font-extrabold">PROGRAMS</span>
              <span className="text-[#22E58A]">.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#A6A0B8]">
            Living interactive rhythm visualizations paired with structured studio training in
            Kanpur.
          </p>
        </div>

        {/* 3 Alternating Editorial Showcase Rows */}
        <div className="mt-16 space-y-8">
          {ACADEMY_CLASSES.map((item, idx) => {
            const reversed = idx % 2 === 1;
            const bgTint =
              item.slug === 'dance'
                ? 'from-[#130B2E] via-[#0F0C1D] to-[#0A0814]'
                : item.slug === 'zumba'
                ? 'from-[#141A1A] via-[#0F0E19] to-[#1A0D10]'
                : 'from-[#171226] via-[#0F0D1B] to-[#19140B]';

            return (
              <motion.article
                key={item.slug}
                initial={{ y: 32 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className={`group grid items-center gap-8 overflow-hidden rounded-[2.2rem] border border-white/10 bg-gradient-to-br ${bgTint} p-6 transition-colors duration-300 hover:border-white/25 sm:p-9 lg:grid-cols-12 lg:gap-12`}
              >
                {/* Living 60fps Canvas Motion Art Panel */}
                <div
                  className={`relative h-[280px] overflow-hidden rounded-[1.6rem] border border-white/10 bg-black/35 sm:h-[340px] lg:col-span-6 ${
                    reversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="micro-grid-dark pointer-events-none absolute inset-0 opacity-70" />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-35 blur-[65px] transition-opacity duration-500 group-hover:opacity-60"
                    style={{ backgroundColor: item.accentHex }}
                  />
                  <div className="relative z-10 h-full w-full">
                    <LivingProgramCanvas variant={item.slug} />
                  </div>
                  <div className="pointer-events-none absolute inset-x-5 bottom-4 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.22em] text-white/60">
                    <span>Live Motion Visual</span>
                    <span style={{ color: item.accentHex }}>0{idx + 1} / 03</span>
                  </div>
                </div>

                {/* Editorial Content Column */}
                <div
                  className={`lg:col-span-6 ${reversed ? 'lg:order-1 lg:pr-4' : 'lg:order-2 lg:pl-4'}`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{
                        backgroundColor: item.accentHex,
                        boxShadow: `0 0 14px ${item.accentHex}`,
                      }}
                    />
                    <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C4B5FD]">
                      {item.eyebrow}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-[clamp(1.8rem,3.1vw,3.05rem)] font-extrabold uppercase leading-none tracking-[-0.025em] text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 font-serif-accent text-xl italic text-[#E6B85C] sm:text-2xl">
                    {item.tagline}
                  </p>
                  <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#B5AFC5] sm:text-base">
                    {item.fullDescription}
                  </p>

                  <ul className="mt-6 flex flex-wrap gap-2">
                    {item.highlights.map((h) => (
                      <li
                        key={h}
                        className="rounded-full border border-white/14 bg-white/[0.04] px-3.5 py-1.5 text-xs text-white/88 transition-colors group-hover:border-white/25"
                      >
                        {h}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <MagneticButton
                      onClick={() => setActiveModal(item)}
                      className="cta-sheen bg-white px-6 py-3 text-xs font-bold text-[#07060D] hover:bg-[#22E58A]"
                    >
                      Explore Details
                      <ArrowUpRight className="h-4 w-4" />
                    </MagneticButton>
                    <Link
                      href={`/classes/${item.slug}`}
                      className="text-xs font-semibold uppercase tracking-[0.18em] text-white/70 transition hover:text-[#22E58A]"
                    >
                      Open Program Page →
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {activeModal ? (
          <motion.div
            key="class-modal"
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveModal(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/84 p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ type: 'spring', stiffness: 300, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl rounded-[2rem] border border-white/15 bg-[#100E1B] p-7 shadow-2xl sm:p-9"
            >
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                aria-label="Close modal"
                className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white transition hover:rotate-90 hover:bg-white hover:text-black"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="inline-block rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C4B5FD]">
                {activeModal.eyebrow}
              </span>
              <h3 className="mt-4 font-display text-4xl font-extrabold uppercase text-white">
                {activeModal.title}
              </h3>
              <p className="mt-2 font-serif-accent text-xl italic text-[#22E58A]">
                {activeModal.tagline}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#B5AFC5]">
                {activeModal.fullDescription}
              </p>

              <ul className="mt-6 space-y-2.5">
                {activeModal.outcomes.map((outcome) => (
                  <li key={outcome} className="flex items-start gap-2.5 text-sm text-white/85">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0"
                      style={{ color: activeModal.accentHex }}
                    />
                    {outcome}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <MagneticButton
                  href={`/?class=${encodeURIComponent(activeModal.title[0] + activeModal.title.slice(1).toLowerCase())}#enquiry`}
                  onClick={() => {
                    const cls = activeModal.title[0] + activeModal.title.slice(1).toLowerCase();
                    window.dispatchEvent(new CustomEvent('jhankar:select-class', { detail: cls }));
                    setActiveModal(null);
                  }}
                  className="bg-[#22E58A] px-6 py-3.5 text-xs font-bold text-[#07060D]"
                >
                  Enquire For {activeModal.title}
                  <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>
                <Link
                  href={`/classes/${activeModal.slug}`}
                  onClick={() => setActiveModal(null)}
                  className="rounded-full border border-white/15 px-5 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-white/80 hover:border-white/40 hover:text-white"
                >
                  Full Program Page
                </Link>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <SectionTransition accent="#E11D8F" />
    </section>
  );
}
