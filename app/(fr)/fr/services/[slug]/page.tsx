import type { Metadata } from 'next';
import Page, { generateMetadata as enMetadata, generateStaticParams } from '@/app/(en)/services/[slug]/page';
import { frMetadata, setLocale } from '@/lib/i18n/server';

export { generateStaticParams };
export const dynamicParams = false;

export async function generateMetadata(props: { params: { slug: string } }): Promise<Metadata> {
  const { params } = props;
  return frMetadata(await enMetadata(props), `/services/${params.slug}`);
}

export default function FrPage(props: { params: { slug: string } }) {
  setLocale('fr');
  return <Page {...props} />;
}
