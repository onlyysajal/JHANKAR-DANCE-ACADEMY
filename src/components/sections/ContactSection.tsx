import React from 'react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { FacebookIcon, InstagramIcon } from '@/components/ui/BrandIcons';
import { SITE_CONFIG } from '@/config/site';
import { MagneticButton } from '@/components/ui/MagneticButton';

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-20 overflow-hidden bg-[#050507] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/3 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-violet-700/14 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Contact Details */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#E6B85C]">
                Visit The Studio
              </p>
              <h2 className="mt-4 font-display text-[clamp(2.1rem,4.5vw,3.6rem)] font-extrabold uppercase leading-[0.98] tracking-[-0.025em] text-white">
                {SITE_CONFIG.shortName}{' '}
                <span className="font-serif-accent font-semibold italic tracking-normal text-gradient-brand">
                  Kanpur.
                </span>
              </h2>

              <p className="mt-5 text-sm leading-relaxed text-[#A19DAD]">
                {SITE_CONFIG.contactNote}
              </p>

              <div className="mt-8 space-y-4">
                <div className="glass-panel flex items-start gap-4 rounded-2xl p-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E6B85C]/15 text-[#E6B85C]">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/50">
                      Academy Location
                    </p>
                    <p className="mt-1 font-display text-base font-bold text-white">
                      {SITE_CONFIG.brandName}
                    </p>
                    <p className="mt-1 text-sm text-white/75">{SITE_CONFIG.locationFull}</p>
                    <a
                      href={SITE_CONFIG.maps.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#E6B85C] transition hover:text-white"
                    >
                      Open In Google Maps
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <a
                    href={SITE_CONFIG.social.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-panel group rounded-2xl p-5 transition hover:border-[#E11D8F]/50"
                  >
                    <InstagramIcon className="h-5 w-5 text-[#E11D8F]" />
                    <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/50">
                      Instagram
                    </p>
                    <p className="mt-1 flex items-center justify-between text-sm font-semibold text-white">
                      <span className="truncate">{SITE_CONFIG.social.instagramHandle}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-white/50 transition group-hover:text-white" />
                    </p>
                  </a>

                  <a
                    href={SITE_CONFIG.social.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-panel group rounded-2xl p-5 transition hover:border-violet-400/50"
                  >
                    <FacebookIcon className="h-5 w-5 text-violet-300" />
                    <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/50">
                      Facebook
                    </p>
                    <p className="mt-1 flex items-center justify-between text-sm font-semibold text-white">
                      <span className="truncate">{SITE_CONFIG.social.facebookName}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-white/50 transition group-hover:text-white" />
                    </p>
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <MagneticButton
                href="/#enquiry"
                className="border border-[#E6B85C]/45 bg-[#E6B85C]/12 px-7 py-3.5 text-xs font-semibold text-[#E6B85C] hover:bg-[#E6B85C] hover:text-[#050507]"
              >
                Send Admission Enquiry
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </div>

          {/* Embedded Google Map (editable area URL — no fabricated coordinates) */}
          <div className="lg:col-span-7">
            <div className="relative h-[420px] w-full overflow-hidden rounded-[2rem] border border-white/12 bg-[#0B0B10] shadow-[0_32px_90px_-30px_rgba(0,0,0,0.9)] lg:h-full lg:min-h-[480px]">
              <iframe
                title="Jhankar Dance Academy — Sankh Chauraaha, Kanpur Map"
                src={SITE_CONFIG.maps.embedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0 grayscale contrast-125 invert opacity-85"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-5">
                <p className="text-[11px] uppercase tracking-[0.2em] text-white/75">
                  General area: Sankh Chauraaha, Kanpur — replace map URL in{' '}
                  <code className="text-[#E6B85C]">src/config/site.ts</code> with exact pin.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
