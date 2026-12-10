import type { Metadata } from 'next';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/sections/Footer';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Eyebrow } from '@/components/Eyebrow';
import { Button } from '@/components/Button';
import { Reveal } from '@/components/Reveal';
import { PageHero } from '@/components/sections/PageHero';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: 'How We Work | Kadmoon',
  description:
    'How Kadmoon ships custom software in weeks: scope and fixed price in days, a design approved before build, AI-accelerated engineering reviewed by senior specialists, and launch in your environment with the code handed over.',
  alternates: { canonical: `${siteConfig.url}/process` },
  openGraph: { url: `${siteConfig.url}/process`, type: 'website', images: ['/opengraph-image'] },
};

const phases = [
  {
    num: '01',
    meta: 'A few days',
    title: 'Scope',
    body: 'We map the system you need, agree the full scope, and fix the price. You get a clear deliverable and a clear number before anything is built, so there is no open-ended billing and no drift.',
    gate: 'Signed scope and price',
  },
  {
    num: '02',
    meta: 'Week 1',
    title: 'Design',
    body: 'We design the architecture and the interface around how your business actually works, starting from a proven base. You see and approve the design before we build, so what ships is what you expected.',
    gate: 'Approved design',
  },
  {
    num: '03',
    meta: 'Weeks 2 to 6',
    title: 'Build',
    body: 'Senior specialists build the system, with advanced AI doing the heavy lifting on the proven base and an engineer reviewing every step. You see working software as it comes together, not a status report.',
    gate: 'A working system',
  },
  {
    num: '04',
    meta: 'Final week',
    title: 'Ship',
    body: 'We launch in your environment, hand over the code and documentation, and support you through go-live. You own the system end to end, with no lock-in.',
    gate: 'Live and handed over',
  },
];

const principles = [
  { name: 'Fixed scope, fixed price', body: 'From $20,000 to $100,000. A clear build and a clear number, agreed before we start.' },
  { name: 'A senior team, AI-accelerated', body: 'Specialists with 10+ years in IT, with advanced AI as part of the daily work. The people who scope it ship it.' },
  { name: 'Shipped in weeks, yours to own', body: 'Up to two months from first call to live, in your environment, with the code handed over.' },
];

export default function ProcessPage() {
  return (
    <>
      <Nav />
      <main>
        <PageHero
          eyebrow="How we work"
          title="From first call to shipped, in weeks."
          breadcrumbs={<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'How we work' }]} />}
        >
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-2">
            No black boxes. Four phases with a clear gate at each one, so you
            always know what ships, when, and that nothing drifts.
          </p>
        </PageHero>

        <section className="mx-auto max-w-shell px-6 pb-8">
          <ol className="space-y-4">
            {phases.map((step, i) => (
              <Reveal
                as="li"
                key={step.num}
                delay={(i % 2) * 70}
                className="grid gap-4 rounded-2xl border border-line bg-paper p-7 shadow-card md:grid-cols-[auto_1fr] md:gap-8 md:p-8"
              >
                <div className="flex items-baseline gap-3 md:flex-col md:items-start md:gap-2">
                  <span className="font-display text-4xl font-semibold tracking-[-0.03em] text-navy/20">
                    {step.num}
                  </span>
                  <span className="rounded-full border border-line bg-mist px-3 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-2">
                    {step.meta}
                  </span>
                </div>
                <div>
                  <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-ink">
                    {step.title}
                  </h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink-2">{step.body}</p>
                  <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5 font-mono text-[11px] text-ink-3">
                    Gate: <span className="text-accent">{step.gate}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </section>

        {/* How we engage */}
        <section className="bg-mist py-16 md:py-20">
          <div className="mx-auto max-w-shell px-6">
            <Eyebrow>How we engage</Eyebrow>
            <h2 className="mt-4 max-w-2xl font-display text-display-sm text-ink">
              One clear way to work.
            </h2>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {principles.map((m) => (
                <div key={m.name} className="rounded-2xl border border-line bg-paper p-6">
                  <h3 className="font-display text-lg font-semibold text-ink">{m.name}</h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-ink-2">{m.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-shell px-6 py-16 text-center md:py-20">
          <h2 className="font-display text-display-sm text-ink">Ready to scope your build?</h2>
          <p className="mx-auto mt-4 max-w-xl text-ink-2">
            Tell us what you need built and you get a scoped plan and a quote within one business day.
          </p>
          <div className="mt-8 flex justify-center">
            <Button href={siteConfig.bookingUrl} size="lg">
              Book a 30-minute call <span aria-hidden>→</span>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
