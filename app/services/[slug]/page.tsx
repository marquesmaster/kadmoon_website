import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/sections/Footer';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Button } from '@/components/Button';
import { Reveal } from '@/components/Reveal';
import { products, getProduct } from '@/lib/products';
import { siteConfig } from '@/lib/site';

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getProduct(params.slug);
  if (!p) return {};
  const url = `${siteConfig.url}/services/${p.slug}`;
  return {
    title: p.metaTitle,
    description: p.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: p.metaTitle,
      description: p.metaDescription,
      url,
      type: 'website',
      images: ['/opengraph-image'],
    },
  };
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const p = getProduct(params.slug);
  if (!p) notFound();

  const others = products.filter((x) => x.slug !== p.slug);

  return (
    <>
      <Nav onDark />
      <main>
        {/* Hero with the product render */}
        <section className="relative overflow-hidden bg-navy text-white">
          <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-50" aria-hidden />
          <div
            className="pointer-events-none absolute inset-0"
            aria-hidden
            style={{ backgroundImage: 'radial-gradient(900px 480px at 85% 10%, rgba(139,92,246,.3), transparent 60%)' }}
          />
          <div className="relative mx-auto grid max-w-shell items-center gap-10 px-6 pb-16 pt-28 md:pb-20 md:pt-32 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <Breadcrumbs
                onDark
                items={[
                  { label: 'Home', href: '/' },
                  { label: 'What we build', href: '/services' },
                  { label: p.name },
                ]}
              />
              <span className="mt-6 inline-block font-mono text-[11px] uppercase tracking-[0.14em] text-[#A78BFA]">
                What we build
              </span>
              <h1 className="mt-4 max-w-xl font-display text-display-lg font-semibold tracking-[-0.02em] text-white">
                {p.title}
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">{p.lead}</p>
              <div className="mt-9 flex flex-wrap gap-3.5">
                <Button href={siteConfig.bookingUrl} size="lg">
                  Book a 30-minute call <span aria-hidden>→</span>
                </Button>
                <a
                  href="/pricing"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-6 py-4 text-[15px] font-semibold text-white transition-colors hover:border-white/50 hover:bg-white/5"
                >
                  See pricing
                </a>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
              {/* eslint-disable-next-line @next/next/no-img-element -- static export, next/image is not used on this site */}
              <img
                src={p.image}
                alt={p.imageAlt}
                width={760}
                height={1013}
                className="mx-auto w-full max-w-[380px] rounded-3xl ring-1 ring-white/10 drop-shadow-[0_30px_60px_rgba(124,58,237,0.35)]"
                loading="eager"
              />
            </div>
          </div>
        </section>

        {/* Overview + capabilities */}
        <section className="bg-paper py-16 md:py-24">
          <div className="mx-auto grid max-w-shell gap-12 px-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="max-w-md">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
                What it is
              </span>
              <p className="mt-5 text-lg leading-relaxed text-ink-2">{p.overview}</p>
              <div className="mt-8 rounded-2xl border border-line bg-white p-6 shadow-card">
                <div className="font-sans text-[12px] font-semibold uppercase tracking-[0.12em] text-ink-3">
                  Connects with
                </div>
                <p className="mt-2.5 text-[15px] leading-relaxed text-ink-2">{p.integrations}</p>
              </div>
            </div>
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
                What it can include
              </span>
              <h2 className="mt-4 font-display text-display-sm font-semibold text-ink">
                Built around your {p.phrase}, not a template.
              </h2>
              <ul className="mt-8 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {p.capabilities.map((c, i) => (
                  <Reveal
                    as="li"
                    key={c}
                    delay={(i % 2) * 60}
                    className="flex items-start gap-3 border-t border-line pt-4"
                  >
                    <span aria-hidden className="mt-1.5 h-1.5 w-1.5 flex-none rounded-sm bg-accent" />
                    <span className="text-[15px] leading-relaxed text-ink-2">{c}</span>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* How we build it */}
        <section className="border-t border-line bg-mist py-16 md:py-20">
          <div className="mx-auto max-w-shell px-6">
            <div className="max-w-2xl">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
                How it is built
              </span>
              <h2 className="mt-4 font-display text-display-sm font-semibold text-ink">
                From a proven base, shipped in weeks.
              </h2>
            </div>
            <div className="mt-10 grid gap-5 sm:grid-cols-3">
              {[
                {
                  k: 'Half already built',
                  d: 'We start from a proven base, roughly half done, and tailor it to how you work. That is how a complete system ships in weeks.',
                },
                {
                  k: 'Senior team and AI',
                  d: 'Specialists with 10+ years in IT, with advanced AI doing the heavy lifting and reviewing every step, so speed never costs quality.',
                },
                {
                  k: 'Fixed scope, you own it',
                  d: 'A clear build and a clear price up front, launched in your environment, documented and handed over. No lock-in.',
                },
              ].map((e) => (
                <div key={e.k} className="rounded-2xl border border-line bg-white p-7 shadow-card">
                  <h3 className="font-display text-lg font-semibold text-ink">{e.k}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{e.d}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-5 text-[15px]">
              <a href="/process" className="font-semibold text-accent hover:underline">
                See how we work →
              </a>
              <a href="/pricing" className="font-semibold text-accent hover:underline">
                See pricing →
              </a>
            </div>
          </div>
        </section>

        {/* Other products */}
        <section className="bg-paper py-16 md:py-20">
          <div className="mx-auto max-w-shell px-6">
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
              Also what we build
            </span>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {others.map((o) => (
                <a
                  key={o.slug}
                  href={`/services/${o.slug}`}
                  className="hover-glow group rounded-2xl border border-line bg-white p-6 shadow-card"
                >
                  <h3 className="font-display text-lg font-semibold text-ink group-hover:text-accent">
                    {o.name}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-3">{o.navDesc}</p>
                  <span className="mt-4 inline-block text-sm font-semibold text-accent">Explore →</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative overflow-hidden bg-navy text-paper">
          <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-50" aria-hidden />
          <div
            className="pointer-events-none absolute inset-0"
            aria-hidden
            style={{ backgroundImage: 'radial-gradient(900px 500px at 50% 120%, rgba(139,92,246,.28), transparent 60%)' }}
          />
          <div className="relative mx-auto max-w-2xl px-6 py-20 text-center md:py-24">
            <h2 className="font-display text-display-md font-semibold text-white">
              Build your {p.phrase} with Kadmoon.
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-lg leading-relaxed text-white/65">
              Book a 30-minute call. We will scope it, price it, and map exactly
              what you will have in two months.
            </p>
            <div className="mt-9 flex justify-center">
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
