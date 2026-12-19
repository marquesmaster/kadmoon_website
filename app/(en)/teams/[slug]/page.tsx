import type { Metadata } from 'next';
import Link from '@/components/Link';
import { notFound } from 'next/navigation';
import { cta } from '@/lib/content';
import { getTeamPage, teamLines, teamPages, teamPagesByLine } from '@/lib/teams';
import { siteConfig } from '@/lib/site';
import { Ld } from '@/components/JsonLd';
import { Button, Card, Check, Eyebrow, Heading, Section } from '@/components/ui';
import { CtaBand, PageHero } from '@/components/sections';
import { Breadcrumbs, FaqSection } from '@/components/productParts';
import { TeamSteps } from '@/components/teamsParts';
import { CompareTable } from '@/components/CompareTable';
import { PostCard } from '@/components/BlogExplorer';
import { getAllPostMeta } from '@/lib/blog';
import { teamExtras } from '@/lib/teams-extras';

import { alternatesFor, t } from '@/lib/i18n/server';
export function generateStaticParams() {
  return teamPages.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getTeamPage(params.slug);
  if (!p) return {};
  return {
    title: p.metaTitle,
    description: p.metaDescription,
    alternates: alternatesFor(`/teams/${p.slug}`),
  };
}

export default function TeamPage({ params }: { params: { slug: string } }) {
  const p = getTeamPage(params.slug);
  if (!p) notFound();
  const line = teamLines.find((l) => l.key === p.line)!;
  const siblings = teamPagesByLine(p.line).filter((x) => x.slug !== p.slug);
  const extra = teamExtras[p.slug];
  const posts = getAllPostMeta();
  const articles = (extra?.articles ?? []).flatMap((slug) => posts.filter((x) => x.slug === slug));
  const faqs = [...p.faqs, ...(extra?.faqs ?? [])];
  // Alternate base and surface bands down the page. The hero section is band 0.
  const tone = (i: number) => (i % 2 ? 'surface' : 'base') as 'base' | 'surface';
  const nSections = extra?.sections.length ?? 0;
  const tableBand = 1 + nSections;
  const stepsBand = tableBand + (extra?.table ? 1 : 0);
  const faqBand = stepsBand + 1;
  const articlesBand = faqBand + 1;
  const siblingsBand = articlesBand + (articles.length ? 1 : 0);

  return (
    <>
      <Ld
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: p.metaTitle,
          description: p.metaDescription,
          provider: { '@id': `${siteConfig.url}/#business` },
          areaServed: siteConfig.areaServed.map((name) => ({ '@type': 'Country', name })),
          url: `${siteConfig.url}/teams/${p.slug}`,
        }}
      />
      <Breadcrumbs
        items={[
          { name: 'Teams', path: '/teams' },
          { name: p.name, path: `/teams/${p.slug}` },
        ]}
      />

      <PageHero eyebrow={`Kadmoon Teams · ${line.name}`} title={t(p.headline)} emphasis={p.emphasis} lead={p.lead}>
        <Button href={cta.href}>{t(cta.label)}</Button>
        <Button href="/teams/pricing" variant="ghost">
          {t('See Teams pricing')}
        </Button>
      </PageHero>

      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <Eyebrow>{t('The problem')}</Eyebrow>
            <p className="mt-6 text-2xl font-light leading-snug tracking-tight text-white md:text-[28px]">{t(p.problem)}</p>
            <h2 className="mt-12 text-[12px] font-medium uppercase tracking-[0.14em] text-dim">{t('A good fit when')}</h2>
            <ul className="mt-5 space-y-3.5">
              {p.fit.map((f) => (
                <Check key={f}>{t(f)}</Check>
              ))}
            </ul>
          </div>
          <Card>
            <h2 className="text-2xl font-normal tracking-tight text-white">{t('What it includes')}</h2>
            <ul className="mt-6 space-y-4">
              {p.includes.map((i) => (
                <Check key={i}>{t(i)}</Check>
              ))}
            </ul>
          </Card>
        </div>
      </Section>

      {extra?.sections.map((sec, i) => (
        <Section key={sec.title} tone={tone(1 + i)}>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]" data-testid="team-section">
            <div>
              <Heading size="md" emphasis={sec.emphasis} className="max-w-xl">
                {t(sec.emphasis ? `${sec.title},` : sec.title)}
              </Heading>
            </div>
            <div>
              <p className="text-[18px] font-light leading-relaxed text-muted">{t(sec.body)}</p>
              {sec.bullets ? (
                <ul className="mt-7 space-y-3.5">
                  {sec.bullets.map((b) => (
                    <Check key={b}>{t(b)}</Check>
                  ))}
                </ul>
              ) : null}
            </div>
          </div>
        </Section>
      ))}

      {extra?.table ? (
        <Section tone={tone(tableBand)}>
          <Heading size="md" className="max-w-3xl">
            {t(extra.table.title)}
          </Heading>
          <div className="mt-10">
            <CompareTable columns={extra.table.columns} rows={extra.table.rows} testId="team-table" />
          </div>
        </Section>
      ) : null}

      <Section tone={tone(stepsBand)}>
        <Eyebrow>{t('How it works')}</Eyebrow>
        <Heading size="lg" emphasis="with your approval at each step." className="mt-5 max-w-3xl">
          {t('Four steps,')}
        </Heading>
        <div className="mt-14">
          <TeamSteps line={p.line} />
        </div>
      </Section>

      <FaqSection faqs={faqs} tone={tone(faqBand)} />

      {articles.length ? (
        <Section tone={tone(articlesBand)}>
          <Eyebrow>{t('From the blog')}</Eyebrow>
          <div className="mt-8 grid gap-4 md:grid-cols-3" data-testid="team-articles">
            {articles.map((a) => (
              <PostCard key={a.slug} post={a} />
            ))}
          </div>
        </Section>
      ) : null}

      {siblings.length ? (
        <Section tone={tone(siblingsBand)}>
          <Eyebrow>{t('More in')}{' '}{t(line.name.toLowerCase())}</Eyebrow>
          <ul className="mt-6 flex flex-wrap gap-3" data-testid="team-siblings">
            {siblings.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/teams/${s.slug}`}
                  className="inline-block rounded-full border border-white/20 px-5 py-2.5 text-[16px] text-white transition-colors hover:border-accent"
                >
                  {t(s.name)}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/teams"
                className="inline-block rounded-full border border-white/20 px-5 py-2.5 text-[16px] text-accent-soft transition-colors hover:border-accent"
              >
                {t('All of Kadmoon Teams')}
              </Link>
            </li>
          </ul>
        </Section>
      ) : null}

      <CtaBand
        title={t('Tell us the role or the problem.')}
        emphasis="You get profiles or a plan in five business days."
        body="Book a 30-minute call. We confirm the role, the scope and the start date, with no obligation."
        briefHref={`/contact?service=${p.slug}`}
      />
    </>
  );
}
