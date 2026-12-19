import type { Metadata } from 'next';
import { alwaysIncluded, cta, implementationScope, notIncluded, priceParts, pricingFaqs, subscriptionPlans, subscriptionScope, websiteModels } from '@/lib/content';
import { siteConfig } from '@/lib/site';
import { Button, Card, Check, Eyebrow, Heading, Lead, Section } from '@/components/ui';
import { CtaBand, Faq, PageHero } from '@/components/sections';
import { Ld } from '@/components/JsonLd';

export const metadata: Metadata = {
  title: 'Pricing',
  description:
    'How Kadmoon prices custom software: an implementation fee paid once, then a monthly subscription per system and per active user, with hosting and support.',
  alternates: { canonical: `${siteConfig.url}/pricing` },
};

const support = [
  {
    title: 'During the implementation',
    body: 'A working version to look at every week, and a gate you sign off at each step. You have one senior point of contact throughout.',
  },
  {
    title: 'At launch',
    body: 'We launch the system on infrastructure Kadmoon runs and walk your team through how it works. The subscription starts when the system goes live.',
  },
  {
    title: 'Every month',
    body: 'Kadmoon hosts, monitors and updates the system, and answers your team within the response times set in the contract.',
  },
];

const drivers = [
  {
    title: 'Systems and modules',
    body: 'Which systems you subscribe to and how many modules, screens and workflows each one has. Each system has its own monthly base.',
  },
  {
    title: 'Integrations',
    body: 'Each system the build exchanges data with, such as accounting, e-commerce or Microsoft 365, is scoped and priced as its own item.',
  },
  {
    title: 'Data migration',
    body: 'Moving records out of an old tool or spreadsheets, with the cleaning and validation that the data needs before launch.',
  },
  {
    title: 'Number of users',
    body: 'The monthly fee has an amount per active user, so the number of people who use the system sets part of the invoice.',
  },
];

const quoteSteps = [
  {
    title: 'A 30-minute call',
    body: 'You describe what the business needs. We ask about users, current tools, integrations and data.',
  },
  {
    title: 'Scoped plan and proposal',
    body: 'Within one business day you receive the scope in writing, the implementation fee, the monthly base of each system and the amount per user.',
  },
  {
    title: 'Agreement before work starts',
    body: 'Scope, implementation fee and monthly fee go into the contract. Anything you add later is described and priced as a separate change that you decide on.',
  },
];

export default function PricingPage() {
  return (
    <>
      <Ld
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: pricingFaqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        }}
      />
      <PageHero
        eyebrow="Pricing"
        title="One implementation, then a monthly subscription,"
        emphasis="per system and per active user."
        lead="Each system is implemented once and then runs as a subscription, hosted and operated by Kadmoon. Subscribe to one system or combine several. The amounts are set in your proposal."
      >
        <Button href={cta.href}>{cta.label}</Button>
      </PageHero>

      <Section>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4" data-testid="subscription-plans">
          {subscriptionPlans.map((p) => (
            <div
              key={p.name}
              className={`flex flex-col rounded-3xl border p-7 ${
                p.featured ? 'border-accent bg-raised' : 'border-line bg-surface'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-xl font-normal text-white">{p.name}</h2>
                {p.featured ? (
                  <span className="shrink-0 whitespace-nowrap rounded-full bg-accent px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-white">
                    Combined
                  </span>
                ) : null}
              </div>
              <p className="mt-4 text-[16px] font-light leading-snug text-muted">{p.summary}</p>
              <p className="mt-6 text-[13px] uppercase tracking-[0.14em] text-dim">Billing</p>
              <p className="mt-1 text-[17px] font-light leading-snug text-white">Implementation, paid once</p>
              <p className="mt-1 text-[17px] font-light leading-snug text-white">{p.billing}</p>
              <ul className="mt-6 space-y-3 border-t border-line pt-6">
                {p.includes.map((i) => (
                  <Check key={i}>{i}</Check>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-4 flex flex-col gap-6 rounded-3xl border border-line bg-surface p-7 md:flex-row md:items-center md:justify-between" data-testid="custom-package">
          <div>
            <h2 className="text-xl font-normal text-white">Any other system</h2>
            <p className="mt-2 max-w-2xl text-[16px] font-light leading-snug text-muted">
              Work orders, logistics, orders, purchasing, assets, projects, portals, finance, HR,
              contracts and service desk follow the same model: an implementation fee, then a
              monthly base for the system plus each active user.
            </p>
          </div>
          <Button href={cta.href}>{cta.label}</Button>
        </div>
        <div className="mt-4 rounded-3xl border border-line bg-surface p-7" data-testid="website-models">
          <h2 className="text-xl font-normal text-white">Website</h2>
          <p className="mt-2 max-w-2xl text-[16px] font-light leading-snug text-muted">
            A complete marketing website, in one of two models. Neither has an amount per user.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {websiteModels.map((m) => (
              <div key={m.title} className="rounded-2xl border border-line bg-base p-6">
                <h3 className="text-[18px] font-normal text-white">{m.title}</h3>
                <p className="mt-2 text-[16px] font-light leading-relaxed text-muted">{m.body}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="mt-6 text-[16px] font-light text-muted">
          Each system can be subscribed to on its own or together with others in a{' '}
          <a href="/services/solutions-hub" className="text-white underline decoration-accent underline-offset-4">
            solutions hub
          </a>
          . Microsoft 365
          solutions are built in your own tenant: an implementation fee, then a monthly subscription
          for support and evolution. Modernizing a legacy
          system and integrating systems already in place are scoped and priced separately, after an
          assessment.
        </p>
      </Section>

      <Section tone="surface">
        <Eyebrow>How the price is built</Eyebrow>
        <Heading size="md" emphasis="in every proposal." className="mt-5">
          Three parts,
        </Heading>
        <div className="mt-10 grid gap-4 md:grid-cols-3" data-testid="price-parts">
          {priceParts.map((p) => (
            <Card key={p.title} className="bg-base">
              <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-dim">{p.when}</p>
              <h3 className="mt-3 text-xl font-normal text-white">{p.title}</h3>
              <p className="mt-2 text-[17px] font-light leading-relaxed text-muted">{p.body}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section>
        <Eyebrow>What the implementation covers</Eyebrow>
        <Heading size="md" emphasis="from scope to launch." className="mt-5">
          Paid once,
        </Heading>
        <Lead className="mt-5 max-w-3xl">
          The exact list for your system is written in the scope you approve before the work starts.
        </Lead>
        <div className="mt-10 grid gap-4 md:grid-cols-3" data-testid="package-scope">
          {implementationScope.map((g) => (
            <Card key={g.title}>
              <h3 className="text-xl font-normal text-white">{g.title}</h3>
              <ul className="mt-5 space-y-3">
                {g.items.map((i) => (
                  <Check key={i}>{i}</Check>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </Section>

      <Section tone="surface">
        <Eyebrow>What the subscription covers</Eyebrow>
        <Heading size="md" emphasis="in one invoice." className="mt-5">
          Every month,
        </Heading>
        <Lead className="mt-5 max-w-3xl">
          Kadmoon hosts and licenses the system. You pay for its use, and the data in it is yours.
        </Lead>
        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4" data-testid="monthly-plans">
          {subscriptionScope.map((g) => (
            <Card key={g.title} className="bg-base">
              <h3 className="text-xl font-normal text-white">{g.title}</h3>
              <ul className="mt-5 space-y-3">
                {g.items.map((i) => (
                  <Check key={i}>{i}</Check>
                ))}
              </ul>
            </Card>
          ))}
          <Card className="bg-base">
            <h3 className="text-xl font-normal text-white">Not included</h3>
            <ul className="mt-5 space-y-3 text-[17px] font-light leading-relaxed text-muted" data-testid="not-included">
              {notIncluded.map((i) => (
                <li key={i} className="flex gap-3">
                  <span className="mt-[13px] h-px w-3 shrink-0 bg-dim" aria-hidden />
                  <span>{i}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </Section>

      <Section>
        <Eyebrow>What sets the price</Eyebrow>
        <Heading size="md" emphasis="in the written scope." className="mt-5">
          Four factors, each one
        </Heading>
        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4" data-testid="price-drivers">
          {drivers.map((d) => (
            <Card key={d.title}>
              <h3 className="text-xl font-normal text-white">{d.title}</h3>
              <p className="mt-2 text-[17px] font-light leading-relaxed text-muted">{d.body}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section tone="surface">
        <Eyebrow>How the proposal works</Eyebrow>
        <Heading size="md" emphasis="in one business day." className="mt-5">
          From the first call to a proposal
        </Heading>
        <ol className="mt-10 grid gap-4 md:grid-cols-3">
          {quoteSteps.map((q, i) => (
            <li key={q.title} className="rounded-3xl border border-line bg-base p-7">
              <p className="text-[13px] uppercase tracking-[0.14em] text-accent-soft">Step {i + 1}</p>
              <h3 className="mt-3 text-xl font-normal text-white">{q.title}</h3>
              <p className="mt-2 text-[17px] font-light leading-relaxed text-muted">{q.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <Eyebrow>Always included</Eyebrow>
            <Heading size="md" emphasis="whatever the system." className="mt-5">
              Every subscription,
            </Heading>
            <ul className="mt-9 space-y-4">
              {alwaysIncluded.map((i) => (
                <Check key={i}>{i}</Check>
              ))}
            </ul>
          </div>
          <div className="space-y-4">
            {support.map((s) => (
              <Card key={s.title}>
                <h3 className="text-xl font-normal text-white">{s.title}</h3>
                <p className="mt-2 text-[17px] font-light leading-relaxed text-muted">{s.body}</p>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="surface">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Eyebrow>Pricing questions</Eyebrow>
            <Heading size="md" className="mt-5">
              What buyers ask first
            </Heading>
            <Lead className="mt-5">The price depends on the systems you subscribe to, the integrations, the data to migrate and the number of users.</Lead>
          </div>
          <Faq items={pricingFaqs} />
        </div>
      </Section>

      <CtaBand title="Get a proposal this week." emphasis="Scoped in one business day." body="Tell us which system you need. Within one business day you get a scoped plan, the implementation fee and the monthly fee, with no obligation." />
    </>
  );
}
