import Page, { metadata as enMetadata } from '@/app/(en)/teams/pricing/page';
import { frMetadata, setLocale } from '@/lib/i18n/server';

export const metadata = frMetadata(enMetadata, '/teams/pricing');

export default function FrPage() {
  setLocale('fr');
  return <Page />;
}
