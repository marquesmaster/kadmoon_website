import type { Metadata } from 'next';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/sections/Footer';
import { Eyebrow } from '@/components/Eyebrow';
import { Button } from '@/components/Button';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { PageHero } from '@/components/sections/PageHero';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Custom Software We Build | Kadmoon',
  description:
    'The systems we build on demand: CRM, ERP, management and internal tools, project and delivery platforms, and websites and web apps. Complete, production-grade, shipped in weeks.',
  alternates: { canonical: `${siteConfig.url}/services` },
  openGraph: { url: `${siteConfig.url}/services`, type: 'website', images: ['/opengraph-image'] },
};

const systems = [
  {
    title: 'CRM',
    slug: 'crm',
    tagline: 'A CRM shaped to your sales motion, not a generic tool bent to fit.',
    includes: [
      'Pipelines and deal stages that match how you sell',
      'Accounts, contacts and activity in one place',
      'Automation, reminders and handoffs',
      'Reporting your team actually acts on',
    ],
  },
  {
    title: 'ERP',
    slug: 'erp',
    tagline: 'Finance, inventory and operations in one governed system.',
    includes: [
      'Finance, invoicing and reconciliation',
      'Inventory, orders and fulfilment',
      'Operations workflows end to end',
      'Roles, permissions and an audit trail',
    ],
  },
  {
    title: 'Management & internal tools',
    slug: 'management-tools',
    tagline: 'Internal tools that replace spreadsheets and manual work.',
    includes: [
      'Custom dashboards and admin panels',
      'Approval and workflow automation',
      'Your data in one place, not ten tabs',
      'Integrations with the systems you already run',
    ],
  },
  {
    title: 'Project & delivery platforms',
    slug: 'project-platforms',
    tagline: 'The platform your delivery and operations run on.',
    includes: [
      'Projects, tasks and dependencies',
      'Timelines, milestones and gates',
      'Client or partner portal access',
      'Time, cost and reporting',
    ],
  },
  {
    title: 'Websites & web apps',
    slug: 'websites',
    tagline: 'High-end marketing sites and web apps, fast and built to convert.',
    includes: [
      'Marketing sites that load fast and convert',
      'Web apps, portals and dashboards',
      'SEO-ready and accessible by default',
      'Built to scale as you grow',
    ],
  },
];

const faqs = [
  {
    q: 'What do you build?',
    a: 'Custom software on demand: CRM, ERP, management and internal tools, project and delivery platforms, and websites and web apps. Each starts from a proven base and is tailored to how your business actually works, which is how a complete system ships in weeks.',
  },
  {
    q: 'How fast do you deliver?',
    a: 'Complete, production-grade systems in up to two months. We start from proven foundations and use advanced AI across the work, with senior specialists reviewing every step, so speed never costs quality.',
  },
  {
    q: 'How much does it cost?',
    a: 'Fixed scope and fixed price, from $15,000 to $100,000 depending on the system. You get a clear number and a clear deliverable before we start, with no open-ended billing.',
  },
  {
    q: 'Do we own the code?',
    a: 'Yes. Everything is built and launched in your own environment, documented, and handed over. You own the code and the system, with no lock-in.',
  },
  {
    q: 'How does AI fit in?',
    a: 'Advanced AI is part of the daily work. It does the heavy lifting on a proven base, and senior specialists with 10+ years in IT review every step. That is how a small senior team ships complete systems in weeks.',
  },
];

export default function ServicesPage() {
  return (
    <>
      <Nav />
      <main>
        <PageHero
          eyebrow="What we build"
          title="Complete systems, built around your business."
          breadcrumbs={<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'What we build' }]} />}
        >
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-2">
            CRM, ERP, operations, internal tools and web, each built from a proven
            base and tailored to how your team works. Fixed scope, fixed price,
            shipped in weeks, and the code is yours.
          </p>
        </PageHero>

        {/* The systems */}
        <section className="bg-paper py-20 md:py-24">
          <div className="mx-auto max-w-shell px-6">
            <div className="max-w-2xl">
              <Eyebrow>The systems</Eyebrow>
              <h2 className="mt-4 font-display text-display-sm font-semibold text-ink">
                Five foundations, tailored to you.
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-ink-2">
                Every build starts from a battle-tested base, roughly half already
                done, so you get a complete, production-grade system in weeks
                instead of starting from zero.
              </p>
            </div>
            <div className="mt-11 grid gap-5 md:grid-cols-2">
              {systems.map((s, i) => (
                <a
                  key={s.title}
                  href={`/services/${s.slug}`}
                  className="hover-glow group flex flex-col rounded-2xl border border-line bg-white p-8 transition-colors"
                >
                  <div className="flex items-baseline gap-3.5">
                    <span className="font-sans text-sm font-semibold text-accent">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h3 className="font-display text-2xl font-semibold text-ink group-hover:text-accent">
                      {s.title}
                    </h3>
                  </div>
                  <p className="mt-3.5 text-[15px] leading-relaxed text-ink-2">{s.tagline}</p>
                  <div className="mt-5 font-sans text-[12px] font-semibold uppercase tracking-[0.12em] text-ink-3">
                    What is included
                  </div>
                  <ul className="mt-3.5 space-y-2.5">
                    {s.includes.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span aria-hidden className="mt-2 h-1.5 w-1.5 flex-none rounded-sm bg-accent" />
                        <span className="text-[15px] leading-relaxed text-ink-2">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                    Explore {s.title} <span aria-hidden>→</span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* How we engage */}
        <section className="border-t border-line bg-mist py-20 md:py-24">
          <div className="mx-auto max-w-shell px-6">
            <div className="max-w-2xl">
              <Eyebrow>How we engage</Eyebrow>
              <h2 className="mt-4 font-display text-display-sm font-semibold text-ink">
                One clear way to work.
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-ink-2">
                Fixed scope, fixed price, from $15,000 to $100,000, delivered in up
                to two months. A senior team scopes it, ships it, and hands it over,
                and you own the code.
              </p>
            </div>
            <div className="mt-11 grid gap-5 sm:grid-cols-3">
              {[
                { k: 'Fixed scope & price', d: 'A clear build and a clear number before we start. No open-ended billing.' },
                { k: 'Shipped in weeks', d: 'Complete systems in up to two months, from proven bases and advanced AI.' },
                { k: 'You own it', d: 'Launched in your environment, documented, handed over. No lock-in.' },
              ].map((e) => (
                <div key={e.k} className="rounded-2xl border border-line bg-white p-7 shadow-card">
                  <h3 className="font-display text-lg font-semibold text-ink">{e.k}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{e.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-paper py-20 md:py-24">
          <div className="mx-auto max-w-3xl px-6">
            <div className="mb-11 text-center">
              <Eyebrow center>FAQ</Eyebrow>
              <h2 className="mt-4 font-display text-display-sm font-semibold text-ink">
                How projects work.
              </h2>
            </div>
            <div className="divide-y divide-line border-y border-line">
              {faqs.map((f) => (
                <div key={f.q} className="py-5">
                  <h3 className="font-display text-lg font-medium text-ink">{f.q}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Dark CTA */}
        <section className="relative overflow-hidden bg-navy text-paper">
          <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-50" aria-hidden />
          <div
            className="pointer-events-none absolute inset-0"
            aria-hidden
            style={{ backgroundImage: 'radial-gradient(900px 500px at 50% 120%, rgba(139,92,246,.28), transparent 60%)' }}
          />
          <div className="relative mx-auto max-w-2xl px-6 py-24 text-center">
            <h2 className="font-display text-display-md font-semibold text-white">
              Have a system that needs building?
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-lg leading-relaxed text-white/65">
              Book a 30-minute call. We will scope it, price it, and map exactly
              what you will have in two months.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3.5">
              <Button href={siteConfig.bookingUrl} size="lg">
                Book a 30-minute call <span aria-hidden>→</span>
              </Button>
              <a
                href="/pricing"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-6 py-4 text-[15px] font-semibold text-paper transition-colors hover:border-white/50 hover:bg-white/5"
              >
                See pricing
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
