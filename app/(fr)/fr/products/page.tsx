import Page, { metadata as enMetadata } from '@/app/(en)/products/page';
import { frMetadata, setLocale } from '@/lib/i18n/server';

export const metadata = frMetadata(enMetadata, '/products');

export default function FrPage() {
  setLocale('fr');
  return <Page />;
}
