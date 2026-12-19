import type { MetadataRoute } from 'next';
import { getAllPostMeta, getCategories } from '@/lib/blog';
import { industriesA } from '@/lib/industries-A';
import { industriesB } from '@/lib/industries-B';
import { industriesC } from '@/lib/industries-C';
import { industriesD } from '@/lib/industries-D';
import { productPaths } from '@/lib/products';
import { allServices, services } from '@/lib/services';
import { teamPages } from '@/lib/teams';
import { siteConfig } from '@/lib/site';
import { languageLinks, localizePath } from '@/lib/i18n/server';
import lastmod from '@/lib/lastmod.json';

/** Last change of each source file, from git (scripts/lastmod.mjs). */
const changed = lastmod as Record<string, string>;
const newest = (files: string[]) =>
  files.map((f) => changed[f]).filter(Boolean).sort().pop() ?? '2026-12-01';

const PAGE_FILES = ['app/(en)/layout.tsx', 'components/sections.tsx', 'lib/content.ts'];
const industryFile = (slug: string) => {
  const groups: [string, { slug: string }[]][] = [
    ['lib/industries-A.ts', industriesA],
    ['lib/industries-B.ts', industriesB],
    ['lib/industries-C.ts', industriesC],
    ['lib/industries-D.ts', industriesD],
  ];
  return groups.find(([, list]) => list.some((s) => s.slug === slug))?.[0];
};

/** Source files that make up the page at a path. Its lastmod is the newest of them. */
function sourcesFor(path: string, posts: { slug: string; category: string }[]): string[] {
  if (path === '') return ['app/(en)/page.tsx', ...PAGE_FILES];
  if (path.startsWith('/blog/category/')) {
    const cat = path.split('/')[3];
    return posts
      .filter((p) => p.category.toLowerCase().replace(/[^a-z0-9]+/g, '-') === cat)
      .map((p) => `content/blog/${p.slug}.md`);
  }
  if (path.startsWith('/blog/')) return [`content/blog/${path.slice(6)}.md`];
  if (path === '/blog') return posts.map((p) => `content/blog/${p.slug}.md`);
  if (path.startsWith('/products')) return ['lib/products.ts', 'app/(en)/products/[product]/page.tsx'];
  if (path === '/teams') return ['lib/teams.ts', 'app/(en)/teams/page.tsx', ...PAGE_FILES];
  if (path === '/teams/pricing') return ['lib/teams.ts', 'app/(en)/teams/pricing/page.tsx'];
  if (path.startsWith('/teams/')) return ['lib/teams.ts', 'app/(en)/teams/[slug]/page.tsx'];
  if (path.startsWith('/services/')) {
    const slug = path.slice(10);
    const file = services.some((s) => s.slug === slug)
      ? 'lib/services.ts'
      : industryFile(slug) ?? 'lib/solutions.ts';
    return [file, 'app/(en)/services/[slug]/page.tsx', 'components/serviceScreens.tsx'];
  }
  return [`app/(en)${path}/page.tsx`, ...PAGE_FILES];
}

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPostMeta();
  const paths = [
    '',
    '/services',
    ...allServices.map((s) => `/services/${s.slug}`),
    ...productPaths(),
    '/teams',
    ...teamPages.map((p) => `/teams/${p.slug}`),
    '/teams/pricing',
    '/method',
    '/pricing',
    '/blog',
    ...getCategories().map((c) => `/blog/category/${c.slug}`),
    ...posts.map((p) => `/blog/${p.slug}`),
    '/about',
    '/contact',
    '/privacy',
    '/terms',
  ];
  const priority = (p: string) =>
    p === '' ? 1 : p.startsWith('/services') || p.startsWith('/products') || p.startsWith('/teams') ? 0.8 : p.startsWith('/blog/') ? 0.5 : 0.6;
  // Every page except the blog also exists in French, under /fr.
  const french = (p: string) => !p.startsWith('/blog');
  const frenchSources = ['lib/i18n/fr'];
  return paths.flatMap((p) => {
    const entry = {
      lastModified: newest(sourcesFor(p, posts)),
      changeFrequency: 'monthly' as const,
      priority: priority(p),
    };
    if (!french(p)) return [{ url: `${siteConfig.url}${p}`, ...entry }];
    const alternates = { languages: languageLinks(p || '/') };
    return [
      { url: `${siteConfig.url}${p}`, ...entry, alternates },
      {
        url: `${siteConfig.url}${localizePath(p || '/', 'fr')}`,
        ...entry,
        lastModified: newest([...sourcesFor(p, posts), ...frenchSources]),
        alternates,
      },
    ];
  });
}
