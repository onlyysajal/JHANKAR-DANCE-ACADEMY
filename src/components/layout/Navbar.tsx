'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { InstagramIcon } from '@/components/ui/BrandIcons';
import { SITE_CONFIG } from '@/config/site';
import { cn } from '@/lib/cn';

/**
 * Dribbble-inspired detached 3-pill floating navigation bar.
 * Switches smoothly from light frosted lilac over the hero sky to dark frosted glass on obsidian sections.
 */
export function Navbar() {
  const [onDarkSection, setOnDarkSection] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('#home');

  useEffect(() => {
    const onScroll = () => {
      const hero = document.getElementById('home');
      const heroThreshold = hero ? hero.offsetHeight * 0.58 : 380;
      setOnDarkSection(window.scrollY > heroThreshold);

      const sectionIds = ['home', 'about', 'classes', 'gallery', 'instructors', 'contact'];
      let current = '#home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 240) {
          current = `#${id}`;
        }
      }
      setActiveHash(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const pillClass = onDarkSection
    ? 'frosted-pill-dark text-white [&>*]:text-white'
    : 'frosted-pill-light text-[#100C20]';

  return (
    <>
      <motion.header
        initial={{ y: -16, opacity: 1 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-7 sm:pt-5"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
          {/* Left Floating Capsule: Official Circular Jhankar Logo + Name */}
          <Link
            href="/#home"
            className={cn(
              'pointer-events-auto group flex items-center gap-2.5 rounded-full py-1.5 pl-1.5 pr-4 transition-all duration-300',
              pillClass
            )}
            aria-label="Jhankar Dance Academy Home"
          >
            <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full ring-1 ring-[#E6B85C]/60 transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/images/jhankar-logo.png"
                alt="Jhankar Dance Academy Logo"
                fill
                sizes="36px"
                priority
                className="object-cover"
              />
            </div>
            <span
              className={cn(
                'font-display text-xs font-bold uppercase tracking-[0.16em] transition-colors sm:text-[13px]',
                onDarkSection ? 'text-white' : 'text-[#100C20]'
              )}
            >
              Jhankar
            </span>
          </Link>

          {/* Center Floating Capsule: Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className={cn(
              'pointer-events-auto hidden items-center gap-1 rounded-full p-1.5 transition-all duration-300 lg:flex',
              pillClass
            )}
          >
            {SITE_CONFIG.navItems.map((item) => {
              const hash = item.href.replace('/', '');
              const isActive = activeHash === hash;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={cn(
                    'relative rounded-full px-4 py-1.5 text-xs font-medium tracking-[0.06em] transition-colors',
                    isActive
                      ? onDarkSection
                        ? 'text-white'
                        : 'text-[#100C20]'
                      : onDarkSection
                      ? 'text-white/65 hover:text-white'
                      : 'text-[#100C20]/65 hover:text-[#100C20]'
                  )}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="nav-capsule-active"
                      transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                      className={cn(
                        'absolute inset-0 -z-10 rounded-full',
                        onDarkSection
                          ? 'bg-white/14 shadow-sm'
                          : 'bg-[#100C20]/10 shadow-sm'
                      )}
                    />
                  ) : null}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Floating Capsule: CTA with neon mint circular arrow badge */}
          <div className="pointer-events-auto flex items-center gap-2">
            <a
              href={SITE_CONFIG.social.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram @jhankar_danceacademy"
              className={cn(
                'hidden h-11 w-11 items-center justify-center rounded-full transition duration-300 hover:scale-105 sm:flex',
                pillClass
              )}
            >
              <InstagramIcon
                className={cn('h-4 w-4 transition-colors', onDarkSection ? 'text-white' : 'text-[#100C20]')}
              />
            </a>

            <Link
              href="/#enquiry"
              className={cn(
                'cta-sheen hidden items-center gap-2.5 rounded-full py-1.5 pl-4 pr-1.5 text-xs font-semibold tracking-[0.04em] transition-all duration-300 hover:scale-[1.02] sm:flex',
                pillClass
              )}
            >
              Join Academy
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#100C20] text-[#22E58A] shadow-[0_0_18px_rgba(34,229,138,0.35)]">
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </Link>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className={cn(
                'flex h-11 w-11 items-center justify-center rounded-full lg:hidden',
                pillClass
              )}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            key="mobile-nav"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#08080C] px-7 pb-10 pt-28 text-white lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-5">
              {SITE_CONFIG.navItems.map((item, idx) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-baseline justify-between border-b border-white/10 pb-4 font-display text-3xl font-bold uppercase tracking-wider text-white transition hover:text-[#22E58A]"
                >
                  <span>{item.label}</span>
                  <span className="text-xs font-medium tracking-[0.22em] text-white/40">
                    0{idx + 1}
                  </span>
                </Link>
              ))}
            </nav>

            <div className="flex flex-col gap-4">
              <Link
                href="/#enquiry"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#22E58A] px-6 py-4 text-xs font-bold uppercase tracking-[0.2em] text-[#08080C]"
              >
                Join The Academy
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href={SITE_CONFIG.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-center text-xs tracking-[0.2em] text-white/55"
              >
                {SITE_CONFIG.locationShort} • {SITE_CONFIG.social.instagramHandle}
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
