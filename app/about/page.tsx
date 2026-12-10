import type { Metadata } from 'next';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/sections/Footer';
import { Eyebrow } from '@/components/Eyebrow';
import { Button } from '@/components/Button';
import { Reveal } from '@/components/Reveal';
import { PageHero } from '@/components/sections/PageHero';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About Kadmoon',
  description:
    'Kadmoon, Inc. is a US custom-software company. A senior team of specialists with 10+ years in IT ships complete CRM, ERP, operations and web systems in weeks, with advanced AI as part of the daily work.',
  alternates: { canonical: `${siteConfig.url}/about` },
  openGraph: { url: `${siteConfig.url}/about`, type: 'website', images: ['/opengraph-image'] },
};

const proof = [
  { value: '20,000+', label: 'hours of software delivered' },
  { value: '$100M+', label: 'in projects shipped' },
  { value: '70+', label: 'clients across industries' },
];

const principles = [
  { n: '01', t: 'A senior team, not a bench', d: 'Specialists with 10+ years in IT. The people who scope your build are the people who ship it, start to finish.' },
  { n: '02', t: 'Advanced AI, human-reviewed', d: 'AI does the heavy lifting on a proven base, and a senior engineer reviews every step. Speed without losing quality.' },
  { n: '03', t: 'Fixed scope, fixed price', d: 'A clear build and a clear number, agreed before we start. Delivered in up to two months, with no open-ended billing.' },
  { n: '04', t: 'You own it', d: 'Launched in your environment, documented and handed over. You own the code and the system, with no lock-in.' },
];

const team = [
  { mono: 'EN', role: 'Engineering Lead', desc: 'Owns the architecture and the build, and keeps the system clean, fast and maintainable.' },
  { mono: 'PD', role: 'Product & Design Lead', desc: 'Shapes the system around how your business actually works, from flows to interface.' },
  { mono: 'AI', role: 'AI & Automation Lead', desc: 'Puts advanced AI to work across the build so a small senior team ships complete systems in weeks.' },
  { mono: 'DL', role: 'Delivery Lead', desc: 'Runs scoping and delivery, and keeps every step on scope, on price and on time.' },
];

export default function AboutPage() {
  return (
    <>
      <Nav />
      <main>
        <PageHero eyebrow="About Kadmoon" title="A senior US software team.">
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-2">
            Kadmoon, Inc. is a US custom-software company. We build complete,
            production-grade systems, CRM, ERP, operations and web, and ship them
            in weeks, with advanced AI as part of how we work every day.
          </p>
        </PageHero>

        {/* Why we exist */}
        <section className="bg-paper py-16 md:py-24">
          <div className="mx-auto grid max-w-5xl gap-12 px-6 md:grid-cols-3">
            <div>
              <Eyebrow>Why we exist</Eyebrow>
              <h2 className="mt-4 font-display text-display-sm font-semibold text-ink">
                Software that used to take quarters, shipped in weeks.
              </h2>
            </div>
            <div className="space-y-5 md:col-span-2">
              <p className="text-lg leading-relaxed text-ink-2">
                Most custom software is slow, uncertain and oversized: a long
                project, a big team, and a bill that keeps moving. Companies that
                need a real system end up waiting months to find out whether it
                works.
              </p>
              <p className="text-lg leading-relaxed text-ink-2">
                Kadmoon is built the other way. A senior team starts from proven
                foundations, uses advanced AI to do the heavy lifting, and reviews
                every step, so a complete system ships in weeks at a fixed price.
                You know the scope, the number and the date before we begin.
              </p>
              <p className="text-lg leading-relaxed text-ink-2">
                We build the systems a business runs on, CRM, ERP, operations and
                internal tools, project platforms, and websites and web apps, each
                tailored to how your team actually works, and handed over for you to
                own.
              </p>
            </div>
          </div>
        </section>

        {/* Track record */}
        <section className="relative overflow-hidden bg-navy text-paper">
          <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-50" aria-hidden />
          <div
            className="pointer-events-none absolute inset-0"
            aria-hidden
            style={{ backgroundImage: 'radial-gradient(900px 480px at 50% -10%, rgba(139,92,246,.26), transparent 62%)' }}
          />
          <div className="relative mx-auto max-w-shell px-6 py-16 md:py-24">
            <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="max-w-2xl">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A78BFA]">
                  Track record
                </span>
                <h2 className="mt-4 font-display text-display-sm font-semibold text-white">
                  Specialists who have delivered at scale.
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-white/70">
                  Our specialists have delivered software for companies across many
                  industries, over thousands of hours of real, shipped work.
                </p>
              </div>
              <div className="hidden justify-self-center lg:block">
                {/* eslint-disable-next-line @next/next/no-img-element -- static export, next/image is not used on this site */}
                <img
                  src="/images/scenes/authority-monolith.webp"
                  alt="A tall 3D render of a violet glass monolith, representing authority and delivery at scale."
                  width={760}
                  height={1013}
                  className="w-full max-w-[280px] rounded-3xl ring-1 ring-white/10 drop-shadow-[0_40px_80px_rgba(124,58,237,0.4)]"
                  loading="lazy"
                />
              </div>
            </div>

            <dl className="mt-11 grid gap-6 sm:grid-cols-3">
              {proof.map((s) => (
                <div key={s.label} className="rounded-2xl border border-white/12 bg-white/5 p-7">
                  <dt className="sr-only">{s.label}</dt>
                  <dd>
                    <span className="block font-display text-5xl font-bold tracking-tight tabular-nums text-white">
                      {s.value}
                    </span>
                    <span className="mt-2 block text-[14px] leading-snug text-white/65">{s.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Principles */}
        <section className="border-t border-line bg-mist py-16 md:py-24">
          <div className="mx-auto max-w-shell px-6">
            <div className="max-w-2xl">
              <Eyebrow>Principles</Eyebrow>
              <h2 className="mt-4 font-display text-display-sm font-semibold text-ink">
                How we choose to work.
              </h2>
            </div>
            <div className="mt-11 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {principles.map((p, i) => (
                <Reveal
                  as="article"
                  key={p.n}
                  delay={(i % 4) * 70}
                  className="rounded-2xl border border-line bg-white p-7 shadow-card"
                >
                  <div className="font-sans text-sm font-semibold text-accent">{p.n}</div>
                  <h3 className="mt-3.5 font-display text-xl font-semibold text-ink">{p.t}</h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-ink-2">{p.d}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="bg-paper py-16 md:py-24">
          <div className="mx-auto max-w-shell px-6">
            <div className="max-w-2xl">
              <Eyebrow>The team you get</Eyebrow>
              <h2 className="mt-4 font-display text-display-sm font-semibold text-ink">
                Senior specialists, not a rotating bench.
              </h2>
            </div>
            <div className="mt-11 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {team.map((m) => (
                <div key={m.mono} className="rounded-2xl border border-line bg-white p-7 shadow-card">
                  <div
                    className="flex items-center justify-center rounded-2xl border border-accent/25 bg-accent/10 font-sans text-base font-bold tracking-[0.04em] text-accent"
                    style={{ height: 52, width: 52 }}
                  >
                    {m.mono}
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-ink">{m.role}</h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-ink-2">{m.desc}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 text-[13px] text-ink-3">
              Roles shown reflect the team you work with on a project. We introduce
              the named specialists during scoping.
            </p>
          </div>
        </section>

        {/* Dark CTA */}
        <section className="relative overflow-hidden bg-navy text-paper">
          <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-50" aria-hidden />
          <div className="pointer-events-none absolute inset-0" aria-hidden style={{ backgroundImage: 'radial-gradient(900px 500px at 50% 120%, rgba(139,92,246,.28), transparent 60%)' }} />
          <div className="relative mx-auto max-w-2xl px-6 py-20 text-center md:py-28">
            <h2 className="font-display text-display-md font-semibold text-white">
              Let us build it with you.
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-lg leading-relaxed text-white/65">
              A short call is the simplest way to scope your system and see whether
              we are a fit.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3.5">
              <Button href={siteConfig.bookingUrl} size="lg">
                Book a 30-minute call <span aria-hidden>→</span>
              </Button>
              <a
                href="/services"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-6 py-4 text-[15px] font-semibold text-paper transition-colors hover:border-white/50 hover:bg-white/5"
              >
                See what we build
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
