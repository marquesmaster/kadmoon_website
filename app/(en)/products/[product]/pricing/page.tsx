import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { cta } from '@/lib/content';
import { getProduct, products } from '@/lib/products';
import { siteConfig } from '@/lib/site';
import { Ld } from '@/components/JsonLd';
import { Button, Check, Eyebrow, Heading, Section } from '@/components/ui';
import { CtaBand, PageHero } from '@/components/sections';
import { Breadcrumbs, FaqSection, ProductNav, productCta } from '@/components/productParts';

import { alternatesFor, t } from '@/lib/i18n/server';
export function generateStaticParams() {
  return products.map((p) => ({ product: p.slug }));
}

export const dynamicParams = false;

export function generateMetadata({ params }: { params: { product: string } }): Metadata {
  const p = getProduct(params.product);
  if (!p) return {};
  return {
    title: p.pricing.metaTitle,
    description: p.pricing.metaDescription,
    alternates: alternatesFor(`/products/${p.slug}/pricing`),
  };
}

export default function ProductPricingPage({ params }: { params: { product: string } }) {
  const p = getProduct(params.product);
  if (!p) notFound();
  const pr = p.pricing;
  const url = `${siteConfig.url}/products/${p.slug}/pricing`;

  return (
    <>
      <Ld
        data={{
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: p.name,
          description: p.metaDescription,
          category: p.schemaCategory,
          brand: { '@type': 'Brand', name: 'Kadmoon' },
          url,
          offers: {
            '@type': 'AggregateOffer',
            priceCurrency: 'USD',
            lowPrice: Math.min(...pr.plans.map((x) => x.annual)),
            highPrice: Math.max(...pr.plans.map((x) => x.monthly)),
            offerCount: pr.plans.length,
          },
        }}
      />
      <Breadcrumbs
        items={[
          { name: 'Products', path: '/products' },
          { name: p.name, path: `/products/${p.slug}` },
          { name: 'Pricing', path: `/products/${p.slug}/pricing` },
        ]}
      />

      <PageHero eyebrow={`${p.name} · Pricing`} title={t(pr.headline)} emphasis={pr.emphasis} lead={pr.lead}>
        <Button href={cta.href}>{t(cta.label)}</Button>
        <Button href={`/products/${p.slug}`} variant="ghost">
          {t('See the product')}
        </Button>
      </PageHero>

      <Section>
        <div className="grid gap-4 lg:grid-cols-3" data-testid="product-plans">
          {pr.plans.map((plan, i) => (
            <div
              key={plan.name}
              className={`flex flex-col rounded-3xl border p-7 ${i === 1 ? 'border-accent bg-raised' : 'border-line bg-surface'}`}
            >
              <h2 className="text-xl font-normal text-white">{t(plan.name)}</h2>
              <p className="mt-6 text-5xl font-extralight tracking-[-0.04em] text-white">
                ${t(plan.monthly)}
                {plan.monthly ? <span className="ml-2 text-[16px] tracking-normal text-dim">{t('per seat / month')}</span> : null}
              </p>
              <p className="mt-2 min-h-[24px] text-[15px] font-light text-dim">
                {t(plan.monthly ? `$${plan.annual} per seat / month, billed annually` : 'No time limit')}
              </p>
              <p className="mt-4 text-[16px] font-light leading-snug text-muted">{t(plan.summary)}</p>
              <ul className="mt-6 space-y-3 border-t border-line pt-6">
                {plan.features.map((f) => (
                  <Check key={f}>{t(f)}</Check>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <ul className="mt-8 grid gap-3 text-[16px] font-light text-muted md:grid-cols-2">
          {pr.notes.map((n) => (
            <li key={n}>{t(n)}</li>
          ))}
        </ul>
      </Section>

      {pr.compare ? (
        <Section tone="surface">
          <Eyebrow>{t('Compare plans')}</Eyebrow>
          <Heading size="md" emphasis="side by side." className="mt-5">
            {t('Limits and modules,')}
          </Heading>
          <div className="mt-10 overflow-x-auto rounded-3xl border border-line" data-testid="plan-compare">
            <table className="w-full min-w-[640px] text-left text-[16px] font-light">
              <thead>
                <tr className="border-b border-line bg-raised text-white">
                  <th scope="col" className="px-6 py-4 font-normal">
                    {t('Feature')}
                  </th>
                  {pr.plans.map((plan) => (
                    <th key={plan.name} scope="col" className="px-6 py-4 font-normal">
                      {t(plan.name)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {pr.compare.map((row) => (
                  <tr key={row.label} className="border-b border-line last:border-0">
                    <th scope="row" className="px-6 py-3.5 font-light text-white">
                      {t(row.label)}
                    </th>
                    {row.values.map((v, i) => (
                      <td key={i} className={`px-6 py-3.5 ${v === 'No' ? 'text-dim' : 'text-muted'}`}>
                        {t(v)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>
      ) : null}

      <FaqSection faqs={pr.faqs} tone={pr.compare ? 'base' : 'surface'} />

      <Section tone={pr.compare ? 'surface' : 'base'}>
        <ProductNav product={p} current="pricing" />
      </Section>

      <CtaBand {...productCta} />
    </>
  );
}
