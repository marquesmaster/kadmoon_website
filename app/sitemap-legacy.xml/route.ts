import { legacyUrls } from '@/lib/legacyUrls';
import { siteConfig } from '@/lib/site';

export const dynamic = 'force-static';

/** Old URLs that redirect or return 404, listed so Google recrawls them. See lib/legacyUrls.ts. */
export function GET() {
  const now = new Date().toISOString();
  const urls = legacyUrls
    .map((p) => `<url><loc>${siteConfig.url}${p}</loc><lastmod>${now}</lastmod></url>`)
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
