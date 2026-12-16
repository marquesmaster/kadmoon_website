import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { cta } from '@/lib/content';
import { getProduct, products } from '@/lib/products';
import { siteConfig } from '@/lib/site';
import { Ld } from '@/components/JsonLd';
import { Button, Check, Section } from '@/components/ui';
import { CtaBand, PageHero } from '@/components/sections';
import { Breadcrumbs, FaqSection, ProductNav, productCta } from '@/components/productParts';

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
    alternates: { canonical: `${siteConfig.url}/products/${p.slug}/pricing` },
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

      <PageHero eyebrow={`${p.name} · Pricing`} title={pr.headline} emphasis={pr.emphasis} lead={pr.lead}>
        <Button href={cta.href}>{cta.label}</Button>
        <Button href={`/products/${p.slug}`} variant="ghost">
          See the product
        </Button>
      </PageHero>

      <Section>
        <div className="grid gap-4 lg:grid-cols-3" data-testid="product-plans">
          {pr.plans.map((plan, i) => (
            <div
              key={plan.name}
              className={`flex flex-col rounded-3xl border p-7 ${i === 1 ? 'border-accent bg-raised' : 'border-line bg-surface'}`}
            >
              <h2 className="text-xl font-normal text-white">{plan.name}</h2>
              <p className="mt-6 text-5xl font-extralight tracking-[-0.04em] text-white">
                ${plan.monthly}
                {plan.monthly ? <span className="ml-2 text-[16px] tracking-normal text-dim">per seat / month</span> : null}
              </p>
              <p className="mt-2 min-h-[24px] text-[15px] font-light text-dim">
                {plan.monthly ? `$${plan.annual} per seat / month, billed annually` : 'No time limit'}
              </p>
              <p className="mt-4 text-[16px] font-light leading-snug text-muted">{plan.summary}</p>
              <ul className="mt-6 space-y-3 border-t border-line pt-6">
                {plan.features.map((f) => (
                  <Check key={f}>{f}</Check>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <ul className="mt-8 grid gap-3 text-[16px] font-light text-muted md:grid-cols-2">
          {pr.notes.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      </Section>

      <FaqSection faqs={pr.faqs} tone="surface" />

      <Section>
        <ProductNav product={p} current="pricing" />
      </Section>

      <CtaBand {...productCta} />
    </>
  );
}
