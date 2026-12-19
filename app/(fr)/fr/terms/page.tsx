import Page, { metadata as enMetadata } from '@/app/(en)/terms/page';
import { frMetadata, setLocale } from '@/lib/i18n/server';

export const metadata = frMetadata(enMetadata, '/terms');

export default function FrPage() {
  setLocale('fr');
  return <Page />;
}
