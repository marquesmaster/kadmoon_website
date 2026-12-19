import Page, { metadata as enMetadata } from '@/app/(en)/pricing/page';
import { frMetadata, setLocale } from '@/lib/i18n/server';

export const metadata = frMetadata(enMetadata, '/pricing');

export default function FrPage() {
  setLocale('fr');
  return <Page />;
}
