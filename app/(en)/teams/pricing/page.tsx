import type { Metadata } from 'next';
import { cta } from '@/lib/content';
import { engagementTerms, teamLines, teamPricing, teamPricingFaqs } from '@/lib/teams';
import { siteConfig } from '@/lib/site';
import { Ld } from '@/components/JsonLd';
import { Button, Check, Eyebrow, Heading, Section } from '@/components/ui';
import { CtaBand, PageHero } from '@/components/sections';
import { Breadcrumbs, FaqSection } from '@/components/productParts';

import { alternatesFor, t } from '@/lib/i18n/server';
export const metadata: Metadata = {
  title: 'Kadmoon Teams Pricing: Developers, vCISO and AI Agents',
  description:
    'Starting prices for Kadmoon Teams: dedicated developers from $7,900 a month, vCISO from $3,500 a month, SOC 2 readiness from $12,000 and AI agent pilots.',
  alternates: alternatesFor(`/teams/pricing`),
};

const toNumber = (price: string) => Number(price.replace(/[^0-9]/g, ''));

export default function TeamsPricingPage() {
  const all = teamPricing.flatMap((g) => g.items);
  return (
    <>
      <Ld
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'Kadmoon Teams',
          provider: { '@id': `${siteConfig.url}/#business` },
          areaServed: siteConfig.areaServed.map((name) => ({ '@type': 'Country', name })),
          url: `${siteConfig.url}/teams/pricing`,
          offers: {
            '@type': 'AggregateOffer',
            priceCurrency: 'USD',
            lowPrice: Math.min(...all.map((i) => toNumber(i.price))),
            highPrice: Math.max(...all.map((i) => toNumber(i.price))),
            offerCount: all.length,
          },
        }}
      />
      <Breadcrumbs
        items={[
          { name: 'Teams', path: '/teams' },
          { name: 'Pricing', path: '/teams/pricing' },
        ]}
      />
      <PageHero
        eyebrow="Kadmoon Teams · Pricing"
        title={t('Starting prices,')}
        emphasis="final number in one business day."
        lead="Monthly engagements and projects, priced in US dollars. The final number depends on the role, the seniority and the scope, and you get it in writing within one business day of the call."
      >
        <Button href={cta.href}>{t(cta.label)}</Button>
        <Button href="/teams" variant="ghost">
          {t('See Kadmoon Teams')}
        </Button>
      </PageHero>

      {teamPricing.map((g, gi) => {
        const line = teamLines.find((l) => l.key === g.line)!;
        return (
          <Section key={g.line} tone={gi % 2 ? 'surface' : 'base'}>
            <Eyebrow>{t(line.name)}</Eyebrow>
            <p className="mt-4 max-w-2xl text-[17px] font-light text-muted">{t(line.short)}</p>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-testid={`teams-prices-${g.line}`}>
              {g.items.map((i) => (
                <div key={i.name} className="flex flex-col rounded-3xl border border-line bg-raised p-7">
                  <h2 className="text-xl font-normal text-white">{t(i.name)}</h2>
                  <p className="mt-5 text-[14px] uppercase tracking-[0.14em] text-dim">{t('Starting at')}</p>
                  <p className="mt-1 text-5xl font-extralight tracking-[-0.04em] text-white">
                    {t(i.price)}
                    <span className="ml-2 text-[16px] tracking-normal text-dim">{t(i.unit)}</span>
                  </p>
                  <p className="mt-5 text-[16px] font-light leading-snug text-muted">{t(i.body)}</p>
                </div>
              ))}
            </div>
          </Section>
        );
      })}

      <Section>
        <Heading size="md" emphasis="in every monthly engagement." className="max-w-3xl">
          {t('What is included')}
        </Heading>
        <ul className="mt-10 grid max-w-5xl gap-4 md:grid-cols-2">
          {engagementTerms.map((item) => (
            <Check key={item}>{t(item)}</Check>
          ))}
        </ul>
      </Section>

      <FaqSection faqs={teamPricingFaqs} tone="surface" />

      <CtaBand
        title={t('Get the final number for your role or scope.')}
        emphasis="In writing, in one business day."
        body="Book a 30-minute call. We confirm the role or the scope and send the price and start date."
      />
    </>
  );
}
