import type { MetadataRoute } from 'next';
import { getAllPostMeta, getCategories } from '@/lib/blog';
import { productPaths } from '@/lib/products';
import { allServices } from '@/lib/services';
import { siteConfig } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const paths = [
    '',
    '/services',
    ...allServices.map((s) => `/services/${s.slug}`),
    ...productPaths(),
    '/method',
    '/pricing',
    '/blog',
    ...getCategories().map((c) => `/blog/category/${c.slug}`),
    ...getAllPostMeta().map((p) => `/blog/${p.slug}`),
    '/about',
    '/contact',
    '/privacy',
    '/terms',
  ];
  return paths.map((p) => ({
    url: `${siteConfig.url}${p}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: p === '' ? 1 : p.startsWith('/services') || p.startsWith('/products') ? 0.8 : p.startsWith('/blog/') ? 0.5 : 0.6,
  }));
}
