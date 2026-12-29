import React from 'react';
import fs from 'node:fs';
import path from 'node:path';
import { CinematicIntro } from '@/components/intro/CinematicIntro';
import { HeroSection } from '@/components/sections/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { ClassesSection } from '@/components/sections/ClassesSection';
import { ReelsGallerySection } from '@/components/sections/ReelsGallerySection';
import { WhyChooseSection } from '@/components/sections/WhyChooseSection';
import { InstructorsSection } from '@/components/sections/InstructorsSection';
import { EnquirySection } from '@/components/sections/EnquirySection';
import { ContactSection } from '@/components/sections/ContactSection';

/** Detects academy-owned MP4 files dropped into `public/videos/` automatically. */
function detectLocalReelVideos(): string[] {
  try {
    const dir = path.join(process.cwd(), 'public', 'videos');
    if (!fs.existsSync(dir)) return [];
    return fs
      .readdirSync(dir)
      .filter((name) => /\.(mp4|webm|mov)$/i.test(name))
      .sort()
      .map((name) => `/videos/${name}`);
  } catch {
    return [];
  }
}

export default function HomePage() {
  const localVideos = detectLocalReelVideos();

  return (
    <>
      <CinematicIntro />
      <HeroSection />
      <AboutSection />
      <ClassesSection />
      <ReelsGallerySection localVideos={localVideos} />
      <WhyChooseSection />
      <InstructorsSection />
      <EnquirySection />
      <ContactSection />
    </>
  );
}
