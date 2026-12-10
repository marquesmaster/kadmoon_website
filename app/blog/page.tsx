import type { Metadata } from 'next';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/sections/Footer';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { BlogExplorer } from '@/components/BlogExplorer';
import { Button } from '@/components/Button';
import { PageHero } from '@/components/sections/PageHero';
import { getAllPostMeta, getCategories } from '@/lib/blog';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Insights | Kadmoon',
  description:
    'Practical notes on building custom software with AI: CRM, ERP, operations and web systems, how we ship complete builds in weeks, and what we have learned along the way.',
  alternates: { canonical: `${siteConfig.url}/blog` },
  openGraph: {
    title: 'Insights | Kadmoon',
    description: 'Notes on building custom software, fast, with AI.',
    url: `${siteConfig.url}/blog`,
    type: 'website',
    images: ['/opengraph-image'],
  },
};

export default function BlogIndex() {
  const posts = getAllPostMeta();
  const categories = getCategories();

  return (
    <>
      <Nav />
      <main>
        <PageHero
          eyebrow="Insights"
          title="Notes on building software, with AI."
          breadcrumbs={<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Insights' }]} />}
        >
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-2">
            Practical writing on building custom software fast: CRM, ERP, operations
            and web, and how a senior team ships complete systems in weeks with
            advanced AI.
          </p>
        </PageHero>

        <section className="mx-auto max-w-shell px-6 pb-24">
          {posts.length > 0 ? (
            <BlogExplorer posts={posts} categories={categories} />
          ) : (
            <div className="mx-auto max-w-xl rounded-3xl border border-line bg-white p-10 text-center shadow-card md:p-14">
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                Coming soon
              </div>
              <h2 className="mt-4 font-display text-display-sm font-semibold text-ink">
                New writing is on the way.
              </h2>
              <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-ink-2">
                We are writing a fresh library of practical notes on building custom
                software with AI. In the meantime, the fastest way to talk through
                your project is a short call.
              </p>
              <div className="mt-8 flex justify-center">
                <Button href={siteConfig.bookingUrl} size="lg">
                  Book a 30-minute call <span aria-hidden>→</span>
                </Button>
              </div>
            </div>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}
