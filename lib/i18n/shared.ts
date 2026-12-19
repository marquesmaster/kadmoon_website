// Shared by the server and client halves of the French version.
export type Locale = 'en' | 'fr';

export const FR_PREFIX = '/fr';

/** Paths that exist only in English: the blog, the API, and files. */
const ENGLISH_ONLY = /^\/(blog|api|brand|llms\.txt|sitemap|robots|_next)(\/|$|\.|-)|\.[a-z0-9]{2,5}$/i;

export function isFrenchPath(pathname: string | null | undefined): boolean {
  return pathname === FR_PREFIX || (pathname ?? '').startsWith(`${FR_PREFIX}/`);
}

/** The path without the /fr prefix, so route checks work in both languages. */
export function stripLocale(pathname: string | null | undefined): string {
  const p = pathname || '/';
  if (!isFrenchPath(p)) return p;
  return p.slice(FR_PREFIX.length) || '/';
}

/** An internal href for the given language. External and English-only hrefs are returned as they are. */
export function localizePath(href: string, locale: Locale): string {
  if (locale !== 'fr' || !href.startsWith('/') || href.startsWith('//')) return href;
  if (isFrenchPath(href.split(/[?#]/)[0]) || ENGLISH_ONLY.test(href.split(/[?#]/)[0])) return href;
  return href === '/' ? FR_PREFIX : `${FR_PREFIX}${href}`;
}

const PRICE = /^\$(\d[\d,]*)(\.\d+)?(\+?)$/;

/** "$1,500" as written in Canadian French: "1 500 $ US". Prices stay in US dollars. */
function frPrice(v: string): string | null {
  const m = PRICE.exec(v);
  if (!m) return null;
  const whole = m[1].replace(/,/g, '\u00a0');
  const cents = m[2] ? `,${m[2].slice(1)}` : '';
  return `${whole}${cents}\u00a0$\u00a0US${m[3] ? ' et plus' : ''}`;
}

export function lookup(dict: Record<string, string>, v: string, miss?: (key: string) => void): string {
  const hit = dict[v];
  if (hit) return hit;
  const price = frPrice(v);
  if (price) return price;
  const read = /^(\d+) min read$/.exec(v);
  if (read) return `${read[1]} min de lecture`;
  if (miss && /[A-Za-z]{2}/.test(v)) miss(v);
  return v;
}
