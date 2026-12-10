import type { Metadata } from 'next';
import { alwaysIncluded, cta, packages, pricingFaqs } from '@/lib/content';
import { siteConfig } from '@/lib/site';
import { Button, Card, Check, Eyebrow, Heading, Lead, Section } from '@/components/ui';
import { CtaBand, Faq, PageHero } from '@/components/sections';

export const metadata: Metadata = {
  title: 'Pricing',
  description:
    'Fixed scope and fixed price for custom software: from $15,000 to $100,000, delivered in up to two months, complete and production-grade, with the code handed over to you.',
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
    body: 'A warranty period on what we delivered, set in the contract. Support and retainer arrangements are available and optional.',
  },
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Fixed scope, fixed price,"
        emphasis="from $15,000 to $100,000."
        lead="Priced by the size of the build, in four packages. Each one is delivered in up to two months, and you own the result."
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
              <p className="mt-6 text-[13px] uppercase tracking-[0.14em] text-dim">Starting at</p>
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
        <p className="mt-6 text-[16px] font-light text-muted">
          Starting prices. Your exact fixed quote is set when we scope the build, before any work
          starts. The largest builds go up to $100,000.
        </p>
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
