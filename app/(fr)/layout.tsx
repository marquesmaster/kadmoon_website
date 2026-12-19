import type { Metadata, Viewport } from 'next';
import { metadata as enMetadata } from '@/app/(en)/layout';
import { SiteShell } from '@/components/SiteShell';
import { frMetadata, setLocale, translate } from '@/lib/i18n/server';
import { siteConfig } from '@/lib/site';

export const viewport: Viewport = {
  themeColor: '#0A0E1D',
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'dark',
};

// The French (Canada) version of the site, under /fr. The blog stays in English.
export const metadata: Metadata = {
  ...frMetadata(enMetadata, '/'),
  title: { default: translate(siteConfig.defaultTitle, 'fr'), template: siteConfig.titleTemplate },
};

export default function FrenchLayout({ children }: { children: React.ReactNode }) {
  setLocale('fr');
  return <SiteShell lang="fr">{children}</SiteShell>;
}
