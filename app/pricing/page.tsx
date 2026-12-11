import type { Metadata } from 'next';
import { alwaysIncluded, cta, monthlyPlans, notIncluded, packageScope, packages, pricingFaqs } from '@/lib/content';
import { siteConfig } from '@/lib/site';
import { Button, Card, Check, Eyebrow, Heading, Lead, Section } from '@/components/ui';
import { CtaBand, Faq, PageHero } from '@/components/sections';
import { Ld } from '@/components/JsonLd';

export const metadata: Metadata = {
  title: 'Pricing',
  description:
    'Fixed scope and fixed price for custom software: from $15,000 to $100,000, delivered in up to two months, with the code handed over to you.',
  alternates: { canonical: `${siteConfig.url}/pricing` },
};

const support = [
  {
    title: 'During the build',
    body: 'A working version to look at every week, and a gate you sign off at each step. You have one senior point of contact throughout.',
  },
  {
    title: 'At launch',
    body: 'We deploy the system in your own environment, hand over the full source code and the documentation, and walk your team through how it runs.',
  },
  {
    title: 'After launch',
    body: 'A warranty period on what we delivered, set in the contract. Monthly plans for hosting and support are available, optional and quoted separately.',
  },
];

const drivers = [
  {
    title: 'Size of the build',
    body: 'The number of modules, screens and workflows. One tool for one team is a smaller build than a system that runs a core part of the business.',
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
    title: 'Design',
    body: 'How custom the interface is: your visual identity applied to the system, or screens designed specifically for your team.',
  },
];

const quoteSteps = [
  {
    title: 'A 30-minute call',
    body: 'You describe what the business needs. We ask about users, current tools, integrations and data.',
  },
  {
    title: 'Scoped plan and fixed quote',
    body: 'Within one business day you receive the scope in writing, the package it falls in and one price for all of it.',
  },
  {
    title: 'Agreement before work starts',
    body: 'Scope and price go into the contract. Anything you add later is described and priced as a separate change that you decide on.',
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
        title="Fixed scope, fixed price,"
        emphasis="from $15,000 to $100,000."
        lead="Priced by the size of the build, in four packages, with a custom quote for larger builds. You own the result."
      >
        <Button href={cta.href}>{cta.label}</Button>
      </PageHero>

      <Section>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {packages.map((p) => (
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
                    Most chosen
                  </span>
                ) : null}
              </div>
              <p className="mt-6 text-[13px] uppercase tracking-[0.14em] text-dim">Fixed price</p>
              <p className="mt-1 text-5xl font-extralight tracking-[-0.04em] text-white">{p.price}</p>
              <p className="mt-4 text-[16px] font-light leading-snug text-muted">{p.summary}</p>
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
            <h2 className="text-xl font-normal text-white">Custom</h2>
            <p className="mt-2 max-w-2xl text-[16px] font-light leading-snug text-muted">
              For a scope larger than the $100,000 package: more modules, more integrations or several
              business units. Scoped and quoted individually.
            </p>
          </div>
          <Button href={cta.href}>{cta.label}</Button>
        </div>
        <p className="mt-6 text-[16px] font-light text-muted">
          Each package has its own scope and its own price. The package your build falls in is set
          when we scope it, before any work starts. Fixed prices apply to new systems,
          including a new system that replaces an old one and migrates its data. Modernizing a legacy
          system, integrating systems already in place and support after launch are scoped and priced
          separately.
        </p>
      </Section>

      <Section tone="surface">
        <Eyebrow>What the fixed price covers</Eyebrow>
        <Heading size="md" emphasis="from scope to handover." className="mt-5">
          Included in every package,
        </Heading>
        <Lead className="mt-5 max-w-3xl">
          The packages differ in how much is built. What is done for each build is the same, and the
          exact list for your project is written in the scope you approve.
        </Lead>
        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3" data-testid="package-scope">
          {packageScope.map((g) => (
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
        <Eyebrow>After launch</Eyebrow>
        <Heading size="md" emphasis="both optional." className="mt-5">
          Two monthly plans,
        </Heading>
        <Lead className="mt-5 max-w-3xl">
          The system is yours and runs without a subscription in your own cloud account. If you
          prefer that we run it or keep improving it, these plans are billed monthly and quoted for
          your system.
        </Lead>
        <div className="mt-10 grid gap-4 md:grid-cols-2" data-testid="monthly-plans">
          {monthlyPlans.map((p) => (
            <Card key={p.title}>
              <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-dim">Optional, billed monthly</p>
              <h3 className="mt-3 text-xl font-normal text-white">{p.title}</h3>
              <p className="mt-3 text-[17px] font-light leading-relaxed text-muted">{p.body}</p>
              <ul className="mt-5 space-y-3">
                {p.items.map((i) => (
                  <Check key={i}>{i}</Check>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </Section>

      <Section tone="surface">
        <Eyebrow>What sets the price</Eyebrow>
        <Heading size="md" emphasis="in the written scope." className="mt-5">
          Four factors, each one
        </Heading>
        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4" data-testid="price-drivers">
          {drivers.map((d) => (
            <Card key={d.title} className="bg-base">
              <h3 className="text-xl font-normal text-white">{d.title}</h3>
              <p className="mt-2 text-[17px] font-light leading-relaxed text-muted">{d.body}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section>
        <Eyebrow>How the quote works</Eyebrow>
        <Heading size="md" emphasis="in one business day." className="mt-5">
          From the first call to a fixed quote
        </Heading>
        <ol className="mt-10 grid gap-4 md:grid-cols-3">
          {quoteSteps.map((q, i) => (
            <li key={q.title} className="rounded-3xl border border-line bg-surface p-7">
              <p className="text-[13px] uppercase tracking-[0.14em] text-accent-soft">Step {i + 1}</p>
              <h3 className="mt-3 text-xl font-normal text-white">{q.title}</h3>
              <p className="mt-2 text-[17px] font-light leading-relaxed text-muted">{q.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="surface">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <Eyebrow>Always included</Eyebrow>
            <Heading size="md" emphasis="whatever the size." className="mt-5">
              Every project,
            </Heading>
            <ul className="mt-9 space-y-4">
              {alwaysIncluded.map((i) => (
                <Check key={i}>{i}</Check>
              ))}
            </ul>
          </div>
          <div className="space-y-4">
            {support.map((s) => (
              <Card key={s.title} className="bg-base">
                <h3 className="text-xl font-normal text-white">{s.title}</h3>
                <p className="mt-2 text-[17px] font-light leading-relaxed text-muted">{s.body}</p>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Eyebrow>Pricing questions</Eyebrow>
            <Heading size="md" className="mt-5">
              What buyers ask first
            </Heading>
            <Lead className="mt-5">The price depends on how much we build, how many systems it integrates with, whether data is migrated, and how custom the design is.</Lead>
          </div>
          <Faq items={pricingFaqs} />
        </div>
      </Section>

      <CtaBand title="Get a fixed quote this week." emphasis="Scoped in one business day." body="Tell us what you need built. Within one business day you get a scoped plan and a fixed quote, with no obligation." />
    </>
  );
}
