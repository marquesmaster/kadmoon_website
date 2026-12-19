// French version, client side. The language comes from the URL. Only the
// strings client components show are shipped (fr-client.json, written by
// scripts/i18n.mjs from the full dictionary).
import { usePathname } from 'next/navigation';
import dict from './fr-client.json';
import { isFrenchPath, localizePath, lookup, stripLocale, type Locale } from './shared';

const fr = dict as Record<string, string>;

export function useLocale(): Locale {
  return isFrenchPath(usePathname()) ? 'fr' : 'en';
}

/** The current path without the /fr prefix. */
export function usePath(): string {
  return stripLocale(usePathname());
}

function miss(key: string) {
  (globalThis as { __i18nMiss?: (key: string) => void }).__i18nMiss?.(key);
}

export function useT() {
  const locale = useLocale();
  return function t<T>(value: T): T {
    if (locale !== 'fr' || typeof value !== 'string') return value;
    return lookup(fr, value, miss) as T;
  };
}

export function useHref() {
  const locale = useLocale();
  return (path: string) => localizePath(path, locale);
}
