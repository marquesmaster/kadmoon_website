import { getCategories } from '@/lib/blog';
import { products } from '@/lib/products';
import { allServices } from '@/lib/services';
import { siteConfig } from '@/lib/site';
import { teamPages } from '@/lib/teams';

export const dynamic = 'force-static';

/** Plain-text summary of the site for AI assistants (llms.txt convention). */
export function GET() {
  const u = siteConfig.url;
  const lines = [
    '# Kadmoon',
    '',
    `> ${siteConfig.description}`,
    '',
    '## Company',
    `- [Services](${u}/services): every service and system Kadmoon builds`,
    `- [Method](${u}/method): how a build is scoped, designed, built and launched`,
    `- [Pricing](${u}/pricing): implementation fee and monthly subscription per system and per active user`,
    `- [About](${u}/about): the company and the team`,
    `- [Contact](${u}/contact): send a brief or book a 30-minute call`,
    '',
    '## Services',
    ...allServices.map((s) => `- [${s.name}](${u}/services/${s.slug}): ${s.short}`),
    '',
    '## Products',
    ...products.flatMap((p) => [
      `- [${p.name}](${u}/products/${p.slug}): ${p.short}`,
      ...p.pages.map((pg) => `- [${p.name}: ${pg.name}](${u}/products/${p.slug}/${pg.slug}): ${pg.short}`),
      `- [${p.name} pricing](${u}/products/${p.slug}/pricing): plans and price per seat`,
    ]),
    '',
    '## Kadmoon Teams',
    `- [Kadmoon Teams](${u}/teams): senior specialists on your team by the month, security and compliance, and managed AI agents`,
    ...teamPages.map((p) => `- [${p.name}](${u}/teams/${p.slug}): ${p.short}`),
    `- [Teams pricing](${u}/teams/pricing): starting prices for monthly engagements and projects`,
    '',
    '## Blog',
    `- [All articles](${u}/blog)`,
    ...getCategories().map((c) => `- [${c.name}](${u}/blog/category/${c.slug}): ${c.count} articles`),
    `- [RSS feed](${u}/blog/feed.xml)`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
