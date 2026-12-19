import type { Metadata } from 'next';
import Link from '@/components/Link';
import { notFound } from 'next/navigation';
import { cta } from '@/lib/content';
import { getProduct, products } from '@/lib/products';
import { siteConfig } from '@/lib/site';
import { Ld } from '@/components/JsonLd';
import { Button, Card, Check, Eyebrow, Heading, Lead, Section } from '@/components/ui';
import { CtaBand, PageHero } from '@/components/sections';
import { ScaledScreen } from '@/components/ScaledScreen';
import { serviceScreens } from '@/components/serviceScreens';
import {
  Breadcrumbs,
  CustomBuildLinks,
  FaqSection,
  ProductArticles,
  productCta,
} from '@/components/productParts';

import { alternatesFor, t } from '@/lib/i18n/server';
export function generateStaticParams() {
  return products.map((p) => ({ product: p.slug }));
}

export const dynamicParams = false;

export function generateMetadata({ params }: { params: { product: string } }): Metadata {
  const p = getProduct(params.product);
  if (!p) return {};
  return {
    title: p.metaTitle,
    description: p.metaDescription,
    alternates: alternatesFor(`/products/${p.slug}`),
  };
}

export default function ProductPage({ params }: { params: { product: string } }) {
  const p = getProduct(params.product);
  if (!p) notFound();
  const url = `${siteConfig.url}/products/${p.slug}`;
  const shot = serviceScreens[p.screen];

  return (
    <>
      <Ld
        data={{
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name: p.name,
          description: p.metaDescription,
          applicationCategory: 'BusinessApplication',
          applicationSubCategory: p.schemaCategory,
          operatingSystem: 'Web',
          url,
          publisher: { '@id': `${siteConfig.url}/#business` },
          offers: p.pricing.plans.map((plan) => ({
            '@type': 'Offer',
            name: plan.name,
            price: plan.monthly,
            priceCurrency: 'USD',
            url: `${url}/pricing`,
          })),
        }}
      />
      <Breadcrumbs
        items={[
          { name: 'Products', path: '/products' },
          { name: p.name, path: `/products/${p.slug}` },
        ]}
      />

      <PageHero eyebrow={`${p.name} · Early access`} title={t(p.headline)} emphasis={p.emphasis} lead={p.lead}>
        <Button href={cta.href}>{t(cta.label)}</Button>
        <Button href={`/products/${p.slug}/pricing`} variant="ghost">
          {t('See plans')}
        </Button>
      </PageHero>

      {shot ? (
        <section className="relative overflow-hidden border-b border-line pb-16 pt-12 md:pb-24 md:pt-16" data-testid="product-screen">
          <div className="mx-auto w-full max-w-site px-6 md:px-10">
            <div className="relative">
              <div className="glow-top pointer-events-none absolute -inset-x-10 -top-16 bottom-0" aria-hidden />
              <div className="relative overflow-x-auto rounded-2xl sm:overflow-visible">
                <ScaledScreen className="w-[190%] sm:w-full">
                  <shot.Screen />
                </ScaledScreen>
              </div>
            </div>
            <p className="mt-6 text-center text-[15px] font-light text-dim">
              {t('Illustrative screen with sample data.')}
            </p>
          </div>
        </section>
      ) : null}

      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <Eyebrow>{t('The problem')}</Eyebrow>
            <p className="mt-6 text-2xl font-light leading-snug tracking-tight text-white md:text-[28px]">
              {t(p.problem)}
            </p>
          </div>
          <Card>
            <h2 className="text-2xl font-normal tracking-tight text-white">{t('What it does')}</h2>
            <ul className="mt-6 space-y-4">
              {p.includes.map((i) => (
                <Check key={i}>{t(i)}</Check>
              ))}
            </ul>
          </Card>
        </div>
      </Section>

      <Section tone="surface">
        <Eyebrow>{t('Features')}</Eyebrow>
        <Heading size="lg" emphasis="one page for each part." className="mt-5">
          {t('Inside')}{' '}{t(p.name)},
        </Heading>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 xl:grid-cols-3" data-testid="product-features">
          {p.pages.map((pg) => (
            <Link
              key={pg.slug}
              href={`/products/${p.slug}/${pg.slug}`}
              className="lift group flex flex-col justify-between rounded-3xl border border-line bg-base p-7 hover:!border-accent/60"
            >
              <div>
                <h3 className="text-2xl font-normal tracking-tight text-white">{t(pg.name)}</h3>
                <p className="mt-3 text-[17px] font-light leading-relaxed text-muted">{t(pg.short)}</p>
              </div>
              <p className="mt-6 text-[15px] text-accent-soft group-hover:text-white">{t('Read more →')}</p>
            </Link>
          ))}
        </div>
      </Section>

      <Section>
        <Eyebrow>{t('Who it is for')}</Eyebrow>
        <Heading size="lg" emphasis="and how each one uses it." className="mt-5">
          {t('The teams it serves,')}
        </Heading>
        <div className="mt-14 grid gap-4 sm:grid-cols-2">
          {p.who.map((w) => (
            <Card key={w.title}>
              <h3 className="text-2xl font-normal tracking-tight text-white">{t(w.title)}</h3>
              <p className="mt-3 text-[17px] font-light leading-relaxed text-muted">{t(w.body)}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section tone="surface">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <Eyebrow>{t('Plans')}</Eyebrow>
            <Heading size="lg" emphasis="Pro and Business." className="mt-5">
              {t('Free,')}
            </Heading>
          </div>
          <Lead>
            {t('Billed per seat. The plans differ in limits and in the modules they include.')}{' '}
            <Link href={`/products/${p.slug}/pricing`} className="text-accent-soft hover:text-white">
              {t('Compare the plans →')}
            </Link>
          </Lead>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {p.pricing.plans.map((plan) => (
            <Card key={plan.name} className="bg-base">
              <h3 className="text-2xl font-normal tracking-tight text-white">{t(plan.name)}</h3>
              <p className="mt-3 text-[17px] font-light leading-relaxed text-muted">{t(plan.summary)}</p>
            </Card>
          ))}
        </div>
      </Section>

      <FaqSection faqs={p.faqs} />

      <Section tone="surface">
        <ProductArticles slugs={p.articles} />
        <div className="mt-14">
          <CustomBuildLinks product={p} />
        </div>
      </Section>

      <CtaBand {...productCta} />
    </>
  );
}
