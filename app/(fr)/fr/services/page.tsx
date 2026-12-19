import Page, { metadata as enMetadata } from '@/app/(en)/services/page';
import { frMetadata, setLocale } from '@/lib/i18n/server';

export const metadata = frMetadata(enMetadata, '/services');

export default function FrPage() {
  setLocale('fr');
  return <Page />;
}
