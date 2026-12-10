import type { Metadata } from 'next';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/sections/Footer';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Button } from '@/components/Button';
import { Reveal } from '@/components/Reveal';
import { PageHero } from '@/components/sections/PageHero';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Pricing | Kadmoon',
  description:
    'Fixed scope and fixed price for custom software: from $20,000 to $100,000, delivered in up to two months, complete and production-grade, with the code handed over to you.',
  alternates: { canonical: `${siteConfig.url}/pricing` },
  openGraph: { url: `${siteConfig.url}/pricing`, type: 'website', images: ['/opengraph-image'] },
};

const packages = [
  {
    name: 'Focused build',
    forLine: 'A single tool, website, or focused app',
    price: 'From $20k',
    timeline: '3 to 5 weeks',
    includes: [
      'One system or tool, from a proven base',
      'The core workflows your team needs',
      'Launched in your environment',
      'You own the code',
    ],
    featured: false,
  },
  {
    name: 'Full system',
    forLine: 'A complete CRM, ERP, or operations platform',
    price: 'From $45k',
    timeline: '5 to 7 weeks',
    includes: [
      'A full system with roles and permissions',
      'Integrations with the tools you run',
      'Data migration from your old system',
      'Launched, documented, handed over',
    ],
    featured: true,
  },
  {
    name: 'Platform',
    forLine: 'Several connected systems or a larger build',
    price: 'From $75k',
    timeline: '7 to 8 weeks',
    includes: [
      'Multiple connected modules',
      'Deeper integrations and custom design',
      'A dedicated senior team',
      'Full handover and support',
    ],
    featured: false,
  },
];

const included = [
  'A fixed price, agreed before we start, with no open-ended billing',
  'A complete, production-grade system, not a prototype',
  'Senior specialists and advanced AI, shipped in up to two months',
  'Launched in your environment, with the code and documentation handed over',
  'You own everything, with no lock-in',
];

const faqs = [
  {
    q: 'How much will my project cost?',
    a: 'We price by the size of the build, in three packages that start at $20,000, $45,000 and $75,000. Which one fits depends on scope, which we agree with you before any work starts. You get one clear, fixed number, not an hourly estimate that drifts.',
  },
  {
    q: 'What sets the price?',
    a: 'Mainly how much we build, how many systems it integrates with, whether data has to be migrated from an old tool, and how custom the design is. We walk through all of this on the call and put it in writing.',
  },
  {
    q: 'Is the price really fixed?',
    a: 'Yes. We agree the full scope and the price up front. If you later want something outside that scope, it is a clear, separately priced change, decided by you, never a surprise on an invoice.',
  },
  {
    q: 'What if I am not sure what I need yet?',
    a: 'That is normal. Book a 30-minute call and we help you shape it. Within one business day you get a scoped plan and a fixed quote, with no obligation.',
  },
  {
    q: 'Do we own it, and is there an ongoing cost?',
    a: 'You own the code and the system, in your own environment. There is no required subscription. Many clients keep us on an optional support or retainer arrangement after launch, but that is your choice.',
  },
];

export default function PricingPage() {
  return (
    <>
      <Nav />
      <main>
        <PageHero
          eyebrow="Pricing"
          title="Fixed scope, fixed price."
          breadcrumbs={<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Pricing' }]} />}
        >
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-2">
            Priced by the size of the build, in three clear packages. Fixed scope,
            fixed price, delivered in up to two months, and the code is yours.
          </p>
        </PageHero>

        {/* Packages */}
        <section className="mx-auto max-w-shell px-6 py-14 md:py-20">
          <div className="max-w-2xl">
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
              Packages
            </span>
            <h2 className="mt-4 font-display text-display-sm font-semibold text-ink">
              Priced by the size of the build.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-2">
              Three packages, each a fixed scope and a fixed price, delivered in up
              to two months. Where you land depends on the build, agreed before we
              start.
            </p>
          </div>

          <div className="mt-11 grid items-stretch gap-5 lg:grid-cols-3">
            {packages.map((p, i) => (
              <Reveal
                as="div"
                key={p.name}
                delay={(i % 3) * 70}
                className={`flex h-full flex-col rounded-3xl p-8 ${
                  p.featured
                    ? 'bg-navy text-white shadow-card-hover'
                    : 'border border-line bg-white text-ink shadow-card'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={`font-display text-lg font-semibold ${p.featured ? 'text-white' : 'text-ink'}`}>
                    {p.name}
                  </span>
                  {p.featured && (
                    <span className="rounded-full bg-accent px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-white">
                      Most chosen
                    </span>
                  )}
                </div>
                <p className={`mt-1 text-[13.5px] ${p.featured ? 'text-white/60' : 'text-ink-3'}`}>
                  {p.forLine}
                </p>
                <div className={`mt-5 font-display text-4xl font-bold tracking-[-0.03em] ${p.featured ? 'text-white' : 'text-ink'}`}>
                  {p.price}
                </div>
                <span
                  className={`mt-3 inline-flex w-fit items-center rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.1em] ${
                    p.featured ? 'bg-white/10 text-white/80' : 'border border-line bg-mist text-ink-2'
                  }`}
                >
                  {p.timeline}
                </span>
                <ul className="mt-6 flex-1 space-y-3">
                  {p.includes.map((item) => (
                    <li
                      key={item}
                      className={`flex items-start gap-2.5 text-[14px] leading-relaxed ${
                        p.featured ? 'text-white/80' : 'text-ink-2'
                      }`}
                    >
                      <span
                        aria-hidden
                        className={`mt-1.5 h-1.5 w-1.5 flex-none rounded-sm ${p.featured ? 'bg-[#A78BFA]' : 'bg-accent'}`}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
                <a
                  href={siteConfig.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-7 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all ${
                    p.featured
                      ? 'bg-accent text-white hover:-translate-y-px hover:bg-accent/90'
                      : 'border border-ink-3/30 text-ink hover:border-ink'
                  }`}
                >
                  Book a 30-minute call
                </a>
              </Reveal>
            ))}
          </div>

          <p className="mt-6 text-[13px] leading-relaxed text-ink-3">
            Starting prices. Your exact fixed quote is set when we scope the build,
            within one business day. You own the code, in your own environment, with
            no lock-in.
          </p>
        </section>

        {/* Always included */}
        <section className="bg-mist py-16 md:py-20">
          <div className="mx-auto max-w-shell px-6">
            <div className="max-w-2xl">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
                Always included
              </span>
              <h2 className="mt-4 font-display text-display-sm text-ink">
                Every project, whatever the size.
              </h2>
            </div>
            <ul className="mt-10 grid gap-4 md:grid-cols-2">
              {included.map((item) => (
                <Reveal
                  as="li"
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-line bg-paper p-5"
                >
                  <span aria-hidden className="mt-2 h-1.5 w-1.5 flex-none rounded-sm bg-accent" />
                  <span className="text-[15px] leading-relaxed text-ink-2">{item}</span>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* Pricing FAQ */}
        <section className="py-16 md:py-20">
          <div className="mx-auto max-w-3xl px-6">
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
              Pricing questions
            </span>
            <h2 className="mt-4 font-display text-display-sm text-ink">Straight answers.</h2>
            <dl className="mt-10 divide-y divide-line border-y border-line">
              {faqs.map((item) => (
                <div key={item.q} className="py-6">
                  <dt className="font-display text-base font-medium tracking-[-0.01em] text-ink md:text-lg">
                    {item.q}
                  </dt>
                  <dd className="mt-3 text-[15px] leading-relaxed text-ink-2">{item.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Closing CTA */}
        <section className="relative overflow-hidden bg-navy">
          <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-50" aria-hidden />
          <div
            className="pointer-events-none absolute inset-0"
            aria-hidden
            style={{ backgroundImage: 'radial-gradient(900px 440px at 50% 120%, rgba(139,92,246,.3), transparent 60%)' }}
          />
          <div className="relative mx-auto max-w-3xl px-6 py-16 text-center md:py-20">
            <h2 className="font-display text-display-md font-semibold text-white">
              Get a fixed quote this week.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-white/70">
              Tell us what you need built. Within one business day you get a scoped
              plan and a fixed price, with no obligation.
            </p>
            <div className="mt-8 flex justify-center">
              <a
                href={siteConfig.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-4 text-[15px] font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-accent/90"
              >
                Book a 30-minute call <span aria-hidden>→</span>
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
