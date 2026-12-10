import type { Metadata } from 'next';
import { cta, method } from '@/lib/content';
import { siteConfig } from '@/lib/site';
import { Button, Card, Eyebrow, Heading, Lead, Section } from '@/components/ui';
import { CtaBand, PageHero } from '@/components/sections';

export const metadata: Metadata = {
  title: 'Method',
  description:
    'How Kadmoon ships custom software in up to two months: scope and fixed price in days, a design approved before build, AI-accelerated engineering reviewed by senior specialists, and launch in your environment.',
  alternates: { canonical: `${siteConfig.url}/method` },
};

const principles = [
  {
    title: 'Fixed scope, fixed price',
    body: 'From $15,000 to $100,000. A clear build and a clear number, agreed before we start.',
  },
  {
    title: 'A senior team with AI',
    body: 'Specialists with 10+ years in IT, with advanced AI as part of the daily work. The people who scope it ship it.',
  },
  {
    title: 'Human review at every step',
    body: 'AI does the heavy lifting on the proven base. A senior engineer reviews each step and is accountable for it.',
  },
  {
    title: 'Yours to own',
    body: 'Up to two months from first call to live, in your environment, with the code and documentation handed over.',
  },
];

export default function MethodPage() {
  return (
    <>
      <PageHero
        eyebrow="Method"
        title="From first call to launch"
        emphasis="in four phases, with a gate at each one."
        lead="You know the scope, the price, and the date before we begin. At every gate you see the work and decide whether it moves forward."
      >
        <Button href={cta.href}>{cta.label}</Button>
      </PageHero>

      <Section>
        <ol className="space-y-4">
          {method.map((m) => (
            <li
              key={m.n}
              className="grid gap-6 rounded-3xl border border-line bg-surface p-7 md:grid-cols-[auto_1fr_0.8fr] md:items-center md:gap-10 md:p-10"
            >
              <span className="text-7xl font-extralight tracking-[-0.05em] text-accent-soft">{m.n}</span>
              <div>
                <h2 className="text-3xl font-normal tracking-tight text-white">{m.name}</h2>
                <p className="mt-3 text-[17px] font-light leading-relaxed text-muted">{m.body}</p>
              </div>
              <p className="rounded-2xl border border-line bg-base p-5 text-[16px] text-white">
                <span className="block text-[12px] font-medium uppercase tracking-[0.14em] text-accent-soft">
                  Gate
                </span>
                <span className="mt-2 block font-light">{m.gate}</span>
              </p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="surface">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <Eyebrow>How we work</Eyebrow>
            <Heading size="lg" emphasis="on every project." className="mt-5">
              The same rules
            </Heading>
          </div>
          <Lead>These apply to every build, whatever the size or the service line.</Lead>
        </div>
        <div className="mt-14 grid gap-4 sm:grid-cols-2">
          {principles.map((p) => (
            <Card key={p.title} className="bg-base">
              <h3 className="text-2xl font-normal tracking-tight text-white">{p.title}</h3>
              <p className="mt-3 text-[17px] font-light leading-relaxed text-muted">{p.body}</p>
            </Card>
          ))}
        </div>
      </Section>

      <CtaBand title="Ready to scope your build?" />
    </>
  );
}
