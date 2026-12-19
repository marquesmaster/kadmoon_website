import Link from '@/components/Link';
import type { ReactNode } from 'react';
import { builtForYou, clouds, cta, priceParts, faqs as defaultFaqs, method, readySystems, stats, workedWith } from '@/lib/content';
import { services, type Service } from '@/lib/services';
import { Button, Card, Check, Container, Eyebrow, Heading, Lead, Panel, Section } from './ui';

import { href, t } from '@/lib/i18n/server';
/** Top of every inner page. */
export function PageHero({
  eyebrow,
  title,
  emphasis,
  lead,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  emphasis?: ReactNode;
  lead: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="pointer-events-none absolute inset-0 bg-dots opacity-60" aria-hidden />
      <div className="pointer-events-none absolute inset-0 glow-hero" aria-hidden />
      <Container className="relative py-20 md:py-28">
        <div className="rise"><Eyebrow>{t(eyebrow)}</Eyebrow></div>
        <Heading as="h1" size="lg" emphasis={emphasis} className="rise rise-1 mt-5 max-w-4xl">
          {t(title)}
        </Heading>
        <Lead className="rise rise-2 mt-7 max-w-2xl">{t(lead)}</Lead>
        {children ? <div className="rise rise-3 mt-9 flex flex-wrap gap-4">{children}</div> : null}
      </Container>
    </section>
  );
}

export function StatsBand() {
  return (
    <div className="grid grid-cols-2 overflow-hidden rounded-3xl border border-line lg:grid-cols-4">
      {stats.map((s, i) => (
        <div
          key={s.label}
          className="border-line p-5 max-lg:border-b max-lg:odd:border-r max-lg:[&:nth-last-child(-n+2)]:border-b-0 sm:p-7 lg:border-r lg:last:border-r-0 md:p-8"
        >
          <p className={`origin-left text-[40px] sm:text-6xl font-extralight transition-transform duration-300 hover:scale-105 tracking-[-0.05em] ${i === 2 ? 'text-accent-soft' : 'text-white'}`}>
            {t(s.value)}
          </p>
          <p className="mt-3 text-[16px] leading-snug text-white sm:mt-4 sm:text-[18px]">{t(s.label)}</p>
          <p className="mt-1.5 text-[15px] font-light leading-snug text-muted">{t(s.note)}</p>
        </div>
      ))}
    </div>
  );
}

/** The cloud platforms Kadmoon hosts systems on. Names only, no logos. */
export function Clouds({ tone = 'surface' }: { tone?: 'base' | 'surface' }) {
  return (
    <Section tone={tone} className={tone === 'base' ? '!pt-0' : ''}>
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center" data-testid="clouds">
        <div>
          <Eyebrow>{t('Where it runs')}</Eyebrow>
          <Heading size="md" emphasis="on the major clouds." className="mt-5">
            {t('Hosted and operated by Kadmoon,')}
          </Heading>
          <Lead className="mt-5">
            {t('Kadmoon runs the system and answers for its availability, backups and security updates. The data is yours and we export it whenever you ask.')}
          </Lead>
        </div>
        <ul className="flex flex-wrap gap-3">
          {clouds.map((c) => (
            <li key={c} className="rounded-full border border-line bg-raised px-5 py-3 text-[17px] font-light text-white">
              {t(c)}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/** How a system is charged: implementation, monthly base and active users. No amounts. */
export function BillingBlock({ tone = 'base', name, className = '', note }: { tone?: 'base' | 'surface'; name?: string; className?: string; note?: string }) {
  return (
    <div data-testid="billing" className={className}>
      <Eyebrow>{t('How it is billed')}</Eyebrow>
      <Heading size="md" emphasis="then a monthly subscription." className="mt-5">
        {t('One implementation,')}
      </Heading>
      <Lead className="mt-5 max-w-3xl">
        {t(name ? `${name} is` : 'Each system is')}{' '}{t('sold on its own or combined with other systems. The amounts are set in your proposal, and the')}{' '}
        <a href={href('/pricing')} className="text-white underline decoration-accent underline-offset-4">
          {t('pricing page')}
        </a>{' '}
        {t('explains what each part covers.')}
      </Lead>
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {priceParts.map((p) => (
          <div key={p.title} className={`rounded-3xl border border-line p-7 ${tone === 'base' ? 'bg-surface' : 'bg-base'}`}>
            <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-dim">{t(p.when)}</p>
            <h3 className="mt-3 text-xl font-normal text-white">{t(p.title)}</h3>
            <p className="mt-2 text-[17px] font-light leading-relaxed text-muted">{t(p.body)}</p>
          </div>
        ))}
      </div>
      {note ? <p className="mt-6 max-w-3xl text-[16px] font-light text-muted">{t(note)}</p> : null}
    </div>
  );
}

export function Billing({ tone = 'base', name }: { tone?: 'base' | 'surface'; name?: string }) {
  return (
    <Section tone={tone}>
      <BillingBlock tone={tone} name={name} />
    </Section>
  );
}

/** The four delivery phases as a numbered line. */
export function MethodSteps({ showGate = false }: { showGate?: boolean }) {
  return (
    <ol className="grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-0">
      {method.map((m, i) => (
        <li key={m.n} className="group relative lg:pr-8">
          <div className="flex items-center">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-white/70 text-[17px] text-white transition-colors duration-300 group-hover:border-accent group-hover:bg-accent">
              {t(m.n)}
            </span>
            {i < method.length - 1 ? (
              <span className="ml-0 hidden h-px flex-1 bg-gradient-to-r from-accent to-accent/20 lg:block" aria-hidden />
            ) : null}
          </div>
          <h3 className="mt-6 text-2xl font-normal tracking-tight text-white">{t(m.name)}</h3>
          <p className="mt-3 text-[16px] font-light leading-relaxed text-muted">{t(m.body)}</p>
          {showGate ? (
            <p className="mt-4 border-l-2 border-accent pl-3 text-[15px] text-white">
              <span className="text-accent-soft">{t('Gate:')}{' '}</span>
              {t(m.gate)}
            </p>
          ) : null}
        </li>
      ))}
    </ol>
  );
}

export function ServiceGrid({ items = services }: { items?: Service[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((s, i) => (
        <Link
          key={s.slug}
          href={`/services/${s.slug}`}
          className="lift group flex flex-col justify-between rounded-3xl border border-line bg-surface p-6 hover:!border-accent/60 hover:bg-raised sm:min-h-[230px] sm:p-7"
        >
          <div>
            <p className="text-[13px] text-dim">{String(i + 1).padStart(2, '0')}</p>
            <h3 className="mt-3 text-2xl font-normal tracking-tight text-white">{t(s.name)}</h3>
            <p className="mt-2 text-[16px] font-light leading-snug text-muted">{t(s.short)}</p>
          </div>
          <span className="mt-4 grid h-10 w-10 place-items-center self-end rounded-full bg-white/10 sm:mt-6 sm:h-11 sm:w-11 text-white transition-all duration-300 group-hover:-rotate-45 group-hover:bg-accent">
            <svg width="18" height="12" viewBox="0 0 22 12" fill="none" aria-hidden>
              <path d="M0 6h20M15 1l5 5-5 5" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </span>
        </Link>
      ))}
    </div>
  );
}

export function WorkedWith() {
  const row = [...workedWith, ...workedWith];
  return (
    <div className="border-b border-line py-10">
      <Container>
        <p className="text-[17px] font-light text-muted">
          {t('Organizations our specialists have delivered software for')}
        </p>
      </Container>
      <div className="fade-x mt-6 overflow-hidden" aria-hidden>
        <div className="flex w-max animate-marquee gap-14 pr-14">
          {row.map((name, i) => (
            <span key={`${name}-${i}`} className="whitespace-nowrap text-2xl font-light tracking-tight text-white/45">
              {t(name)}
            </span>
          ))}
        </div>
      </div>
      <p className="sr-only">{t(workedWith.join(', '))}</p>
    </div>
  );
}

export function Faq({ items = defaultFaqs }: { items?: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((f) => (
        <details key={f.q} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-xl font-light text-white [&::-webkit-details-marker]:hidden">
            {t(f.q)}
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/20 text-accent-soft transition-transform group-open:rotate-45">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
                <path d="M6 0v12M0 6h12" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </span>
          </summary>
          <p className="max-w-3xl pb-7 text-[17px] font-light leading-relaxed text-muted">{t(f.a)}</p>
        </details>
      ))}
    </div>
  );
}

/** Closing call to action, used at the end of every page. */
export function CtaBand({
  title = 'Tell us what you need built.',
  emphasis = 'You get a scoped plan in one business day.',
  body = 'Book a 30-minute call or send a project brief. The scoped plan comes with no obligation.',
  briefHref = '/contact',
}: {
  title?: string;
  emphasis?: string;
  body?: string;
  briefHref?: string;
}) {
  return (
    <Section>
      <Panel className="px-7 py-14 md:px-16 md:py-20">
        <Heading size="lg" emphasis={emphasis} className="max-w-3xl">
          {t(title)}
        </Heading>
        <Lead className="mt-6 max-w-2xl">{t(body)}</Lead>
        <div className="mt-9 flex flex-wrap gap-4">
          <Button href={cta.href}>{t(cta.label)}</Button>
          <Button href={briefHref} variant="ghost">
            {t('Send a project brief')}
          </Button>
        </div>
      </Panel>
    </Section>
  );
}

/** The systems Kadmoon already has built, next to what is done for each client. */
export function ReadySystems() {
  return (
    <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
      <Card className="bg-base">
        <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-accent-soft">{t('Ready systems')}</p>
        <div className="mt-6 grid gap-8 sm:grid-cols-2">
          {readySystems.map((g) => (
            <div key={g.group}>
              <h3 className="text-xl font-normal text-white">{t(g.group)}</h3>
              <ul className="mt-4 space-y-2.5">
                {g.items.map((i) => (
                  <li key={i} className="text-[15px] font-light leading-snug text-muted">
                    {t(i)}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Card>
      <Card className="bg-base">
        <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-accent-soft">{t('Built for you')}</p>
        <ul className="mt-6 space-y-3.5">
          {builtForYou.map((i) => (
            <Check key={i}>{t(i)}</Check>
          ))}
        </ul>
      </Card>
    </div>
  );
}
