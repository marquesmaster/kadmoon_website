import Page, { metadata as enMetadata } from '@/app/(en)/teams/page';
import { frMetadata, setLocale } from '@/lib/i18n/server';

export const metadata = frMetadata(enMetadata, '/teams');

export default function FrPage() {
  setLocale('fr');
  return <Page />;
}
