'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { InstagramIcon } from '@/components/ui/BrandIcons';
import { INSTRUCTORS } from '@/config/instructors';
import { SITE_CONFIG } from '@/config/site';
import { SectionTransition } from '@/components/ui/SectionTransition';

/**
 * Magazine-Cover Founder Spotlight featuring Janhvi's REAL Instagram avatar
 * framed in dual counter-rotating glowing rings + sleek portfolio roster rows!
 */
export function InstructorsSection() {
  const founder = INSTRUCTORS[0];
  const mentors = INSTRUCTORS.slice(1);

  return (
    <section
      id="instructors"
      className="micro-grid-dark relative scroll-mt-20 overflow-x-clip bg-[#0B0914] py-28 sm:py-36"
    >
      <div
        aria-hidden="true"
        className="animate-aurora pointer-events-none absolute -right-24 top-20 h-96 w-96 rounded-full bg-violet-700/18 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#22E58A]">
              <Sparkles className="h-3.5 w-3.5" />
              Leadership &amp; Mentors
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.2rem,5vw,4.3rem)] uppercase leading-[0.95] tracking-[-0.03em] text-white">
              <span className="font-light text-white/75">THE </span>
              <span className="font-extrabold">FOUNDER</span>
              <span className="text-[#22E58A]">.</span>
            </h2>
          </div>
          <p className="max-w-xs text-xs uppercase tracking-[0.2em] text-white/50">
            Official leadership from {SITE_CONFIG.social.instagramHandle}
          </p>
        </div>

        {/* Heroic Magazine-Cover Founder Card */}
        <div className="glass-panel mt-14 grid items-center gap-10 rounded-[2.4rem] border border-white/12 bg-gradient-to-br from-[#140D2C] via-[#0E0B1A] to-[#0A1315] p-8 sm:p-12 lg:grid-cols-12">
          <div className="flex justify-center lg:col-span-5">
            <div className="relative flex h-60 w-60 items-center justify-center sm:h-72 sm:w-72">
              <div
                aria-hidden="true"
                className="animate-slow-spin absolute inset-0 rounded-full border border-dashed border-[#22E58A]/55"
              />
              <div
                aria-hidden="true"
                className="animate-slow-spin-reverse absolute inset-4 rounded-full border border-[#C4B5FD]/45"
              />
              <div className="relative h-44 w-44 overflow-hidden rounded-full ring-2 ring-[#22E58A]/70 shadow-[0_0_60px_rgba(139,92,246,0.45)] sm:h-52 sm:w-52">
                {founder.image ? (
                  <Image
                    src={founder.image}
                    alt={`${founder.name} — Founder of Jhankar Dance Academy`}
                    fill
                    sizes="208px"
                    className="object-cover"
                  />
                ) : null}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#22E58A]/35 bg-[#22E58A]/10 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#22E58A]">
              Founder &amp; Creative Lead
            </span>
            <h3 className="mt-5 font-display text-4xl font-extrabold text-white sm:text-5xl">
              {founder.name}
            </h3>
            <p className="mt-2 font-serif-accent text-xl italic text-[#E6B85C]">
              {founder.speciality}
            </p>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#B5AFC5] sm:text-base">
              {founder.bio}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {founder.instagramUrl ? (
                <a
                  href={founder.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-sheen inline-flex items-center gap-2 rounded-full bg-[#22E58A] px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#07060D] transition hover:bg-white"
                >
                  <InstagramIcon className="h-4 w-4" />
                  {founder.instagramHandle}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : null}
              <a
                href={SITE_CONFIG.social.managedByUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white/85 transition hover:border-[#C4B5FD]"
              >
                Managed by {SITE_CONFIG.social.managedByHandle}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Sleek Portfolio Roster Rows for Editable Faculty Slots (Dribbble Experience style!) */}
        <div className="mt-10 divide-y divide-white/10 rounded-[2rem] border border-white/10 bg-[#0D0B17]/80">
          {mentors.map((mentor, idx) => (
            <div
              key={mentor.id}
              className="group flex flex-col justify-between gap-4 p-7 transition-colors duration-300 hover:bg-white/[0.03] sm:flex-row sm:items-center sm:p-8"
            >
              <div className="flex items-center gap-5">
                <span
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/12 bg-white/[0.04] font-display text-2xl font-extrabold transition-transform duration-300 group-hover:scale-105"
                  style={{ color: mentor.accentColor }}
                >
                  {mentor.monogram}
                </span>
                <div>
                  <p className="font-display text-xl font-bold text-white">{mentor.name}</p>
                  <p className="mt-0.5 text-xs uppercase tracking-[0.18em] text-[#9F98B5]">
                    {mentor.role} • {mentor.speciality}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-5">
                <span className="font-display text-3xl font-extrabold text-white/15 sm:text-4xl">
                  0{idx + 2}
                </span>
                <span className="rounded-full border border-white/15 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/65">
                  Editable Slot
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <SectionTransition accent="#22E58A" />
    </section>
  );
}
