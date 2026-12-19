import { getAllPostMeta } from '@/lib/blog';
import { siteConfig } from '@/lib/site';

export const dynamic = 'force-static';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** RSS 2.0 feed of the blog, newest first. */
export function GET() {
  const posts = getAllPostMeta();
  const items = posts
    .map((p) => {
      const url = `${siteConfig.url}/blog/${p.slug}`;
      const date = new Date(p.date);
      const pub = Number.isNaN(date.getTime()) ? '' : `<pubDate>${date.toUTCString()}</pubDate>`;
      return `<item><title>${esc(p.title)}</title><link>${url}</link><guid isPermaLink="true">${url}</guid><description>${esc(p.description)}</description><category>${esc(p.category)}</category>${pub}</item>`;
    })
    .join('');
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>Kadmoon Blog</title><link>${siteConfig.url}/blog</link><description>${esc(siteConfig.description)}</description><language>en-us</language><atom:link href="${siteConfig.url}/blog/feed.xml" rel="self" type="application/rss+xml" />${items}</channel></rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
