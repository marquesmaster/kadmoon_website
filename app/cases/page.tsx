import type { Metadata } from 'next';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/sections/Footer';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Reveal } from '@/components/Reveal';
import { Button } from '@/components/Button';
import { PageHero } from '@/components/sections/PageHero';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Work | Kadmoon',
  description:
    'Representative custom-software builds: CRM, ERP, operations platforms, internal tools and web apps, each a complete system shipped in weeks. Representative of what we deliver, not based on specific clients.',
  alternates: { canonical: `${siteConfig.url}/cases` },
  openGraph: {
    title: 'Work | Kadmoon',
    description: 'Representative custom-software builds we ship for US companies.',
    url: `${siteConfig.url}/cases`,
    type: 'website',
    images: ['/opengraph-image'],
  },
};

const builds = [
  {
    sector: 'Logistics',
    title: 'An operations platform that replaced three tools',
    summary:
      'A logistics company runs orders, dispatch and billing in one system instead of three disconnected tools, with the workflows its team already knew.',
    metrics: [
      { label: 'Delivery', value: '6 weeks' },
      { label: 'Tools replaced', value: '3' },
    ],
  },
  {
    sector: 'Professional services',
    title: 'A CRM shaped to a complex sales motion',
    summary:
      'A services firm sells through a long, multi-stage pipeline. The CRM models that exact motion, with automation and reporting the team acts on.',
    metrics: [
      { label: 'Delivery', value: '5 weeks' },
      { label: 'Pipeline', value: '1, every stage' },
    ],
  },
  {
    sector: 'Manufacturing',
    title: 'An ERP for finance, inventory and production',
    summary:
      'Finance, inventory and production planning in one governed system, so the numbers tie out and the floor and the office work from the same data.',
    metrics: [
      { label: 'Delivery', value: '8 weeks' },
      { label: 'Source of truth', value: 'One' },
    ],
  },
  {
    sector: 'Technology',
    title: 'Internal tools that retired the spreadsheets',
    summary:
      'Admin, approvals and operations moved out of a tangle of shared spreadsheets into custom internal tools, with roles and an audit trail.',
    metrics: [
      { label: 'Delivery', value: '4 weeks' },
      { label: 'Spreadsheets retired', value: 'All' },
    ],
  },
  {
    sector: 'Retail & e-commerce',
    title: 'A customer portal and web app',
    summary:
      'Customers self-serve orders, documents and support through a fast, branded portal, instead of email back and forth with the team.',
    metrics: [
      { label: 'Delivery', value: '5 weeks' },
      { label: 'Experience', value: 'Self-serve' },
    ],
  },
  {
    sector: 'Project-based business',
    title: 'A project and delivery platform',
    summary:
      'Projects, tasks, time and billing in one platform built around how the business actually delivers, with client access and clear reporting.',
    metrics: [
      { label: 'Delivery', value: '6 weeks' },
      { label: 'In one place', value: 'Projects to billing' },
    ],
  },
];

export default function CasesPage() {
  return (
    <>
      <Nav />
      <main>
        <PageHero
          eyebrow="Work"
          title="Systems we build, shipped in weeks"
          breadcrumbs={<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Work' }]} />}
        >
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-2">
            Complete, production-grade software, CRM, ERP, operations, internal
            tools and web, each built from a proven base and tailored to how a
            business actually works. Fixed scope, fixed price, and the code is
            theirs.
          </p>
        </PageHero>

        <section className="mx-auto max-w-shell px-6 py-16 md:py-20">
          <div className="grid items-stretch gap-6 md:grid-cols-2">
            {builds.map((c, i) => (
              <Reveal as="div" key={c.title} delay={(i % 2) * 70} className="h-full">
                <div className="flex h-full flex-col rounded-2xl border border-line bg-paper p-7 shadow-card">
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-accent">
                    {c.sector}
                  </span>
                  <h2 className="mt-3 font-display text-xl font-semibold leading-tight text-ink">
                    {c.title}
                  </h2>
                  <p className="mt-3 flex-1 text-[14px] leading-relaxed text-ink-2">{c.summary}</p>
                  <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-line pt-5">
                    {c.metrics.map((m) => (
                      <div key={m.label}>
                        <dt className="font-mono text-[9px] uppercase tracking-[0.08em] text-ink-3">
                          {m.label}
                        </dt>
                        <dd className="mt-1 font-display text-lg font-bold tabular-nums text-ink">
                          {m.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-10 text-[11px] leading-relaxed text-ink-3">
            These are representative builds that show what we deliver, not based on
            specific clients. Named-client work is shared only with written
            permission.
          </p>
        </section>

        <section className="bg-mist py-16 md:py-20">
          <div className="mx-auto max-w-shell px-6 text-center">
            <h2 className="font-display text-display-sm text-ink">
              Your system, shipped in weeks.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-ink-2">
              Book a 30-minute call. We will scope it, fix the price, and map exactly
              what you will have in two months.
            </p>
            <div className="mt-8 flex justify-center">
              <Button href={siteConfig.bookingUrl} size="lg">
                Book a 30-minute call <span aria-hidden>→</span>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
