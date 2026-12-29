export interface AcademyClass {
  slug: 'dance' | 'zumba' | 'gymnastics';
  title: string;
  eyebrow: string;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  outcomes: string[];
  image: string;
  accentHex: string;
  secondaryHex: string;
  gradientClass: string;
  borderHoverClass: string;
  badgeClass: string;
  glowShadow: string;
}

export const ACADEMY_CLASSES: AcademyClass[] = [
  {
    slug: 'dance',
    title: 'DANCE',
    eyebrow: '01 / Movement & Artistry',
    tagline: 'Choreography, rhythm & pure stage presence.',
    shortDescription:
      'Build musicality, fluid control, and stage confidence through energetic choreography and expressive freestyle training.',
    fullDescription:
      'Our flagship Dance program nurtures rhythm, storytelling, and sharp execution. From foundational grooves to performance-ready choreography, every session balances technical discipline with fearless personal expression.',
    highlights: [
      'Energetic choreography',
      'Freestyle',
      'Dance performance',
      'Expressive movement',
    ],
    outcomes: [
      'Musicality, timing & dynamic isolations',
      'Stage presence & performance readiness',
      'Freestyle confidence & creative phrasing',
      'Stamina, posture & full-body coordination',
    ],
    image: '/images/class-dance.jpg',
    accentHex: '#8B5CF6',
    secondaryHex: '#E11D8F',
    gradientClass: 'from-violet-950/90 via-black/40 to-transparent',
    borderHoverClass: 'hover:border-violet-400/50',
    badgeClass: 'bg-violet-500/20 text-violet-200 border-violet-400/30',
    glowShadow: '0 24px 80px -20px rgba(139, 92, 246, 0.45)',
  },
  {
    slug: 'zumba',
    title: 'ZUMBA',
    eyebrow: '02 / Rhythm & Conditioning',
    tagline: 'High-energy music-driven fitness that feels like a celebration.',
    shortDescription:
      'Turn every workout into an electric dance party with uplifting rhythms, group synergy, and energizing cardio movement.',
    fullDescription:
      'Designed to make fitness exhilarating rather than repetitive, our Zumba sessions blend high-energy tracks with easy-to-follow dance routines. Move together, release stress, and leave every class feeling stronger and lighter.',
    highlights: [
      'Group fitness',
      'Energetic movement',
      'Music-driven exercise',
    ],
    outcomes: [
      'Full-body cardiovascular conditioning',
      'Endurance, coordination & agility',
      'Uplifting community-driven energy',
      'Stress relief through joyful movement',
    ],
    image: '/images/class-zumba.jpg',
    accentHex: '#F97316',
    secondaryHex: '#E11D8F',
    gradientClass: 'from-orange-950/90 via-black/40 to-transparent',
    borderHoverClass: 'hover:border-orange-400/50',
    badgeClass: 'bg-orange-500/20 text-orange-200 border-orange-400/30',
    glowShadow: '0 24px 80px -20px rgba(249, 115, 22, 0.45)',
  },
  {
    slug: 'gymnastics',
    title: 'GYMNASTICS',
    eyebrow: '03 / Precision & Strength',
    tagline: 'Flexibility, athletic control & graceful acrobatic skill.',
    shortDescription:
      'Develop mobility, core strength, balance, and body awareness through structured progressive athletic conditioning.',
    fullDescription:
      'Our Gymnastics training focuses on safe, progressive skill development. Students build foundational flexibility, balance, coordination, and athletic power in a disciplined, encouraging studio environment.',
    highlights: [
      'Flexibility',
      'Balance',
      'Athletic movement',
      'Skill development',
    ],
    outcomes: [
      'Progressive mobility & deep flexibility',
      'Core stability, posture & balance control',
      'Body awareness & safe athletic mechanics',
      'Focus, perseverance & spatial confidence',
    ],
    image: '/images/class-gymnastics.jpg',
    accentHex: '#E6B85C',
    secondaryHex: '#8B5CF6',
    gradientClass: 'from-amber-950/90 via-black/40 to-transparent',
    borderHoverClass: 'hover:border-amber-300/50',
    badgeClass: 'bg-amber-400/15 text-amber-200 border-amber-300/30',
    glowShadow: '0 24px 80px -20px rgba(230, 184, 92, 0.42)',
  },
];

export function getClassBySlug(slug: string): AcademyClass | undefined {
  return ACADEMY_CLASSES.find((item) => item.slug === slug);
}
