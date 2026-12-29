'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight, ChevronLeft, ChevronRight, Info, Play } from 'lucide-react';
import { InstagramIcon } from '@/components/ui/BrandIcons';
import { REELS_ITEMS, parseInstagramReel, type ReelCategory } from '@/config/reels';
import { SITE_CONFIG } from '@/config/site';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { SectionTransition } from '@/components/ui/SectionTransition';
import { cn } from '@/lib/cn';

const CATEGORIES: ReelCategory[] = ['All', 'Dance', 'Zumba', 'Gymnastics'];

interface ReelsGallerySectionProps {
  /** Auto-detected MP4/WebM files in `public/videos/` (sorted). */
  localVideos?: string[];
}

/**
 * Clean Autoplay Horizontal Reels Gallery (Zero white Instagram header bar!)
 * -------------------------------------------------------------------------
 * - Automatically plays any academy-owned MP4 placed in `public/videos/`
 *   (`reel-1.mp4` ... `reel-6.mp4`) muted, looped, inline, zero chrome, zero zoom.
 * - Clicking anywhere on a Reel opens that exact post directly on Instagram.
 * - Desktop (>= 1024px) stays scroll-pinned so Reels scroll sideways FIRST,
 *   then the page continues downward smoothly.
 * - Zero ugly white Instagram "View profile" header bar or scrollbar!
 */
export function ReelsGallerySection({ localVideos = [] }: ReelsGallerySectionProps) {
  const outerRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const [selectedCategory, setSelectedCategory] = useState<ReelCategory>('All');
  const [showTip, setShowTip] = useState(false);
  const [desktopTrackHeight, setDesktopTrackHeight] = useState<number | null>(null);

  const filtered = useMemo(
    () =>
      selectedCategory === 'All'
        ? REELS_ITEMS
        : REELS_ITEMS.filter((item) => item.category === selectedCategory),
    [selectedCategory]
  );

  const hasAnyMp4 = localVideos.length > 0 || REELS_ITEMS.some((r) => Boolean(r.videoUrl));

  useEffect(() => {
    let rafId = 0;

    const recalcAndSync = () => {
      const outer = outerRef.current;
      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!outer || !viewport || !track) return;

      const isDesktop = window.innerWidth >= 1024;
      if (!isDesktop || filtered.length <= 1) {
        track.style.transform = 'none';
        if (progressBarRef.current) progressBarRef.current.style.width = '18%';
        setDesktopTrackHeight(null);
        return;
      }

      const maxTranslate = Math.max(0, track.scrollWidth - viewport.clientWidth);
      const neededHeight = window.innerHeight + maxTranslate;
      setDesktopTrackHeight((prev) => (prev === neededHeight ? prev : neededHeight));

      const rect = outer.getBoundingClientRect();
      const scrollable = Math.max(1, neededHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -rect.top / scrollable));

      track.style.transform = `translate3d(${(-progress * maxTranslate).toFixed(1)}px, 0, 0)`;
      if (progressBarRef.current) {
        progressBarRef.current.style.width = `${Math.max(14, progress * 100).toFixed(1)}%`;
      }
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        recalcAndSync();
      });
    };

    recalcAndSync();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', recalcAndSync, { passive: true });
    const timeout = window.setTimeout(recalcAndSync, 250);

    return () => {
      window.clearTimeout(timeout);
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', recalcAndSync);
    };
  }, [filtered.length]);

  const scrollMobileBy = (dir: -1 | 1) => {
    trackRef.current?.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };

  return (
    <section
      id="gallery"
      ref={outerRef}
      style={desktopTrackHeight ? { minHeight: `${desktopTrackHeight}px` } : undefined}
      className="micro-grid-dark relative scroll-mt-16 bg-[#07060D] lg:min-h-[1700px]"
    >
      <div className="relative flex min-h-[100svh] flex-col justify-center py-16 lg:sticky lg:top-0 lg:h-[100svh] lg:overflow-hidden lg:py-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-16 h-80 w-80 rounded-full bg-violet-700/18 blur-[130px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 bottom-12 h-72 w-72 rounded-full bg-[#22E58A]/10 blur-[120px]"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
          {/* Heading + Filter Row */}
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#22E58A]">
                <InstagramIcon className="h-3.5 w-3.5" />
                {SITE_CONFIG.social.instagramHandle}
              </div>
              <h2 className="mt-2 font-display text-[clamp(1.9rem,4.2vw,3.4rem)] uppercase leading-[0.98] tracking-[-0.03em] text-white">
                <span className="font-light text-white/75">FEEL THE </span>
                <span className="font-extrabold">ENERGY</span>
                <span className="text-[#22E58A]">.</span>{' '}
                <span className="font-serif-accent font-semibold italic text-[#C4B5FD]">
                  Watch the movement.
                </span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={cn(
                      'rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] transition',
                      active
                        ? 'bg-[#22E58A] text-[#07060D]'
                        : 'border border-white/15 bg-white/[0.04] text-white/75 hover:border-white/35 hover:text-white'
                    )}
                  >
                    {cat}
                  </button>
                );
              })}

              <div className="flex items-center gap-1.5 lg:hidden">
                <button
                  type="button"
                  onClick={() => scrollMobileBy(-1)}
                  aria-label="Previous Reel"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollMobileBy(1)}
                  aria-label="Next Reel"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {!hasAnyMp4 ? (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-2.5">
              <div className="flex items-center gap-2 text-xs text-[#C4B5FD]/90">
                <Info className="h-3.5 w-3.5 shrink-0 text-[#22E58A]" />
                <span>
                  Click any Reel to open it on Instagram. To autoplay pure borderless videos right
                  here (zero header, zero zoom), add your MP4 files to{' '}
                  <code className="text-[#22E58A]">public/videos/</code>.
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShowTip((p) => !p)}
                className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#22E58A] hover:underline"
              >
                {showTip ? 'Hide Setup' : 'How?'}
              </button>
            </div>
          ) : null}

          {showTip ? (
            <div className="mt-2 rounded-2xl border border-[#22E58A]/25 bg-[#0E1318] p-3.5 text-xs leading-relaxed text-white/80">
              Instagram blocks third-party sites from autoplaying its cross-origin Reel streams.
              Place your academy&apos;s own original MP4 videos inside{' '}
              <code className="text-[#22E58A]">public/videos/</code> named{' '}
              <code className="text-[#C4B5FD]">reel-1.mp4</code> through{' '}
              <code className="text-[#C4B5FD]">reel-6.mp4</code> — they will automatically
              autoplay silently in a loop here with zero header bars, and clicking opens Instagram!
            </div>
          ) : null}

          {/* Horizontal Scroll-Pinned Track — pure edge-to-edge 9:16 cards, NO white Instagram header */}
          <div ref={viewportRef} className="relative mt-6 overflow-hidden">
            <div
              ref={trackRef}
              className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-3 lg:w-max lg:snap-none lg:overflow-visible will-change-transform"
            >
              {filtered.length === 0 ? (
                <div className="glass-panel flex min-h-[340px] w-[90vw] max-w-2xl flex-col items-center justify-center rounded-3xl p-8 text-center">
                  <InstagramIcon className="h-7 w-7 text-[#C4B5FD]" />
                  <h3 className="mt-4 font-display text-xl font-bold text-white">
                    No {selectedCategory} Reels Added Yet
                  </h3>
                  <button
                    type="button"
                    onClick={() => setSelectedCategory('All')}
                    className="mt-5 rounded-full bg-[#22E58A] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#07060D]"
                  >
                    Show All Reels
                  </button>
                </div>
              ) : (
                filtered.map((reel, idx) => {
                  const parsed = parseInstagramReel(reel.instagramReelUrl);
                  const externalUrl = parsed?.canonicalUrl || SITE_CONFIG.social.instagramUrl;
                  const mp4Src = reel.videoUrl || localVideos[idx] || '';

                  return (
                    <a
                      key={reel.id}
                      href={externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${reel.title} on Instagram`}
                      className="group relative aspect-[9/16] w-[76vw] max-w-[295px] shrink-0 snap-center overflow-hidden rounded-[1.75rem] border border-white/12 bg-[#0E0B1A] shadow-[0_22px_60px_-22px_rgba(0,0,0,0.9)] transition-colors duration-300 hover:border-[#22E58A]/60 sm:w-[290px]"
                    >
                      {mp4Src ? (
                        /* Pure autoplaying muted loop — zero zoom, zero white header, zero "Watch on Instagram", click opens IG! */
                        <video
                          src={mp4Src}
                          autoPlay
                          loop
                          muted
                          playsInline
                          preload="metadata"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        /* Clean dark studio card until original MP4 is placed in public/videos/ (no white IG header chrome!) */
                        <div
                          className="relative flex h-full w-full flex-col items-center justify-center p-6 text-center"
                          style={{
                            background: `radial-gradient(circle at 50% 35%, ${(reel.accentHex || '#8B5CF6')}38 0%, rgba(16,12,28,0.94) 55%, #07060D 100%)`,
                          }}
                        >
                          <div
                            aria-hidden="true"
                            className="animate-slow-spin pointer-events-none absolute h-52 w-52 rounded-full border border-dashed opacity-25"
                            style={{ borderColor: reel.accentHex || '#22E58A' }}
                          />
                          <div className="relative h-20 w-20 overflow-hidden rounded-full ring-2 ring-[#22E58A]/55 shadow-[0_0_38px_rgba(139,92,246,0.45)]">
                            <Image
                              src="/images/jhankar-logo.png"
                              alt=""
                              fill
                              sizes="80px"
                              className="object-cover"
                            />
                          </div>
                          <span className="mt-6 flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-transform duration-300 group-hover:scale-110 group-hover:border-[#22E58A] group-hover:bg-[#22E58A] group-hover:text-[#07060D]">
                            <Play className="ml-0.5 h-5 w-5 fill-current" />
                          </span>
                          <p className="mt-5 font-display text-xl font-bold text-white">
                            {reel.title}
                          </p>
                          <p className="mt-1.5 line-clamp-2 text-xs text-white/65">
                            {reel.caption}
                          </p>
                          <span className="mt-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#22E58A]">
                            0{idx + 1} • {reel.category}
                          </span>
                        </div>
                      )}
                    </a>
                  );
                })
              )}
            </div>
          </div>

          {/* Bottom Progress Bar & CTA */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex min-w-[180px] flex-1 items-center gap-3">
              <div className="h-[2px] flex-1 overflow-hidden rounded-full bg-white/12">
                <div
                  ref={progressBarRef}
                  className="h-full rounded-full transition-[width] duration-75"
                  style={{
                    width: '18%',
                    background: 'linear-gradient(90deg, #8B5CF6, #22E58A)',
                  }}
                />
              </div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/50">
                {filtered.length} Reels
              </span>
            </div>

            <MagneticButton
              href={SITE_CONFIG.social.instagramUrl}
              external
              className="cta-sheen bg-[#22E58A] px-6 py-2.5 text-[11px] font-bold text-[#07060D] hover:bg-white"
            >
              <InstagramIcon className="h-3.5 w-3.5" />
              Follow Our Journey
              <ArrowUpRight className="h-3.5 w-3.5" />
            </MagneticButton>
          </div>
        </div>

        <SectionTransition accent="#8B5CF6" />
      </div>
    </section>
  );
}
