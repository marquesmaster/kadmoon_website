import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { cta } from '@/lib/content';
import { getProduct, getProductPage, products } from '@/lib/products';
import { siteConfig } from '@/lib/site';
import { Button, Card, Check, Eyebrow, Heading, Section } from '@/components/ui';
import { CtaBand, PageHero } from '@/components/sections';
import {
  Breadcrumbs,
  CustomBuildLinks,
  FaqSection,
  ProductArticles,
  ProductNav,
  productCta,
} from '@/components/productParts';

import { alternatesFor, t } from '@/lib/i18n/server';
type Params = { product: string; page: string };

export function generateStaticParams(): Params[] {
  return products.flatMap((p) => p.pages.map((pg) => ({ product: p.slug, page: pg.slug })));
}

export const dynamicParams = false;

export function generateMetadata({ params }: { params: Params }): Metadata {
  const p = getProduct(params.product);
  const pg = p ? getProductPage(p, params.page) : undefined;
  if (!p || !pg) return {};
  return {
    title: pg.metaTitle,
    description: pg.metaDescription,
    alternates: alternatesFor(`/products/${p.slug}/${pg.slug}`),
  };
}

export default function ProductFeaturePage({ params }: { params: Params }) {
  const p = getProduct(params.product);
  const pg = p ? getProductPage(p, params.page) : undefined;
  if (!p || !pg) notFound();

  return (
    <>
      <Breadcrumbs
        items={[
          { name: 'Products', path: '/products' },
          { name: p.name, path: `/products/${p.slug}` },
          { name: pg.name, path: `/products/${p.slug}/${pg.slug}` },
        ]}
      />

      <PageHero eyebrow={`${p.name} · ${pg.name}`} title={t(pg.headline)} emphasis={pg.emphasis} lead={pg.lead}>
        <Button href={cta.href}>{t(cta.label)}</Button>
        <Button href={`/products/${p.slug}/pricing`} variant="ghost">
          {t('See plans')}
        </Button>
      </PageHero>

      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <Eyebrow>{t('The problem')}</Eyebrow>
            <p className="mt-6 text-2xl font-light leading-snug tracking-tight text-white md:text-[28px]">
              {t(pg.problem)}
            </p>
          </div>
          <Card>
            <h2 className="text-2xl font-normal tracking-tight text-white">{t('What it includes')}</h2>
            <ul className="mt-6 space-y-4">
              {pg.includes.map((i) => (
                <Check key={i}>{t(i)}</Check>
              ))}
            </ul>
          </Card>
        </div>
      </Section>

      <Section tone="surface">
        <Eyebrow>{t('How it works')}</Eyebrow>
        <Heading size="lg" emphasis="in four steps." className="mt-5">
          {t('From start to finish,')}
        </Heading>
        <ol className="mt-14 grid gap-4 sm:grid-cols-2">
          {pg.how.map((h, i) => (
            <li key={h.title} className="rounded-3xl border border-line bg-base p-7 md:p-8">
              <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-accent-soft">{t('Step')}{' '}{t(i + 1)}</p>
              <h3 className="mt-3 text-2xl font-normal tracking-tight text-white">{t(h.title)}</h3>
              <p className="mt-3 text-[17px] font-light leading-relaxed text-muted">{t(h.body)}</p>
            </li>
          ))}
        </ol>
      </Section>

      <FaqSection faqs={pg.faqs} />

      <Section tone="surface">
        <ProductNav product={p} current={pg.slug} />
        <div className="mt-14">
          <ProductArticles slugs={pg.articles} />
        </div>
        <div className="mt-14">
          <CustomBuildLinks product={p} />
        </div>
      </Section>

      <CtaBand {...productCta} />
    </>
  );
}
