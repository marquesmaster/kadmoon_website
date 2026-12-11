import { getCategories } from '@/lib/blog';
import { allServices } from '@/lib/services';
import { siteConfig } from '@/lib/site';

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
    `- [Pricing](${u}/pricing): packages and what the fixed price covers`,
    `- [About](${u}/about): the company and the team`,
    `- [Contact](${u}/contact): send a brief or book a 30-minute call`,
    '',
    '## Services',
    ...allServices.map((s) => `- [${s.name}](${u}/services/${s.slug}): ${s.short}`),
    '',
    '## Blog',
    `- [All articles](${u}/blog)`,
    ...getCategories().map((c) => `- [${c.name}](${u}/blog/category/${c.slug}): ${c.count} articles`),
    `- [RSS feed](${u}/blog/feed.xml)`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
