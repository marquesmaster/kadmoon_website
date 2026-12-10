import type { Metadata } from 'next';
import { builtForYou, cta, method, readySystems } from '@/lib/content';
import { siteConfig } from '@/lib/site';
import { Button, Card, Check, Eyebrow, Heading, Lead, Section } from '@/components/ui';
import { CtaBand, PageHero } from '@/components/sections';

export const metadata: Metadata = {
  title: 'Method',
  description:
    'How Kadmoon ships custom software in up to two months: each build starts from a ready system, with the scope in writing, a design you approve, weekly working versions and launch in your environment.',
  alternates: { canonical: `${siteConfig.url}/method` },
};

const principles = [
  {
    title: 'Fixed scope',
    body: 'A clear build, agreed in writing before we start. Changes outside it are decided by you.',
  },
  {
    title: 'A senior team with AI',
    body: 'Specialists with 10+ years in IT, with advanced AI as part of the daily work. The people who scope it ship it.',
  },
  {
    title: 'Human review at every step',
    body: 'AI does the heavy lifting on top of the ready system. A senior engineer reviews each step and is accountable for it.',
  },
  {
    title: 'Ownership',
    body: 'Up to two months from first call to live, in your environment, with the code and documentation handed over.',
  },
];

/** What the client holds at the end of each phase, in the order of `method`. */
const receives = [
  'The scope in writing: the ready system used, what is built for you, and the delivery date.',
  'The design of the system: screens, flows and architecture.',
  'A working version to review every week.',
  'The system in production, the source code and the documentation.',
];

/** Relative length of each phase on the timeline. Illustrative, not a schedule. */
const spans = [1, 1.4, 4, 1.2];

export default function MethodPage() {
  return (
    <>
      <PageHero
        eyebrow="Method"
        title="From first call to launch"
        emphasis="in four phases, starting from a ready system."
        lead="We already have the systems most businesses run on. Your build starts from the one closest to your operation, so the schedule goes to what is specific to you. At every gate you see the work and decide whether it moves forward."
      >
        <Button href={cta.href}>{cta.label}</Button>
      </PageHero>

      <Section>
        <div className="is-active rounded-3xl border border-line bg-surface p-7 md:p-10" data-testid="method-timeline">
          <div className="flex items-baseline justify-between gap-6 text-[14px] font-light text-dim">
            <span>First call</span>
            <span className="text-white">Up to two months</span>
            <span>Launch</span>
          </div>
          <div className="mt-4 flex gap-1.5">
            {method.map((m, i) => (
              <div key={m.n} style={{ flexGrow: spans[i], flexBasis: 0 }} className="min-w-0">
                <div
                  className={`sc-growx h-2.5 origin-left rounded-full ${i === 2 ? 'bg-accent' : 'bg-accent-soft/60'}`}
                  style={{ animationDelay: `${i * 160}ms` }}
                />
                <div className="mt-4 flex items-center gap-2">
                  <span className="text-[13px] text-accent-soft">{m.n}</span>
                  <span className="truncate text-[17px] text-white">{m.name}</span>
                </div>
                <p className="mt-1 hidden text-[14px] font-light leading-snug text-dim md:block">{m.gate}</p>
              </div>
            ))}
          </div>
          <p className="mt-7 border-t border-line pt-5 text-[14px] font-light text-dim">
            The bar shows the order and relative weight of the phases. The dates of your build are set in the scope.
          </p>
        </div>

        <ol className="mt-4 space-y-4">
          {method.map((m, i) => (
            <li
              key={m.n}
              className="grid gap-6 rounded-3xl border border-line bg-surface p-7 md:grid-cols-[auto_1fr_0.8fr] md:items-center md:gap-10 md:p-10"
            >
              <span className="text-7xl font-extralight tracking-[-0.05em] text-accent-soft">{m.n}</span>
              <div>
                <h2 className="text-3xl font-normal tracking-tight text-white">{m.name}</h2>
                <p className="mt-3 text-[17px] font-light leading-relaxed text-muted">{m.body}</p>
                <p className="mt-4 text-[15px] font-light text-white/90">
                  <span className="mr-2 text-[12px] font-medium uppercase tracking-[0.14em] text-dim">You receive</span>
                  {receives[i]}
                </p>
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

      <Section tone="surface" id="ready-systems">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <Eyebrow>Why the schedule is short</Eyebrow>
            <Heading size="lg" emphasis="so the time goes to your business." className="mt-5">
              The system already exists,
            </Heading>
          </div>
          <Lead>
            A project that starts from zero spends most of its schedule on what every business system needs. Ours
            starts with that part done.
          </Lead>
        </div>
        <div className="mt-14 grid gap-4 lg:grid-cols-[1.5fr_1fr]">
          <Card className="bg-base">
            <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-accent-soft">Ready systems</p>
            <div className="mt-6 grid gap-8 sm:grid-cols-3">
              {readySystems.map((g) => (
                <div key={g.group}>
                  <h3 className="text-xl font-normal text-white">{g.group}</h3>
                  <ul className="mt-4 space-y-2.5">
                    {g.items.map((i) => (
                      <li key={i} className="text-[15px] font-light leading-snug text-muted">
                        {i}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Card>
          <Card className="bg-base">
            <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-accent-soft">Built for you</p>
            <ul className="mt-6 space-y-3.5">
              {builtForYou.map((i) => (
                <Check key={i}>{i}</Check>
              ))}
            </ul>
          </Card>
        </div>
      </Section>

      <Section>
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
            <Card key={p.title}>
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
