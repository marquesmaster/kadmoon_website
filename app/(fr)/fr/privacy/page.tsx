import Page, { metadata as enMetadata } from '@/app/(en)/privacy/page';
import { frMetadata, setLocale } from '@/lib/i18n/server';

export const metadata = frMetadata(enMetadata, '/privacy');

export default function FrPage() {
  setLocale('fr');
  return <Page />;
}
