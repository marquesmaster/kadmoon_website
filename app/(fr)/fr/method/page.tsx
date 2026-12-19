import Page, { metadata as enMetadata } from '@/app/(en)/method/page';
import { frMetadata, setLocale } from '@/lib/i18n/server';

export const metadata = frMetadata(enMetadata, '/method');

export default function FrPage() {
  setLocale('fr');
  return <Page />;
}
