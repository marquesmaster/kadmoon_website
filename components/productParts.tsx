import Link from '@/components/Link';
import { getAllPostMeta } from '@/lib/blog';
import type { Product, ProductFaq } from '@/lib/products';
import { allServices } from '@/lib/services';
import { siteConfig } from '@/lib/site';
import { Ld } from './JsonLd';
import { PostCard } from './BlogExplorer';
import { Eyebrow, Heading, Section } from './ui';
import { Faq } from './sections';

import { t } from '@/lib/i18n/server';
type Crumb = { name: string; path: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <>
      <Ld
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: items.map((c, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: c.name,
            item: `${siteConfig.url}${c.path}`,
          })),
        }}
      />
      <nav aria-label={t('Breadcrumb')} className="border-b border-line bg-base">
        <ol className="mx-auto flex w-full max-w-site flex-wrap gap-x-2 px-6 py-4 text-[14px] font-light text-dim md:px-10">
          {items.map((c, i) => (
            <li key={c.path} className="flex gap-x-2">
              {i < items.length - 1 ? (
                <>
                  <Link href={c.path} className="hover:text-white">
                    {t(c.name)}
                  </Link>
                  <span aria-hidden>/</span>
                </>
              ) : (
                <span aria-current="page" className="text-muted">
                  {t(c.name)}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}

export function FaqSection({ faqs, tone = 'base' }: { faqs: ProductFaq[]; tone?: 'base' | 'surface' }) {
  return (
    <Section tone={tone}>
      <Ld
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        }}
      />
      <Eyebrow>{t('Questions')}</Eyebrow>
      <Heading size="lg" emphasis="answered." className="mt-5">
        {t('Questions people ask,')}
      </Heading>
      <div className="mt-12 max-w-4xl">
        <Faq items={faqs} />
      </div>
    </Section>
  );
}

/** Pill links to the other pages of the same product. */
export function ProductNav({ product, current }: { product: Product; current?: string }) {
  const links = [
    { slug: '', name: 'Overview' },
    ...product.pages.map((p) => ({ slug: p.slug, name: p.name })),
    { slug: 'pricing', name: 'Pricing' },
  ].filter((l) => l.slug !== current);
  return (
    <div data-testid="product-nav">
      <Eyebrow>{t('More of')}{' '}{t(product.name)}</Eyebrow>
      <ul className="mt-6 flex flex-wrap gap-3">
        {links.map((l) => (
          <li key={l.slug}>
            <Link
              href={`/products/${product.slug}${l.slug ? `/${l.slug}` : ''}`}
              className="inline-block rounded-full border border-white/20 px-5 py-2.5 text-[16px] text-white transition-colors hover:border-accent"
            >
              {t(l.name)}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ProductArticles({ slugs }: { slugs: string[] }) {
  const posts = getAllPostMeta();
  const articles = slugs.flatMap((slug) => posts.filter((p) => p.slug === slug));
  if (!articles.length) return null;
  return (
    <div data-testid="product-articles">
      <Eyebrow>{t('From the blog')}</Eyebrow>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {articles.map((p) => (
          <PostCard key={p.slug} post={p} />
        ))}
      </div>
    </div>
  );
}

export function CustomBuildLinks({ product }: { product: Product }) {
  const related = product.services.flatMap((slug) => allServices.filter((s) => s.slug === slug));
  if (!related.length) return null;
  return (
    <div>
      <Eyebrow>{t('Need it built around your process?')}</Eyebrow>
      <ul className="mt-6 flex flex-wrap gap-3">
        {related.map((r) => (
          <li key={r.slug}>
            <Link
              href={`/services/${r.slug}`}
              className="inline-block rounded-full border border-white/20 px-5 py-2.5 text-[16px] text-white transition-colors hover:border-accent"
            >
              {t('Custom')}{' '}{t(r.name.toLowerCase())}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export const productCta = {
  title: 'See it on a call.',
  emphasis: 'We open your account at the end of it.',
  body: 'Book a 30-minute call. We walk through the product with your own examples and set up your account.',
};
