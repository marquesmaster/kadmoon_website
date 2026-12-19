import Page, { metadata as enMetadata } from '@/app/(en)/about/page';
import { frMetadata, setLocale } from '@/lib/i18n/server';

export const metadata = frMetadata(enMetadata, '/about');

export default function FrPage() {
  setLocale('fr');
  return <Page />;
}
