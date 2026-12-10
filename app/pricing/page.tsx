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

const factors = [
  { name: 'How much we build', body: 'A single tool and a full multi-module platform sit at different ends of the range.' },
  { name: 'Integrations', body: 'Connecting to the systems you already run (payments, ERP, email, your data) adds scope.' },
  { name: 'Data migration', body: 'Moving and cleaning data from an old system is work we scope up front.' },
  { name: 'Custom design', body: 'A bespoke interface and brand treatment versus a clean, standard one.' },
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
    a: 'Custom software with Kadmoon is $20,000 to $100,000, fixed. Where your project lands in that range depends on scope, which we agree with you before any work starts. You get one clear number, not an hourly estimate that drifts.',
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
            Custom software from $20,000 to $100,000, delivered in up to two
            months, complete and production-grade. One clear number, agreed before
            we start, and the code is yours.
          </p>
        </PageHero>

        {/* The range */}
        <section className="mx-auto max-w-shell px-6 py-14 md:py-20">
          <div className="grid gap-6 rounded-3xl border border-line bg-white p-8 shadow-card md:grid-cols-[auto_1fr] md:items-center md:gap-12 md:p-12">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                Typical project
              </div>
              <div className="mt-3 font-display text-5xl font-bold tracking-[-0.03em] text-ink md:text-6xl">
                $20k&ndash;$100k
              </div>
              <div className="mt-2 font-mono text-[12px] uppercase tracking-[0.1em] text-ink-2">
                Fixed · up to 2 months · you own the code
              </div>
            </div>
            <div>
              <h2 className="font-display text-display-sm font-semibold text-ink">
                What sets the price
              </h2>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {factors.map((f) => (
                  <div key={f.name}>
                    <h3 className="font-display text-base font-semibold text-ink">{f.name}</h3>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-ink-2">{f.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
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
