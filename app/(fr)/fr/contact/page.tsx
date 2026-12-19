import Page, { metadata as enMetadata } from '@/app/(en)/contact/page';
import { frMetadata, setLocale } from '@/lib/i18n/server';

export const metadata = frMetadata(enMetadata, '/contact');

export default function FrPage() {
  setLocale('fr');
  return <Page />;
}
