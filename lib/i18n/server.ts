// French version, server side. The language of a request is set once by the
// French layout and pages (setLocale) and read wherever text is rendered (t).
// English is the source: a string without a French entry stays in English.
import { appendFileSync } from 'node:fs';
import { cache } from 'react';
import type { Metadata } from 'next';
import { siteConfig } from '@/lib/site';
import { fr } from './fr';
import { FR_PREFIX, localizePath, lookup, type Locale } from './shared';

export type { Locale };
export { localizePath };

const store = cache(() => ({ locale: 'en' as Locale }));

export function setLocale(locale: Locale) {
  store().locale = locale;
}

export function getLocale(): Locale {
  return store().locale;
}

// With I18N_COLLECT=<file>, a build writes every string that has no French
// entry to that file (see scripts/i18n.mjs).
const collectTo = process.env.I18N_COLLECT;
const seen = new Set<string>();
// A string that is already French (text translated by a parent component) is not missing.
const french = collectTo ? new Set(Object.values(fr)) : null;
function miss(key: string) {
  if (!collectTo || seen.has(key) || french?.has(key)) return;
  seen.add(key);
  appendFileSync(collectTo, `${JSON.stringify(key)}\n`);
}
if (collectTo) {
  (globalThis as { __i18nMiss?: (key: string) => void }).__i18nMiss = (key) => {
    miss(key);
    appendFileSync(`${collectTo}.client`, `${JSON.stringify(key)}\n`);
  };
}

export function translate(value: string, locale: Locale): string {
  return locale === 'fr' ? lookup(fr, value, miss) : value;
}

/** Text in the language of the request. Anything that is not a string passes through. */
export function t<T>(value: T): T {
  if (typeof value !== 'string') return value;
  return translate(value, getLocale()) as T;
}

/** An internal href in the language of the request. */
export function href(path: string): string {
  return localizePath(path, getLocale());
}

const LD_SKIP = new Set(['email', 'knowsLanguage', 'contactType', 'addressRegion', 'addressCountry', 'availableLanguage', 'priceCurrency', 'price', 'sku', 'image', 'logo', 'sameAs']);

/**
 * Structured data in the language of the request: text is translated, links to
 * pages of this site point to the French page, and inLanguage becomes fr-CA.
 */
export function deep<T>(value: T, locale: Locale = getLocale()): T {
  if (locale !== 'fr') return value;
  const text = (v: string, key: string) => {
    if (key === 'inLanguage') return 'fr-CA';
    if (v === siteConfig.url || v.startsWith(`${siteConfig.url}/`)) {
      return `${siteConfig.url}${localizePath(v.slice(siteConfig.url.length) || '/', 'fr')}`;
    }
    return /^(https?:|mailto:|\/|#|@)/.test(v) ? v : translate(v, locale);
  };
  const walk = (v: unknown, key: string): unknown => {
    if (typeof v === 'string') return text(v, key);
    if (Array.isArray(v)) return v.map((x) => walk(x, key));
    if (v && typeof v === 'object') {
      return Object.fromEntries(
        Object.entries(v).map(([k, x]) => [k, k.startsWith('@') || LD_SKIP.has(k) ? x : walk(x, k)]),
      );
    }
    return v;
  };
  return walk(value, '') as T;
}

const abs = (path: string) => `${siteConfig.url}${path === '/' ? '' : path}`;

/** hreflang links of a page that exists in both languages. `path` is the English path. */
export function languageLinks(path: string) {
  const en = abs(path);
  return { 'en-US': en, 'en-CA': en, 'fr-CA': abs(localizePath(path, 'fr')), 'x-default': en };
}

/** canonical and hreflang of an English page that has a French version. */
export function alternatesFor(path: string): NonNullable<Metadata['alternates']> {
  return { canonical: abs(path), languages: languageLinks(path) };
}

/** The French metadata of a page, from its English metadata. */
export function frMetadata(meta: Metadata, path: string): Metadata {
  const tr = (v: unknown) => (typeof v === 'string' ? translate(v, 'fr') : v);
  const url = abs(localizePath(path, 'fr'));
  const absolute = meta.title && typeof meta.title === 'object' && 'absolute' in meta.title ? meta.title.absolute : null;
  const title = absolute ? { absolute: translate(absolute, 'fr') } : tr(meta.title);
  const out: Metadata = {
    ...meta,
    title: title as Metadata['title'],
    description: tr(meta.description) as string | undefined,
    alternates: { canonical: url, languages: languageLinks(path) },
  };
  delete out.keywords;
  if (meta.openGraph) {
    out.openGraph = {
      ...meta.openGraph,
      title: tr(meta.openGraph.title) as string | undefined,
      description: tr(meta.openGraph.description) as string | undefined,
      url,
      locale: 'fr_CA',
    };
  }
  if (meta.twitter) {
    out.twitter = {
      ...meta.twitter,
      title: tr(meta.twitter.title) as string | undefined,
      description: tr(meta.twitter.description) as string | undefined,
    };
  }
  return out;
}

export { FR_PREFIX };
