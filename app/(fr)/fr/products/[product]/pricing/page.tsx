import type { Metadata } from 'next';
import Page, { generateMetadata as enMetadata, generateStaticParams } from '@/app/(en)/products/[product]/pricing/page';
import { frMetadata, setLocale } from '@/lib/i18n/server';

export { generateStaticParams };
export const dynamicParams = false;

export async function generateMetadata(props: { params: { product: string } }): Promise<Metadata> {
  const { params } = props;
  return frMetadata(await enMetadata(props), `/products/${params.product}/pricing`);
}

export default function FrPage(props: { params: { product: string } }) {
  setLocale('fr');
  return <Page {...props} />;
}
