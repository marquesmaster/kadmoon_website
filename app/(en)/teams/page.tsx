import type { Metadata } from 'next';
import Link from '@/components/Link';
import { cta, since } from '@/lib/content';
import { engagementTerms, specialistSecurity, teamPages, teamStats } from '@/lib/teams';
import {
  audiences,
  comparison,
  disciplines,
  engagementModels,
  hubArticles,
  hubFaqs,
  hubMeta,
  timeline,
  vetting,
} from '@/lib/teams-hub';
import { getAllPostMeta } from '@/lib/blog';
import { siteConfig } from '@/lib/site';
import { Ld } from '@/components/JsonLd';
import { Button, Card, Check, Container, Eyebrow, Heading, Lead, Section } from '@/components/ui';
import { CtaBand } from '@/components/sections';
import { FaqSection } from '@/components/productParts';
import { PostCard } from '@/components/BlogExplorer';
import { Placements, TeamLineGrid } from '@/components/teamsParts';
import { TeamsShortlist } from '@/components/TeamsShortlist';
import { CompareTable } from '@/components/CompareTable';

import { alternatesFor, t } from '@/lib/i18n/server';
export const metadata: Metadata = {
  title: { absolute: hubMeta.title },
  description: hubMeta.description,
  alternates: alternatesFor(`/teams`),
};

export default function TeamsPage() {
  const posts = getAllPostMeta();
  const articles = hubArticles.flatMap((slug) => posts.filter((p) => p.slug === slug));

  return (
    <>
      <Ld
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'Kadmoon Teams',
          serviceType: 'Technical staffing and IT staff augmentation',
          description: hubMeta.description,
          provider: { '@id': `${siteConfig.url}/#business` },
          areaServed: siteConfig.areaServed.map((name) => ({ '@type': 'Country', name })),
          url: `${siteConfig.url}/teams`,
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'Kadmoon Teams services',
            itemListElement: teamPages.map((p) => ({
              '@type': 'Offer',
              itemOffered: { '@type': 'Service', name: p.name, url: `${siteConfig.url}/teams/${p.slug}` },
            })),
          },
        }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="pointer-events-none absolute inset-0 bg-dots opacity-60" aria-hidden />
        <div className="pointer-events-none absolute inset-0 glow-hero" aria-hidden />
        <Container className="relative grid gap-14 py-20 md:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <div className="rise">
              <Eyebrow>{t('Kadmoon Teams · Tech staffing agency')}</Eyebrow>
            </div>
            <Heading as="h1" size="lg" emphasis="by the month." className="rise rise-1 mt-5">
              {t('A tech staffing agency for senior engineers, security leads and AI,')}
            </Heading>
            <Lead className="rise rise-2 mt-7 max-w-xl">
              {t('Kadmoon Teams works with companies in the United States and Canada. We place senior software and AI engineers on your team, run your security and compliance with a part-time CISO, and manage AI agents that answer your calls and chats. You interview every specialist. We handle the contract, payroll and replacement.')}
            </Lead>
            <div className="rise rise-3 mt-9 flex flex-wrap gap-4">
              <Button href={cta.href}>{t(cta.label)}</Button>
              <Button href="/teams/pricing" variant="ghost">
                {t('See Teams pricing')}
              </Button>
            </div>
            <dl className="rise rise-3 mt-12 grid max-w-xl grid-cols-3 gap-6 border-t border-line pt-8" data-testid="teams-hero-stats">
              {[
                { v: teamStats[0].value, l: 'senior specialists and experts' },
                { v: '5 days', l: 'to the first profiles' },
                { v: '2 weeks', l: 'to the first day' },
              ].map((s) => (
                <div key={s.l}>
                  <dt className="sr-only">{t(s.l)}</dt>
                  <dd className="whitespace-nowrap text-[28px] font-extralight tracking-[-0.04em] text-white sm:text-5xl">{t(s.v)}</dd>
                  <dd className="mt-1 text-[14px] font-light leading-snug text-muted">{t(s.l)}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="rise rise-2">
            <TeamsShortlist />
            <p className="mt-4 text-center text-[13px] font-light text-dim">
              {t('Example of a shortlist. Profiles are fictional; real ones come after your role brief.')}
            </p>
          </div>
        </Container>
      </section>

      <Placements />

      {/* What we staff */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Eyebrow>{t('What we staff')}</Eyebrow>
            <Heading size="lg" emphasis="in five disciplines." className="mt-5">
              {t('Technical staffing')}
            </Heading>
            <Lead className="mt-6">
              {t('Every role is filled by a senior specialist who passed a technical interview with a senior engineer of the same discipline before you see the profile.')}
            </Lead>
          </div>
          <div className="grid gap-4 sm:grid-cols-2" data-testid="teams-disciplines">
            {disciplines.map((d) => (
              <Link
                key={d.name}
                href={d.href}
                className="lift group rounded-3xl border border-line bg-surface p-6 hover:!border-accent/60 hover:bg-raised"
              >
                <h3 className="text-xl font-normal text-white group-hover:text-accent-soft">{t(d.name)}</h3>
                <ul className="mt-4 space-y-2">
                  {d.roles.map((r) => (
                    <li key={r} className="text-[15px] font-light leading-snug text-muted">
                      {t(r)}
                    </li>
                  ))}
                </ul>
              </Link>
            ))}
          </div>
        </div>
      </Section>

      {/* Services */}
      <Section tone="surface">
        <Eyebrow>{t('Services')}</Eyebrow>
        <Heading size="lg" emphasis="one contract, one invoice." className="mt-5 max-w-3xl">
          {t('Three ways to add senior people,')}
        </Heading>
        <div className="mt-14">
          <TeamLineGrid />
        </div>
      </Section>

      {/* Engagement models */}
      <Section>
        <Eyebrow>{t('Engagement models')}</Eyebrow>
        <Heading size="lg" emphasis="from one engineer to a squad." className="mt-5 max-w-3xl">
          {t('A dedicated development team, or a single hire,')}
        </Heading>
        <Lead className="mt-6 max-w-3xl">
          {t('Pick the model that fits the need. You can move between them by the month as the work changes.')}
        </Lead>
        <div className="mt-12">
          <CompareTable columns={engagementModels.columns} rows={engagementModels.rows} testId="teams-models" />
        </div>
      </Section>

      {/* Timeline */}
      <Section tone="surface">
        <Eyebrow>{t('How it works')}</Eyebrow>
        <Heading size="lg" emphasis="in about two weeks." className="mt-5 max-w-3xl">
          {t('From the first call to the first day,')}
        </Heading>
        <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-testid="teams-timeline">
          {timeline.map((step, i) => (
            <li key={step.day} className="relative rounded-3xl border border-line bg-base p-6">
              <div className="flex items-center justify-between">
                <span className="text-[13px] uppercase tracking-[0.14em] text-accent-soft">{t(step.day)}</span>
                <span className="text-[13px] text-dim">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3 className="mt-4 text-xl font-normal text-white">{t(step.name)}</h3>
              <p className="mt-2 text-[16px] font-light leading-relaxed text-muted">{t(step.body)}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Comparison */}
      <Section>
        <Eyebrow>{t('Compared')}</Eyebrow>
        <Heading size="lg" emphasis="and why companies use it." className="mt-5 max-w-3xl">
          {t('Staff augmentation vs hiring,')}
        </Heading>
        <div className="mt-12">
          <CompareTable columns={comparison.columns} rows={comparison.rows} highlightLast testId="teams-compare" />
        </div>
      </Section>

      {/* Vetting and security */}
      <Section tone="surface">
        <div className="grid gap-4 lg:grid-cols-3">
          <Card className="bg-base">
            <h2 className="text-2xl font-normal tracking-tight text-white">{t('Before you see a profile')}</h2>
            <ul className="mt-6 space-y-4">
              {vetting.map((item) => (
                <Check key={item}>{t(item)}</Check>
              ))}
            </ul>
          </Card>
          <Card className="bg-base">
            <h2 className="text-2xl font-normal tracking-tight text-white">{t('Every specialist works under')}</h2>
            <ul className="mt-6 space-y-4">
              {specialistSecurity.map((item) => (
                <Check key={item}>{t(item)}</Check>
              ))}
            </ul>
          </Card>
          <Card className="bg-base">
            <h2 className="text-2xl font-normal tracking-tight text-white">{t('Every engagement')}</h2>
            <ul className="mt-6 space-y-4">
              {engagementTerms.map((item) => (
                <Check key={item}>{t(item)}</Check>
              ))}
            </ul>
          </Card>
        </div>
      </Section>

      {/* Proof */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <Eyebrow>{t('Proof')}</Eyebrow>
            <Heading size="lg" emphasis="ready to join your team." className="mt-5">
              {t('Specialists with real delivery behind them,')}
            </Heading>
            <p className="mt-6 text-[17px] text-white">{t(since)}</p>
          </div>
          <div className="grid grid-cols-3 overflow-hidden rounded-3xl border border-line">
            {teamStats.map((s, i) => (
              <div key={s.label} className="border-r border-line p-5 last:border-r-0 sm:p-7">
                <p className={`text-[34px] font-extralight tracking-[-0.05em] sm:text-5xl ${i === 0 ? 'text-accent-soft' : 'text-white'}`}>
                  {t(s.value)}
                </p>
                <p className="mt-3 text-[15px] leading-snug text-white">{t(s.label)}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Who we work with */}
      <Section tone="surface">
        <Eyebrow>{t('Who we work with')}</Eyebrow>
        <Heading size="lg" emphasis="that need senior people now." className="mt-5 max-w-3xl">
          {t('Companies,')}
        </Heading>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5" data-testid="teams-audiences">
          {audiences.map((a) => (
            <div key={a.name} className="rounded-3xl border border-line bg-base p-6">
              <h3 className="text-lg font-normal leading-snug text-white">{t(a.name)}</h3>
              <p className="mt-3 text-[15px] font-light leading-relaxed text-muted">{t(a.body)}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Articles */}
      {articles.length ? (
        <Section>
          <Eyebrow>{t('Guides')}</Eyebrow>
          <Heading size="lg" emphasis="before you decide." className="mt-5 max-w-3xl">
            {t('What to know,')}
          </Heading>
          <div className="mt-12 grid gap-4 md:grid-cols-3" data-testid="teams-articles">
            {articles.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </Section>
      ) : null}

      {/* Software cross-link */}
      <Section tone="surface">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <Eyebrow>{t('Need a system built instead?')}</Eyebrow>
            <Heading size="md" emphasis="at a fixed scope." className="mt-5">
              {t('Kadmoon Software builds complete systems')}
            </Heading>
            <Lead className="mt-6">
              {t('When you want a CRM, ERP or operations system delivered end to end, the software side of Kadmoon scopes, builds and hands it over in up to two months.')}
            </Lead>
          </div>
          <div className="lg:justify-self-end">
            <Button href="/services" variant="ghost">
              {t('See Kadmoon Software')}
            </Button>
          </div>
        </div>
      </Section>

      <FaqSection faqs={hubFaqs} />

      <CtaBand
        title={t('Tell us the role or the problem.')}
        emphasis="You get profiles or a plan in five business days."
        body="Book a 30-minute call. We confirm the role, the scope and the start date, with no obligation."
        briefHref="/contact"
      />
    </>
  );
}
