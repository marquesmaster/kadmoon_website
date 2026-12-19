'use client';

import NextLink from 'next/link';
import { usePathname } from 'next/navigation';
import { isFrenchPath, localizePath, stripLocale } from '@/lib/i18n/shared';

/** English and French versions of the current page. The blog exists in English only. */
export function LanguageSwitch({ className = '' }: { className?: string }) {
  const pathname = usePathname() ?? '/';
  const french = isFrenchPath(pathname);
  const path = stripLocale(pathname);
  const frHref = localizePath(path, 'fr') === path ? '/fr' : localizePath(path, 'fr');
  const item = 'px-1.5 py-0.5 text-[13px] transition-colors';
  return (
    <nav aria-label={french ? 'Langue' : 'Language'} className={`inline-flex items-center ${className}`} data-testid="language-switch">
      <NextLink href={path} hrefLang="en" lang="en" aria-current={french ? undefined : 'true'} className={`${item} ${french ? 'text-white/60 hover:text-white' : 'text-white'}`}>
        EN
      </NextLink>
      <span aria-hidden className="text-white/25">/</span>
      <NextLink href={frHref} hrefLang="fr-CA" lang="fr" aria-current={french ? 'true' : undefined} className={`${item} ${french ? 'text-white' : 'text-white/60 hover:text-white'}`}>
        FR
      </NextLink>
    </nav>
  );
}
