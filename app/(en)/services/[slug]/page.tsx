import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { cta } from '@/lib/content';
import { products } from '@/lib/products';
import { allServices, getService } from '@/lib/services';
import { siteConfig } from '@/lib/site';
import { Ld } from '@/components/JsonLd';
import { Button, Card, Check, Eyebrow, Heading, Lead, Section } from '@/components/ui';
import { BillingBlock, CtaBand, Faq, MethodSteps, PageHero } from '@/components/sections';
import { ScaledScreen } from '@/components/ScaledScreen';
import { serviceScreens } from '@/components/serviceScreens';
import { PostCard } from '@/components/BlogExplorer';
import { getAllPostMeta } from '@/lib/blog';
import { relatedServices, serviceArticles } from '@/lib/serviceLinks';
import Link from '@/components/Link';

import { alternatesFor, t } from '@/lib/i18n/server';
export function generateStaticParams() {
  return allServices.map((s) => ({ slug: s.slug }));
}

export const dynamicParams = false;

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const s = getService(params.slug);
  if (!s) return {};
  return {
    title: s.metaTitle,
    description: s.metaDescription,
    alternates: alternatesFor(`/services/${s.slug}`),
  };
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const s = getService(params.slug);
  if (!s) notFound();
  const shot = serviceScreens[s.slug];
  const posts = getAllPostMeta();
  const articles = (serviceArticles[s.slug] ?? []).flatMap((slug) => posts.filter((p) => p.slug === slug));
  const ownProducts = products.filter((p) => p.services.includes(s.slug));
  const related = (relatedServices[s.slug] ?? []).flatMap((slug) => allServices.filter((x) => x.slug === slug));

  return (
    <>
      <Ld
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: s.metaTitle,
          description: s.metaDescription,
          provider: { '@id': `${siteConfig.url}/#business` },
          areaServed: siteConfig.areaServed.map((name) => ({ '@type': 'Country', name })),
          url: `${siteConfig.url}/services/${s.slug}`,
        }}
      />
      <Ld
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Services', item: `${siteConfig.url}/services` },
            { '@type': 'ListItem', position: 2, name: s.name, item: `${siteConfig.url}/services/${s.slug}` },
          ],
        }}
      />

      <PageHero eyebrow={s.name} title={t(s.headline)} emphasis={s.emphasis} lead={s.lead}>
        <Button href={cta.href}>{t(cta.label)}</Button>
        <Button href="/pricing" variant="ghost">
          {t('See pricing')}
        </Button>
      </PageHero>

      {shot ? (
        <section className="relative overflow-hidden border-b border-line pb-16 pt-12 md:pb-24 md:pt-16" data-testid="service-screen">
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
              {t(shot.caption)}{' '}{t('Each system is designed around the client\'s own process.')}
            </p>
          </div>
        </section>
      ) : null}

      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <Eyebrow>{t('The problem')}</Eyebrow>
            <p className="mt-6 text-2xl font-light leading-snug tracking-tight text-white md:text-[28px]">
              {t(s.problem)}
            </p>
          </div>
          <Card>
            <h2 className="text-2xl font-normal tracking-tight text-white">{t('What it can include')}</h2>
            <ul className="mt-6 space-y-4">
              {s.includes.map((i) => (
                <Check key={i}>{t(i)}</Check>
              ))}
            </ul>
            <h3 className="mt-9 text-[12px] font-medium uppercase tracking-[0.14em] text-dim">
              {t('Connects with')}
            </h3>
            <p className="mt-3 text-[17px] font-light leading-relaxed text-muted">{t(s.integrations)}</p>
          </Card>
        </div>
      </Section>

      {s.combos ? (
        <Section tone="surface">
          <Eyebrow>{t('Common combinations')}</Eyebrow>
          <Heading size="lg" emphasis="and how the data moves between them." className="mt-5">
            {t('Systems that are often subscribed together,')}
          </Heading>
          <div className="mt-14 grid gap-4 sm:grid-cols-2" data-testid="hub-combos">
            {s.combos.map((c) => (
              <Card key={c.name} className="bg-base">
                <h3 className="text-2xl font-normal tracking-tight text-white">{t(c.name)}</h3>
                <p className="mt-3 text-[17px] font-light leading-relaxed text-muted">{t(c.body)}</p>
                <ul className="mt-6 flex flex-wrap gap-2.5">
                  {c.systems.flatMap((slug) => allServices.filter((x) => x.slug === slug)).map((x) => (
                    <li key={x.slug}>
                      <Link
                        href={`/services/${x.slug}`}
                        className="inline-block rounded-full border border-white/20 px-4 py-2 text-[15px] text-white transition-colors hover:border-accent"
                      >
                        {t(x.name)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
          {s.notes ? (
            <ul className="mt-10 space-y-3">
              {s.notes.map((n) => (
                <Check key={n}>{t(n)}</Check>
              ))}
            </ul>
          ) : null}
        </Section>
      ) : null}

      {s.blocks ? (
        <Section tone="surface">
          <Eyebrow>{t('The tools')}</Eyebrow>
          <Heading size="lg" emphasis="and where we use each one." className="mt-5">
            {t('What we build with,')}
          </Heading>
          <div className="mt-14 grid gap-4 sm:grid-cols-2">
            {s.blocks.map((b) => (
              <Card key={b.name} className="bg-base">
                <h3 className="text-2xl font-normal tracking-tight text-white">{t(b.name)}</h3>
                <p className="mt-3 text-[17px] font-light leading-relaxed text-muted">{t(b.body)}</p>
              </Card>
            ))}
          </div>
          {s.notes ? (
            <ul className="mt-10 space-y-3">
              {s.notes.map((n) => (
                <Check key={n}>{t(n)}</Check>
              ))}
            </ul>
          ) : null}
        </Section>
      ) : null}

      {!s.blocks && !s.combos && s.notes ? (
        <Section tone="surface">
          <Eyebrow>{t('Good to know')}</Eyebrow>
          <ul className="mt-8 max-w-4xl space-y-4">
            {s.notes.map((n) => (
              <Check key={n}>{t(n)}</Check>
            ))}
          </ul>
        </Section>
      ) : null}

      <Section tone={s.blocks || s.combos ? 'base' : 'surface'}>
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <Eyebrow>{t('How it is delivered')}</Eyebrow>
            {s.slug === 'software-modernization' || s.slug === 'system-integration' ? (
              <Heading size="lg" emphasis={s.slug === 'system-integration' ? 'of the systems involved.' : 'of the current system.'} className="mt-5">
                {t('Scoped after an assessment')}
              </Heading>
            ) : (
              <Heading size="lg" emphasis="in up to two months." className="mt-5">
                {t('Fixed scope, delivered')}
              </Heading>
            )}
          </div>
          <Lead>{t('Four phases with a gate at each one. After launch the system runs as a monthly subscription.')}</Lead>
        </div>
        <div className="mt-16">
          <MethodSteps />
        </div>
        {['software-modernization', 'system-integration', 'microsoft-solutions'].includes(s.slug) ? null : (
          <BillingBlock
            tone={s.blocks || s.combos ? 'base' : 'surface'}
            className="mt-20 border-t border-line pt-16"
            note={
              s.slug === 'web-apps'
                ? 'A marketing website has no amount per user. It is sold as a one-time project, or as an implementation with a fixed monthly fee for hosting, support and updates.'
                : undefined
            }
          />
        )}
      </Section>

      {s.faqs?.length ? (
        <Section tone={s.blocks || s.combos ? 'surface' : 'base'}>
          <Ld
            data={{
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: s.faqs.map((f) => ({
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
            <Faq items={s.faqs} />
          </div>
        </Section>
      ) : null}

      {articles.length || related.length ? (
        <Section tone={s.blocks || s.combos ? 'base' : 'surface'}>
          {articles.length ? (
            <div data-testid="service-articles">
              <Eyebrow>{t('From the blog')}</Eyebrow>
              <div className="mt-8 grid gap-4 md:grid-cols-3">
                {articles.map((p) => (
                  <PostCard key={p.slug} post={p} />
                ))}
              </div>
            </div>
          ) : null}
          {related.length ? (
            <div className={articles.length ? 'mt-14' : ''}>
              <Eyebrow>{t('Often built together')}</Eyebrow>
              <ul className="mt-6 flex flex-wrap gap-3">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link
                      href={`/services/${r.slug}`}
                      className="inline-block rounded-full border border-white/20 px-5 py-2.5 text-[16px] text-white transition-colors hover:border-accent"
                    >
                      {t(r.name)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </Section>
      ) : null}

      {ownProducts.length ? (
        <Section>
          <div data-testid="service-products">
            <Eyebrow>{t('Ready-made product')}</Eyebrow>
            <Heading size="md" emphasis="there is a product for it." className="mt-5">
              {t('If a standard process fits,')}
            </Heading>
            <ul className="mt-8 flex flex-wrap gap-3">
              {ownProducts.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/products/${p.slug}`}
                    className="inline-block rounded-full border border-white/20 px-5 py-2.5 text-[16px] text-white transition-colors hover:border-accent"
                  >
                    {t(p.name)}: {t(p.category.toLowerCase())}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Section>
      ) : null}

      <CtaBand briefHref={`/contact?service=${s.slug}`} />
    </>
  );
}
