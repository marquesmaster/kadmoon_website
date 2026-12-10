import { siteConfig } from '@/lib/site';
import { Eyebrow } from '../Eyebrow';
import { Reveal } from '../Reveal';

// Home sections for the custom-software positioning. Self-contained copy so the
// home does not depend on any legacy content model.

const stats = [
  { n: '20,000+', l: 'hours of software delivered' },
  { n: '$100M+', l: 'in projects shipped' },
  { n: '70+', l: 'clients across industries' },
  { n: '2 months', l: 'from kickoff to shipped' },
];

export function ProofStats() {
  return (
    <section className="border-b border-line bg-white">
      <div className="mx-auto grid max-w-shell grid-cols-2 gap-x-6 gap-y-10 px-6 py-14 md:grid-cols-4 md:py-16">
        {stats.map((s, i) => (
          <Reveal key={s.l} delay={i * 80} className="border-t-2 border-ink pt-4">
            <div className="font-display text-display-md tabular-nums text-ink">{s.n}</div>
            <div className="mt-1 text-sm text-ink-2">{s.l}</div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

const products = [
  { k: 'CRM', slug: 'crm', d: 'Pipelines, accounts and automation shaped to your sales motion.' },
  { k: 'ERP', slug: 'erp', d: 'Finance, inventory and operations in one governed system.' },
  { k: 'Management', slug: 'management-tools', d: 'Back-office and internal tools that replace spreadsheets and manual work.' },
  { k: 'Projects', slug: 'project-platforms', d: 'Project and delivery platforms with the workflows your team runs on.' },
  { k: 'Websites', slug: 'websites', d: 'High-end marketing sites and web apps, fast and built to convert.' },
];

export function WhatWeBuild() {
  return (
    <section id="what-we-build" className="bg-paper py-16 md:py-24">
      <div className="mx-auto max-w-shell px-6">
        <Eyebrow>What we build</Eyebrow>
        <h2 className="mt-4 max-w-2xl font-display text-display-md text-ink">
          Proven foundations, tailored to you
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-ink-2">
          Every build starts from a proven base, so you get a complete,
          production-grade system in weeks instead of starting from zero.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p, i) => (
            <Reveal key={p.k} delay={i * 70}>
              <a
                href={`/services/${p.slug}`}
                className="hover-glow group flex h-full flex-col rounded-2xl border border-line bg-white p-6 shadow-card transition-colors"
              >
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-brand-soft font-display text-lg font-bold text-accent">
                  {p.k[0]}
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-ink group-hover:text-accent">
                  {p.k}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-2">{p.d}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                  Explore <span aria-hidden>→</span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const steps = [
  { n: '01', t: 'Scope', d: 'We define the full build, fixed scope and fixed price, in days.', g: 'signed scope & price' },
  { n: '02', t: 'Design', d: 'Architecture and interface mapped to how your business runs.', g: 'approved design' },
  { n: '03', t: 'Build', d: 'AI-accelerated engineering on proven foundations, reviewed by senior specialists.', g: 'working system' },
  { n: '04', t: 'Ship', d: 'Launched in your environment, you own the code, with support.', g: 'live & handed over' },
];

export function DeliveryMethod() {
  return (
    <section className="relative overflow-hidden bg-navy py-16 text-white md:py-24">
      <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-50" aria-hidden />
      <div className="relative mx-auto max-w-shell px-6">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Eyebrow onDark>How we work</Eyebrow>
            <h2 className="mt-4 max-w-2xl font-display text-display-md">
              The Kadmoon delivery, <span className="text-[#A78BFA]">end to end in weeks</span>
            </h2>
            <p className="mt-4 max-w-2xl text-lg text-white/70">
              A senior team and AI-accelerated engineering take a project from first
              call to a shipped system, with a clear gate at every step so nothing
              drifts.
            </p>
          </div>
          <div className="hidden justify-self-center lg:block">
            {/* eslint-disable-next-line @next/next/no-img-element -- static export, next/image is not used on this site */}
            <img
              src="/images/scenes/method-engine.webp"
              alt="A 3D render of the Kadmoon delivery method as a glowing violet engine of connected modules."
              width={760}
              height={1013}
              className="w-full max-w-[340px] rounded-3xl ring-1 ring-white/10 drop-shadow-[0_40px_80px_rgba(124,58,237,0.4)]"
              loading="lazy"
            />
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal
              key={s.n}
              delay={i * 80}
              className="rounded-2xl border border-white/10 bg-white/5 p-6"
            >
              <div className="font-mono text-xs text-[#A78BFA]">{s.n}</div>
              <h3 className="mt-2 font-display text-lg font-semibold text-white">{s.t}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-white/65">{s.d}</p>
              <div className="mt-4 border-t border-dashed border-white/15 pt-3 font-mono text-[11px] text-white/55">
                Gate: <span className="text-[#A78BFA]">{s.g}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const edges = [
  {
    t: 'Specialists with 10+ years',
    d: 'A dedicated team of senior specialists, each with 10+ years in IT. The people who scope your project are the people who ship it.',
  },
  {
    t: 'Advanced AI, every day',
    d: 'Advanced AI is part of our day. It does the heavy lifting and senior engineers review every step, so you get speed without losing quality.',
  },
  {
    t: 'Fixed scope, fixed price',
    d: 'A clear build, a clear number, delivered in up to two months. You own the code, in your environment.',
  },
];

export function SeniorEdge() {
  const ai = edges[1];
  const rest = [edges[0], edges[2]];
  return (
    <section className="bg-paper py-16 md:py-24">
      <div className="mx-auto max-w-shell px-6">
        <Eyebrow>Why Kadmoon</Eyebrow>
        <h2 className="mt-4 max-w-2xl font-display text-display-md text-ink">
          A senior team, advanced AI, and a fixed price
        </h2>
        <div className="mt-10 grid gap-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch">
          {/* AI feature tile with the render */}
          <Reveal className="relative flex flex-col overflow-hidden rounded-3xl bg-navy p-8 text-white">
            <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-50" aria-hidden />
            <div
              className="pointer-events-none absolute inset-0"
              aria-hidden
              style={{ backgroundImage: 'radial-gradient(600px 320px at 70% 0%, rgba(139,92,246,.3), transparent 60%)' }}
            />
            <div className="relative">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#A78BFA]">
                Advanced AI
              </span>
              <h3 className="mt-3 font-display text-2xl font-semibold text-white">{ai.t}</h3>
              <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-white/70">{ai.d}</p>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element -- static export, next/image is not used on this site */}
            <img
              src="/images/scenes/ai-orchestration.webp"
              alt="A 3D render of advanced AI as a glowing violet glass brain of connected nodes."
              width={760}
              height={1013}
              className="relative mx-auto mt-6 w-full max-w-[260px] drop-shadow-[0_30px_60px_rgba(124,58,237,0.4)]"
              loading="lazy"
            />
          </Reveal>
          {/* The other reasons */}
          <div className="grid gap-5 sm:grid-cols-2">
            {rest.map((e, i) => (
              <Reveal
                key={e.t}
                delay={i * 80}
                className="flex flex-col rounded-3xl border border-line bg-white p-7 shadow-card"
              >
                <h3 className="font-display text-xl font-semibold text-ink">{e.t}</h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-ink-2">{e.d}</p>
              </Reveal>
            ))}
            <Reveal
              delay={160}
              className="flex flex-col justify-between rounded-3xl bg-accent p-7 text-white sm:col-span-2"
            >
              <h3 className="font-display text-xl font-semibold">Start with a 30-minute scoping call</h3>
              <a
                href={siteConfig.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-accent transition-transform hover:-translate-y-px"
              >
                Book a 30-minute call <span aria-hidden>→</span>
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

const homeFaqs = [
  {
    q: 'How much does it cost?',
    a: 'Fixed scope and fixed price, in four packages that start at $15,000 for a complete website, then $20,000, $45,000 and $75,000 for systems. We agree the scope and the number before any work starts.',
  },
  {
    q: 'How fast can you deliver?',
    a: 'Complete, production-grade systems in up to two months. We start from a proven base, roughly half already built, and tailor it, so you are not paying for a system to be built from scratch.',
  },
  {
    q: 'Do we own the code?',
    a: 'Yes. Everything is launched in your own environment, documented, and handed over. You own the code and the system, with no lock-in and no required subscription.',
  },
  {
    q: 'What if I am not sure what I need yet?',
    a: 'That is normal. Book a 30-minute call and we help you shape it. Within one business day you get a scoped plan and a fixed quote, with no obligation.',
  },
  {
    q: 'How does AI fit in without hurting quality?',
    a: 'Advanced AI does the heavy lifting on the proven base, and a senior specialist with 10+ years in IT reviews every step and is accountable for it. The speed comes from the repetitive work being faster, not from doing less.',
  },
  {
    q: 'Is the price really fixed?',
    a: 'Yes. If you later want something outside the agreed scope, it is a separately priced change that you decide on, never a surprise on an invoice.',
  },
];

export function HomeFaq() {
  return (
    <section className="border-t border-line bg-mist py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center">
          <Eyebrow center>Common questions</Eyebrow>
          <h2 className="mt-4 font-display text-display-md text-ink">
            Straight answers before you call
          </h2>
        </div>
        <dl className="mt-11 divide-y divide-line border-y border-line">
          {homeFaqs.map((item) => (
            <Reveal as="div" key={item.q} className="py-6">
              <dt className="font-display text-base font-medium tracking-[-0.01em] text-ink md:text-lg">
                {item.q}
              </dt>
              <dd className="mt-3 text-[15px] leading-relaxed text-ink-2">{item.a}</dd>
            </Reveal>
          ))}
        </dl>
        <p className="mt-8 text-center text-[15px] text-ink-2">
          Have a different question?{' '}
          <a href="/contact" className="font-semibold text-accent hover:underline">
            Book a 30-minute call
          </a>{' '}
          and ask.
        </p>
      </div>
    </section>
  );
}

export function HomeCta() {
  return (
    <section className="relative overflow-hidden bg-accent py-16 text-white md:py-20">
      <div className="relative mx-auto max-w-shell px-6 text-center">
        <h2 className="mx-auto max-w-2xl font-display text-display-md">
          Have a system that needs building?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-white/85">
          Book a 30-minute call. We&rsquo;ll scope it, price it, and tell you
          exactly what you&rsquo;ll have in two months.
        </p>
        <div className="mt-8 flex justify-center">
          <a
            href={siteConfig.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-base font-medium text-accent shadow-card transition-transform hover:-translate-y-px"
          >
            Book a 30-minute call <span aria-hidden>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
