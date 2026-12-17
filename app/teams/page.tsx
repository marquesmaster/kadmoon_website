import type { Metadata } from 'next';
import { cta, since } from '@/lib/content';
import { engagementTerms, specialistSecurity, teamPages } from '@/lib/teams';
import { siteConfig } from '@/lib/site';
import { Ld } from '@/components/JsonLd';
import { Button, Card, Check, Eyebrow, Heading, Lead, Section } from '@/components/ui';
import { CtaBand, PageHero } from '@/components/sections';
import { FaqSection } from '@/components/productParts';
import { Placements, TeamLineGrid, TeamStats, TeamSteps } from '@/components/teamsParts';

export const metadata: Metadata = {
  title: 'Kadmoon Teams: Dedicated Developers, vCISO and AI Agents',
  description:
    'Kadmoon Teams: senior developers and AI engineers on your team by the month, vCISO and SOC 2 readiness, and managed AI agents for customer service and intake.',
  alternates: { canonical: `${siteConfig.url}/teams` },
};

const hubFaqs = [
  {
    q: 'How is Kadmoon Teams different from Kadmoon Software?',
    a: 'Kadmoon Software builds a complete system for you at a fixed scope and hands it over. Kadmoon Teams places specialists on your team, runs your security program or manages AI agents, by the month.',
  },
  {
    q: 'How fast can a specialist start?',
    a: 'You get two or three profiles within five business days of the call. The specialist you choose starts within two weeks.',
  },
  {
    q: 'Who directs the work?',
    a: 'You do. Specialists work in your tools, your process and your business hours. Kadmoon handles the contract, payroll, HR and replacement.',
  },
  {
    q: 'Who owns the work?',
    a: 'You do. Every contract includes an NDA and the assignment of intellectual property to you.',
  },
  {
    q: 'What if a specialist is not the right fit?',
    a: 'We replace them at no extra cost. For a new engineer, the first two weeks are a trial period.',
  },
];

export default function TeamsPage() {
  return (
    <>
      <Ld
        data={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'Kadmoon Teams',
          itemListElement: teamPages.map((p, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: p.name,
            url: `${siteConfig.url}/teams/${p.slug}`,
          })),
        }}
      />
      <PageHero
        eyebrow="Kadmoon Teams"
        title="Senior specialists on your team,"
        emphasis="by the month."
        lead="Dedicated developers and AI engineers who join your team, a part-time CISO who owns your security and compliance, and AI agents that answer your calls and chats. You choose every specialist, and we handle the rest."
      >
        <Button href={cta.href}>{cta.label}</Button>
        <Button href="/teams/pricing" variant="ghost">
          See Teams pricing
        </Button>
      </PageHero>

      <Placements />

      <Section>
        <Eyebrow>What we provide</Eyebrow>
        <Heading size="lg" emphasis="one contract, one invoice." className="mt-5 max-w-3xl">
          Three ways to add senior people,
        </Heading>
        <div className="mt-14">
          <TeamLineGrid />
        </div>
      </Section>

      <Section tone="surface">
        <Eyebrow>Proof</Eyebrow>
        <Heading size="lg" emphasis="ready to join your team." className="mt-5 max-w-3xl">
          Specialists with real delivery behind them,
        </Heading>
        <p className="mt-6 text-[17px] text-white">{since}</p>
        <div className="mt-12">
          <TeamStats />
        </div>
      </Section>

      <Section>
        <Eyebrow>How it works</Eyebrow>
        <Heading size="lg" emphasis="you approve every person." className="mt-5 max-w-3xl">
          From the call to the first day,
        </Heading>
        <div className="mt-14">
          <TeamSteps line="talent" />
        </div>
      </Section>

      <Section tone="surface">
        <div className="grid gap-4 lg:grid-cols-2">
          <Card className="bg-base">
            <h2 className="text-2xl font-normal tracking-tight text-white">Every engagement</h2>
            <ul className="mt-6 space-y-4">
              {engagementTerms.map((t) => (
                <Check key={t}>{t}</Check>
              ))}
            </ul>
          </Card>
          <Card className="bg-base">
            <h2 className="text-2xl font-normal tracking-tight text-white">Every specialist works under</h2>
            <ul className="mt-6 space-y-4">
              {specialistSecurity.map((t) => (
                <Check key={t}>{t}</Check>
              ))}
            </ul>
          </Card>
        </div>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <Eyebrow>Need a system built instead?</Eyebrow>
            <Heading size="md" emphasis="at a fixed scope." className="mt-5">
              Kadmoon Software builds complete systems
            </Heading>
            <Lead className="mt-6">
              When you want a CRM, ERP or operations system delivered end to end, the software side of Kadmoon scopes,
              builds and hands it over in up to two months.
            </Lead>
          </div>
          <div className="lg:justify-self-end">
            <Button href="/services" variant="ghost">
              See Kadmoon Software
            </Button>
          </div>
        </div>
      </Section>

      <FaqSection faqs={hubFaqs} tone="surface" />

      <CtaBand
        title="Tell us the role or the problem."
        emphasis="You get profiles or a plan in five business days."
        body="Book a 30-minute call. We confirm the role, the scope and the start date, with no obligation."
        briefHref="/contact"
      />
    </>
  );
}
