import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { FacebookIcon, InstagramIcon } from '@/components/ui/BrandIcons';
import { SITE_CONFIG } from '@/config/site';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="micro-grid-dark relative overflow-hidden border-t border-white/10 bg-[#05040A]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/4 top-0 h-64 w-64 rounded-full bg-violet-700/18 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/4 top-0 h-64 w-64 rounded-full bg-[#22E58A]/10 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 pb-10 pt-16 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/#home" className="inline-flex items-center gap-4">
              <div className="relative h-14 w-14 overflow-hidden rounded-full ring-2 ring-[#E6B85C]/55">
                <Image
                  src="/images/jhankar-logo.png"
                  alt="Jhankar Dance Academy Logo"
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="font-display text-lg font-bold tracking-[0.16em] text-white">
                  {SITE_CONFIG.brandName}
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.26em] text-[#22E58A]">
                  {SITE_CONFIG.tagline}
                </p>
              </div>
            </Link>
            <p className="mt-6 flex items-start gap-2.5 text-sm text-white/70">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#22E58A]" />
              {SITE_CONFIG.locationFull}
            </p>
          </div>

          <div className="sm:col-span-6 lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.26em] text-white/45">
              Navigation
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-3 text-sm text-white/75">
              {SITE_CONFIG.navItems.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="transition hover:text-[#22E58A]">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="sm:col-span-6 lg:col-span-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.26em] text-white/45">
              Social Channels
            </h3>
            <div className="mt-4 flex flex-col gap-3">
              <a
                href={SITE_CONFIG.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white/85 transition hover:border-[#22E58A]/50"
              >
                <span className="flex items-center gap-2.5">
                  <InstagramIcon className="h-4 w-4 text-[#22E58A]" />
                  {SITE_CONFIG.social.instagramHandle}
                </span>
                <ArrowUpRight className="h-4 w-4 opacity-60" />
              </a>
              <a
                href={SITE_CONFIG.social.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white/85 transition hover:border-[#C4B5FD]/50"
              >
                <span className="flex items-center gap-2.5">
                  <FacebookIcon className="h-4 w-4 text-[#C4B5FD]" />
                  {SITE_CONFIG.social.facebookName}
                </span>
                <ArrowUpRight className="h-4 w-4 opacity-60" />
              </a>
            </div>
          </div>
        </div>

        {/* Giant Edge-to-Edge Portfolio Footer Wordmark (clean solid glyphs — zero intersecting stroke lines) */}
        <div className="mt-16 overflow-hidden border-y border-white/10 py-6 text-center">
          <p className="font-display text-[clamp(2.35rem,11vw,10.5rem)] uppercase leading-[0.88] tracking-[-0.04em] select-none">
            <span className="font-light text-white/28">JHA</span>
            <span className="font-extrabold text-gradient-aurora">NKAR</span>
          </p>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-3 text-xs text-white/45 sm:flex-row">
          <p>
            © {year} {SITE_CONFIG.brandName}, Kanpur.
          </p>
          <p>
            Founder:{' '}
            <a
              href={SITE_CONFIG.social.founderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/75 hover:text-[#22E58A]"
            >
              {SITE_CONFIG.social.founderHandle}
            </a>{' '}
            • Managed by:{' '}
            <a
              href={SITE_CONFIG.social.managedByUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/75 hover:text-[#22E58A]"
            >
              {SITE_CONFIG.social.managedByHandle}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
