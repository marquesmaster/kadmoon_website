import type { Metadata } from 'next';
import { cta, method } from '@/lib/content';
import { siteConfig } from '@/lib/site';
import { Button, Card, Eyebrow, Heading, Lead, Section } from '@/components/ui';
import { Clouds, CtaBand, PageHero, ReadySystems } from '@/components/sections';

import { alternatesFor, t } from '@/lib/i18n/server';
export const metadata: Metadata = {
  title: 'Method',
  description:
    'How Kadmoon ships custom software in up to two months: a ready system as the start, scope in writing, a design you approve and weekly working versions.',
  alternates: alternatesFor(`/method`),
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
    title: 'Subscription',
    body: 'Up to two months from first call to live. After launch, one monthly fee covers hosting, support and updates.',
  },
];

/** What the client holds at the end of each phase, in the order of `method`. */
const receives = [
  'The scope in writing: the ready system used, what is built for you, and the delivery date.',
  'The design of the system: screens, flows and architecture.',
  'A working version to review every week.',
  'The system in production, hosted by Kadmoon, and a walkthrough for your team.',
];

/** Relative length of each phase on the timeline. Illustrative, not a schedule. */
const spans = [1, 1.4, 4, 1.2];

export default function MethodPage() {
  return (
    <>
      <PageHero
        eyebrow="Method"
        title={t('From first call to launch')}
        emphasis="in four phases, starting from a ready system."
        lead="We already have the systems most businesses run on. Your build starts from the one closest to your operation, so the schedule goes to what is specific to you. At every gate you see the work and decide whether it moves forward."
      >
        <Button href={cta.href}>{t(cta.label)}</Button>
      </PageHero>

      <Section>
        <div className="is-active rounded-3xl border border-line bg-surface p-7 md:p-10" data-testid="method-timeline">
          <div className="flex items-baseline justify-between gap-6 text-[14px] font-light text-dim">
            <span>{t('First call')}</span>
            <span className="text-white">{t('Up to two months')}</span>
            <span>{t('Launch')}</span>
          </div>
          <div className="mt-4 flex gap-1.5">
            {method.map((m, i) => (
              <div key={m.n} style={{ flexGrow: spans[i], flexBasis: 0 }} className="min-w-0">
                <div
                  className={`sc-growx h-2.5 origin-left rounded-full ${i === 2 ? 'bg-accent' : 'bg-accent-soft/60'}`}
                  style={{ animationDelay: `${i * 160}ms` }}
                />
                <div className="mt-4 flex items-center gap-2">
                  <span className="text-[13px] text-accent-soft">{t(m.n)}</span>
                  <span className="hidden truncate text-[17px] text-white sm:inline">{t(m.name)}</span>
                </div>
                <p className="mt-1 hidden text-[14px] font-light leading-snug text-dim md:block">{t(m.gate)}</p>
              </div>
            ))}
          </div>
          <p className="mt-7 border-t border-line pt-5 text-[14px] font-light text-dim">
            {t('The bar shows the order and relative weight of the phases. The dates of your build are set in the scope.')}
          </p>
        </div>

        <ol className="mt-4 space-y-4">
          {method.map((m, i) => (
            <li
              key={m.n}
              className="grid gap-6 rounded-3xl border border-line bg-surface p-7 md:grid-cols-[auto_1fr_0.8fr] md:items-center md:gap-10 md:p-10"
            >
              <span className="text-7xl font-extralight tracking-[-0.05em] text-accent-soft">{t(m.n)}</span>
              <div>
                <h2 className="text-3xl font-normal tracking-tight text-white">{t(m.name)}</h2>
                <p className="mt-3 text-[17px] font-light leading-relaxed text-muted">{t(m.body)}</p>
                <p className="mt-4 text-[15px] font-light text-white/90">
                  <span className="mr-2 text-[12px] font-medium uppercase tracking-[0.14em] text-dim">{t('You receive')}</span>
                  {t(receives[i])}
                </p>
              </div>
              <p className="rounded-2xl border border-line bg-base p-5 text-[16px] text-white">
                <span className="block text-[12px] font-medium uppercase tracking-[0.14em] text-accent-soft">
                  {t('Gate')}
                </span>
                <span className="mt-2 block font-light">{t(m.gate)}</span>
              </p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="surface" id="ready-systems">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <Eyebrow>{t('Why the schedule is short')}</Eyebrow>
            <Heading size="lg" emphasis="so the time goes to your business." className="mt-5">
              {t('The system already exists,')}
            </Heading>
          </div>
          <Lead>
            {t('A project that starts from zero spends most of its schedule on what every business system needs. Ours starts with that part done.')}
          </Lead>
        </div>
        <div className="mt-14">
          <ReadySystems />
        </div>
      </Section>

      <Section>
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <Eyebrow>{t('How we work')}</Eyebrow>
            <Heading size="lg" emphasis="on every project." className="mt-5">
              {t('The same rules')}
            </Heading>
          </div>
          <Lead>{t('These apply to every build, whatever the size or the service line.')}</Lead>
        </div>
        <div className="mt-14 grid gap-4 sm:grid-cols-2">
          {principles.map((p) => (
            <Card key={p.title}>
              <h3 className="text-2xl font-normal tracking-tight text-white">{t(p.title)}</h3>
              <p className="mt-3 text-[17px] font-light leading-relaxed text-muted">{t(p.body)}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Clouds />

      <CtaBand title={t('Ready to scope your build?')} />
    </>
  );
}
