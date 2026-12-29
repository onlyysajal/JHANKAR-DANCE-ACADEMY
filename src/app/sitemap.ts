import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/config/site';
import { ACADEMY_CLASSES } from '@/config/classes';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    {
      url: SITE_CONFIG.siteUrl,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1,
    },
    ...ACADEMY_CLASSES.map((item) => ({
      url: `${SITE_CONFIG.siteUrl}/classes/${item.slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.85,
    })),
  ];
}
