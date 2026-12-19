import Page from '@/app/(en)/page';
import { setLocale } from '@/lib/i18n/server';

export default function FrPage() {
  setLocale('fr');
  return <Page />;
}
