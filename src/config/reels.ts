export type ReelCategory = 'All' | 'Dance' | 'Zumba' | 'Gymnastics';

export interface ReelItem {
  id: string;
  /** Display order in the horizontal gallery (lowest appears first). */
  order: number;
  title: string;
  category: Exclude<ReelCategory, 'All'>;
  caption: string;
  /** Official public Instagram Reel URL from @jhankar_danceacademy. */
  instagramReelUrl: string;
  /** Optional direct licensed MP4 URL (only for academy-owned videos). */
  videoUrl?: string;
  /**
   * Optional custom thumbnail image path.
   * Leave empty (`""`) for authentic Instagram Reels so we never misrepresent
   * stock/demo artwork as an actual academy performance frame.
   */
  thumbnail: string;
  /** Optional credit line shown subtly on the card (e.g. "Dc-@krishpal65"). */
  credit?: string;
  /** Accent glow color for the Reel card aesthetic. */
  accentHex?: string;
  /** Set to `false` for authentic official academy Reels. */
  isDemo: boolean;
}

/**
 * CENTRALIZED REEL MANAGEMENT SYSTEM
 * ----------------------------------
 * Official Instagram: https://www.instagram.com/jhankar_danceacademy/
 *
 * All 6 entries below are authentic public Reels from @jhankar_danceacademy.
 * Clicking Play lazily mounts the official Instagram embed player (zero heavy
 * iframe bloat on initial page load) and preserves full Instagram attribution.
 *
 * To add/edit/reorder Reels:
 * 1. Copy the public Reel URL from Instagram (https://www.instagram.com/reel/<CODE>/).
 * 2. Update or append an entry below with `isDemo: false`.
 * 3. Adjust `order` to change horizontal carousel order.
 */
const RAW_REELS_ITEMS: ReelItem[] = [
  {
    id: 'twist-choreography',
    order: 1,
    title: 'Turn The Music Up',
    category: 'Dance',
    caption: 'Turn the music up. Let the moves do the talking.',
    credit: 'Choreography • @krishpal65',
    instagramReelUrl: 'https://www.instagram.com/reel/DezDo8PhkO7/',
    thumbnail: '',
    accentHex: '#E6B85C',
    isDemo: false,
  },
  {
    id: 'character-dheela',
    order: 2,
    title: 'Character Dheela',
    category: 'Dance',
    caption: 'High-energy trending choreography from the Jhankar floor.',
    credit: '#jhankardanceacademy',
    instagramReelUrl: 'https://www.instagram.com/reel/Dhc8J6sMuC9/',
    thumbnail: '',
    accentHex: '#E11D8F',
    isDemo: false,
  },
  {
    id: 'tu-mil-jaaye',
    order: 3,
    title: 'Tu Mil Jaaye',
    category: 'Dance',
    caption: 'Expressive Bollywood performance & trending reel.',
    credit: '@jhankar_danceacademy',
    instagramReelUrl: 'https://www.instagram.com/reel/Dg-GCunsGhq/',
    thumbnail: '',
    accentHex: '#8B5CF6',
    isDemo: false,
  },
  {
    id: 'deedar-de',
    order: 4,
    title: 'Deedar De',
    category: 'Dance',
    caption: 'Sharp musicality, energy, and bold studio choreography.',
    credit: 'Choreography • Dance',
    instagramReelUrl: 'https://www.instagram.com/reel/DgxNyvMSfiV/',
    thumbnail: '',
    accentHex: '#F97316',
    isDemo: false,
  },
  {
    id: 'hawa-hawa',
    order: 5,
    title: 'Hawa Hawa',
    category: 'Dance',
    caption: 'Classic 90s vibes reimagined with Jhankar energy.',
    credit: '#90s #jhankardanceacademy',
    instagramReelUrl: 'https://www.instagram.com/reel/DfM5ceus2PN/',
    thumbnail: '',
    accentHex: '#A78BFA',
    isDemo: false,
  },
  {
    id: 'genda-phool',
    order: 6,
    title: 'Genda Phool',
    category: 'Dance',
    caption: 'Genda Phool, performed in our signature Jhankar style.',
    credit: 'Choreography • @krishpal65',
    instagramReelUrl: 'https://www.instagram.com/reel/De3-CGNPJPW/',
    thumbnail: '',
    accentHex: '#E6B85C',
    isDemo: false,
  },
];

export const REELS_ITEMS: ReelItem[] = [...RAW_REELS_ITEMS].sort((a, b) => a.order - b.order);

/**
 * Extracts the Instagram reel/post type and shortcode from a valid instagram.com URL.
 */
export function parseInstagramReel(
  rawUrl?: string
): { type: 'reel' | 'p'; shortcode: string; embedUrl: string; canonicalUrl: string } | null {
  if (!rawUrl || !rawUrl.trim()) return null;
  try {
    const parsed = new URL(rawUrl.trim());
    const host = parsed.hostname.toLowerCase();
    if (host !== 'www.instagram.com' && host !== 'instagram.com') {
      return null;
    }
    const match = parsed.pathname.match(/^\/(reel|reels|p)\/([A-Za-z0-9_-]+)/);
    if (!match) return null;
    const type = match[1] === 'p' ? 'p' : 'reel';
    const shortcode = match[2];
    return {
      type,
      shortcode,
      embedUrl: `https://www.instagram.com/${type}/${shortcode}/embed/captioned/`,
      canonicalUrl: `https://www.instagram.com/${type}/${shortcode}/`,
    };
  } catch {
    return null;
  }
}

export function getInstagramEmbedUrl(rawUrl?: string): string | null {
  return parseInstagramReel(rawUrl)?.embedUrl ?? null;
}
