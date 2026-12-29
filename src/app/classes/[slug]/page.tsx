import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { ACADEMY_CLASSES, getClassBySlug } from '@/config/classes';
import { SITE_CONFIG } from '@/config/site';
import { MagneticButton } from '@/components/ui/MagneticButton';

export function generateStaticParams() {
  return ACADEMY_CLASSES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const program = getClassBySlug(slug);
  if (!program) return { title: 'Program Not Found' };

  return {
    title: `${program.title} Classes in Kanpur`,
    description: `${program.shortDescription} Train at ${SITE_CONFIG.brandName}, ${SITE_CONFIG.locationShort}.`,
  };
}

export default async function ClassDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const program = getClassBySlug(slug);

  if (!program) {
    notFound();
  }

  const labelTitle = program.title[0] + program.title.slice(1).toLowerCase();

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050507] pt-28 pb-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-96 w-96 rounded-full blur-[150px] opacity-30"
        style={{ backgroundColor: program.accentHex }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <Link
          href="/#classes"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-white/65 transition hover:text-[#E6B85C]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back To Programs
        </Link>

        <div className="mt-10 grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span
              className={`inline-block rounded-full border px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.24em] ${program.badgeClass}`}
            >
              {program.eyebrow}
            </span>
            <h1 className="mt-5 font-display text-[clamp(3rem,6.5vw,5.25rem)] font-extrabold uppercase leading-[0.94] tracking-[-0.03em] text-white">
              {program.title}
            </h1>
            <p className="mt-3 font-serif-accent text-2xl italic text-[#E6B85C]">
              {program.tagline}
            </p>
            <p className="mt-6 text-base leading-relaxed text-[#B5B0C2]">
              {program.fullDescription}
            </p>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div className="glass-panel rounded-2xl p-5">
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white/55">
                  Focus Areas
                </h2>
                <ul className="mt-3 space-y-2 text-sm text-white/85">
                  {program.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2">
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: program.accentHex }}
                      />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="glass-panel rounded-2xl p-5">
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white/55">
                  Studio Outcomes
                </h2>
                <ul className="mt-3 space-y-2 text-sm text-white/85">
                  {program.outcomes.map((o) => (
                    <li key={o} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0"
                        style={{ color: program.accentHex }}
                      />
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <MagneticButton
                href={`/?class=${encodeURIComponent(labelTitle)}#enquiry`}
                className="bg-gradient-to-r from-[#8B5CF6] via-[#C026D3] to-[#E11D8F] px-7 py-4 text-xs font-bold text-white shadow-[0_0_32px_rgba(139,92,246,0.45)]"
              >
                Enquire For {program.title}
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
              <Link
                href="/#gallery"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-white/80 transition hover:border-white/40 hover:text-white"
              >
                View Showcase
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="micro-grid-dark relative flex aspect-[4/5] w-full flex-col items-center justify-center overflow-hidden rounded-[2rem] border border-white/12 bg-[#0D0B17] p-8 text-center shadow-[0_32px_90px_-24px_rgba(0,0,0,0.9)]">
              <div
                aria-hidden="true"
                className="pointer-events-none h-56 w-56 rounded-full opacity-40 blur-[70px]"
                style={{ backgroundColor: program.accentHex }}
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-10">
                <span
                  className="font-display text-[clamp(4.5rem,11vw,8rem)] font-extrabold leading-none opacity-90"
                  style={{ color: program.accentHex }}
                >
                  {program.slug === 'dance' ? '01' : program.slug === 'zumba' ? '02' : '03'}
                </span>
                <p className="mt-4 font-display text-2xl font-bold uppercase tracking-[0.22em] text-white">
                  {program.title}
                </p>
                <p className="mt-2 max-w-xs text-xs uppercase tracking-[0.24em] text-white/55">
                  Jhankar Dance Academy • Kanpur
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
