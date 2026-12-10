import type { MetadataRoute } from 'next';
import { services } from '@/lib/services';
import { siteConfig } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const paths = [
    '',
    '/services',
    ...services.map((s) => `/services/${s.slug}`),
    '/method',
    '/pricing',
    '/about',
    '/contact',
    '/privacy',
    '/terms',
  ];
  return paths.map((p) => ({
    url: `${siteConfig.url}${p}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: p === '' ? 1 : p.startsWith('/services') ? 0.8 : 0.6,
  }));
}
