import type { Metadata } from 'next';
import Link from 'next/link';
import { cta } from '@/lib/content';
import { products } from '@/lib/products';
import { siteConfig } from '@/lib/site';
import { Ld } from '@/components/JsonLd';
import { Button, Check, Eyebrow, Heading, Lead, Section } from '@/components/ui';
import { CtaBand, PageHero } from '@/components/sections';

export const metadata: Metadata = {
  title: 'Products: Construction Estimating and CMMS Software',
  description:
    'Kadmoon products: construction estimating software for contractors and CMMS software for maintenance teams. Subscription software, set up on a call.',
  alternates: { canonical: `${siteConfig.url}/products` },
};

export default function ProductsPage() {
  return (
    <>
      <Ld
        data={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          itemListElement: products.map((p, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: p.name,
            url: `${siteConfig.url}/products/${p.slug}`,
          })),
        }}
      />
      <PageHero
        eyebrow="Products"
        title="Software you subscribe to,"
        emphasis="built by the team that builds custom systems."
        lead="Two products for work that most companies still run on spreadsheets: estimating for contractors and maintenance management for equipment and buildings. Both are in early access."
      >
        <Button href={cta.href}>{cta.label}</Button>
        <Button href="/services" variant="ghost">
          Need a custom build?
        </Button>
      </PageHero>

      <Section>
        <div className="grid gap-4 lg:grid-cols-2">
          {products.map((p) => (
            <div key={p.slug} className="flex flex-col rounded-3xl border border-line bg-surface p-7 md:p-9">
              <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-accent-soft">{p.category}</p>
              <h2 className="mt-4 text-3xl font-light tracking-tight text-white">
                <Link href={`/products/${p.slug}`} className="hover:text-accent-soft">
                  {p.name}
                </Link>
              </h2>
              <p className="mt-4 text-[17px] font-light leading-relaxed text-muted">{p.short}</p>
              <ul className="mt-7 space-y-3 border-t border-line pt-7">
                {p.pages.map((pg) => (
                  <li key={pg.slug}>
                    <Link
                      href={`/products/${p.slug}/${pg.slug}`}
                      className="group block text-[17px] font-light text-white hover:text-accent-soft"
                    >
                      {pg.name}
                      <span className="block text-[15px] text-dim group-hover:text-muted">{pg.short}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-9 flex flex-wrap gap-3">
                <Button href={`/products/${p.slug}`} size="sm">
                  See {p.name}
                </Button>
                <Button href={`/products/${p.slug}/pricing`} variant="ghost" size="sm">
                  Pricing
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="surface">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <Eyebrow>Product or custom build</Eyebrow>
            <Heading size="md" emphasis="and when to build your own." className="mt-5">
              When a product fits,
            </Heading>
            <Lead className="mt-6">
              A product suits a process that most companies in the trade run the same way. A custom build suits a
              process that is specific to your company or that has to live inside systems you already own.
            </Lead>
          </div>
          <ul className="space-y-4 self-center">
            <Check>The products are subscriptions per seat, with a free plan in each one.</Check>
            <Check>Your data can be exported at any time, and both products have a public API on paid plans.</Check>
            <Check>
              If you outgrow a product, the same team scopes a custom system around your process.
            </Check>
          </ul>
        </div>
      </Section>

      <CtaBand
        title="See the product on a call."
        emphasis="We open your account at the end of it."
        body="Book a 30-minute call. We walk through the product with your own examples and set up your account."
      />
    </>
  );
}
