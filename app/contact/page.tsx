import type { Metadata } from 'next';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/sections/Footer';
import { ContactForm } from '@/components/ContactForm';
import { PageHero } from '@/components/sections/PageHero';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contact | Book a 30-minute call',
  description:
    'Tell us what you need built. Within one business day you get a response with a scoped plan and a fixed quote for your custom software project.',
  alternates: { canonical: `${siteConfig.url}/contact` },
  openGraph: { url: `${siteConfig.url}/contact`, type: 'website', images: ['/opengraph-image'] },
};

const firstCall = [
  'A senior read on the system you need and how your team works',
  'A clear scope and the first build we would ship',
  'A clear next step and a fixed quote, not a sales pitch',
];

const heroChips = [
  'Fixed quote within one business day',
  'Shipped in up to two months',
  'You own the code',
];

export default function ContactPage() {
  return (
    <>
      <Nav />
      <main>
        {/* Hero */}
        <PageHero eyebrow="Book a 30-minute call" title="Tell us what you need built. Get a quote.">
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-2">
            Tell us the system you need and how your team works today. You get a
            senior point of view and a fixed quote, starting with a short call, at
            no cost and no obligation.
          </p>
          <div className="mt-7 flex flex-wrap gap-2">
            {heroChips.map((chip) => (
              <span
                key={chip}
                className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-1.5 text-[13px] font-medium text-ink-2"
              >
                <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
                {chip}
              </span>
            ))}
          </div>
        </PageHero>

        {/* Form + sidebar */}
        <section id="book" className="bg-paper pb-20 pt-8 md:pb-24 md:pt-10">
          <div className="mx-auto flex max-w-6xl flex-wrap items-start gap-7 px-6">
            {/* Form */}
            <div className="min-w-0 flex-1 basis-[440px]">
              <div className="rounded-3xl border border-line bg-white p-8 shadow-card md:p-11">
                <h2 className="font-display text-2xl font-semibold text-ink">
                  Tell us about your project
                </h2>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-2">
                  Tell us the system you need, the tools you run today, and how
                  your team works. A few details are enough to prepare a useful
                  first conversation.
                </p>
                <div className="mt-7">
                  <ContactForm theme="light" idPrefix="contact" />
                </div>
                <p className="mt-4 text-[13px] leading-relaxed text-ink-3">
                  We respond within one business day. Your details stay with Kadmoon, we never share
                  them.
                </p>
              </div>
            </div>

            {/* Sidebar */}
            <div className="flex min-w-0 flex-1 basis-[300px] flex-col gap-5">
              <div className="rounded-3xl border border-line bg-white p-8 shadow-card">
                <div className="font-sans text-[12px] font-semibold uppercase tracking-[0.14em] text-ink-3">
                  Reach us directly
                </div>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="mt-4 block font-display text-lg font-semibold text-ink hover:text-accent"
                >
                  {siteConfig.email}
                </a>
                {siteConfig.phone && (
                  <a
                    href={`tel:${siteConfig.phone.replace(/[^+\d]/g, '')}`}
                    className="mt-2 block font-display text-lg font-semibold text-ink hover:text-accent"
                  >
                    {siteConfig.phone}
                  </a>
                )}
                <div className="mt-5 flex items-center gap-2.5 text-[14px] font-medium text-ink-2">
                  <span aria-hidden className="h-2 w-2 rounded-full bg-accent" style={{ boxShadow: '0 0 0 4px rgba(139,92,246,.14)' }} />
                  United States · Serving clients nationwide
                </div>
                <div className="mt-3 text-[14px] font-medium text-ink-2">
                  Response within one business day
                </div>
              </div>

              <div className="rounded-3xl border border-line bg-mist p-8">
                <div className="font-sans text-[12px] font-semibold uppercase tracking-[0.14em] text-ink-3">
                  What a first call gets you
                </div>
                <ul className="mt-4 space-y-3.5">
                  {firstCall.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span aria-hidden className="mt-2 h-1.5 w-1.5 flex-none rounded-sm bg-accent" />
                      <span className="text-[15px] leading-relaxed text-ink-2">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
