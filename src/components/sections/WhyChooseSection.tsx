'use client';

import React from 'react';
import { Award, Flame, HeartHandshake, ShieldCheck, Sparkles, Zap } from 'lucide-react';
import { SectionTransition } from '@/components/ui/SectionTransition';

const PILLARS = [
  {
    icon: HeartHandshake,
    title: 'Passionate Environment',
    description:
      'A supportive studio where every learner feels welcomed, challenged, and celebrated.',
    accent: '#E11D8F',
    widget: 'pulse',
  },
  {
    icon: Flame,
    title: 'Dance, Zumba & Gymnastics',
    description:
      'Three high-energy disciplines united under one roof for artistry, fitness, and balance.',
    accent: '#F97316',
    widget: 'eq',
  },
  {
    icon: ShieldCheck,
    title: 'Confidence Building',
    description:
      'Turn hesitation into stage presence through consistent mentorship and expressive practice.',
    accent: '#22E58A',
    widget: 'orbit',
  },
  {
    icon: Sparkles,
    title: 'Creative Expression',
    description:
      'Discover your own musicality, freestyle groove, and personal movement signature.',
    accent: '#8B5CF6',
    widget: 'pulse',
  },
  {
    icon: Award,
    title: 'Skill Development',
    description:
      'Progressive training focused on coordination, flexibility, posture, and control.',
    accent: '#E6B85C',
    widget: 'orbit',
  },
  {
    icon: Zap,
    title: 'Electric Training Energy',
    description:
      'Music-driven batches designed to leave every student inspired and energized.',
    accent: '#C4B5FD',
    widget: 'eq',
  },
];

export function WhyChooseSection() {
  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section className="micro-grid-dark relative overflow-x-clip bg-[#07060D] py-28 sm:py-32">
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#22E58A]">
            Why Choose Jhankar
          </p>
          <h2 className="mt-4 font-display text-[clamp(2.1rem,4.8vw,4rem)] uppercase leading-[0.98] tracking-[-0.03em] text-white">
            <span className="font-light text-white/75">Built for </span>
            <span className="font-extrabold">movement</span>
            <span className="text-[#22E58A]">.</span>
          </h2>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                onPointerMove={handleMove}
                className="bento-spotlight glass-panel group flex flex-col justify-between rounded-[1.85rem] p-7 transition-transform duration-300 hover:-translate-y-1.5 hover:border-white/25"
              >
                <div className="flex items-center justify-between">
                  <span
                    className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.04] transition-transform duration-300 group-hover:scale-110"
                    style={{ color: pillar.accent }}
                  >
                    <Icon className="h-5 w-5" />
                  </span>

                  {/* Tiny living motion accent inside every card */}
                  {pillar.widget === 'eq' ? (
                    <div aria-hidden="true" className="flex h-5 items-end gap-1">
                      {[0, 0.25, 0.5, 0.15].map((delay, i) => (
                        <span
                          key={i}
                          className="animate-eq h-full w-1 rounded-full"
                          style={{ backgroundColor: pillar.accent, animationDelay: `${delay}s` }}
                        />
                      ))}
                    </div>
                  ) : pillar.widget === 'orbit' ? (
                    <span
                      aria-hidden="true"
                      className="animate-slow-spin h-6 w-6 rounded-full border border-dashed"
                      style={{ borderColor: pillar.accent }}
                    />
                  ) : (
                    <span className="font-display text-xs font-bold tracking-[0.22em] text-white/30">
                      0{idx + 1}
                    </span>
                  )}
                </div>

                <div className="mt-7">
                  <h3 className="font-display text-xl font-bold text-white">{pillar.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A6A0B8]">
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <SectionTransition accent="#E6B85C" />
    </section>
  );
}
