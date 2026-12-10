import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/sections/Footer';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { BlogCard } from '@/components/BlogCard';
import {
  getAllPosts,
  getPostBySlug,
  getRelatedPosts,
  categorySlug,
} from '@/lib/blog';
import { hubsForCategory } from '@/lib/hubs';
import { siteConfig } from '@/lib/site';

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getPostBySlug(params.slug);
  if (!post) return {};
  const url = `${siteConfig.url}/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.description,
    keywords: [post.primaryKeyword, ...post.tags],
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.description,
      url,
      type: 'article',
      publishedTime: post.date,
      authors: [siteConfig.legalName],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
    },
  };
}

export default function BlogPost({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();
  const related = getRelatedPosts(post.slug, 3);
  const hubs = hubsForCategory(post.category);

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    author: { '@type': 'Organization', name: siteConfig.legalName, url: siteConfig.url },
    publisher: {
      '@type': 'Organization',
      name: siteConfig.legalName,
      url: siteConfig.url,
    },
    mainEntityOfPage: `${siteConfig.url}/blog/${post.slug}`,
    keywords: [post.primaryKeyword, ...post.tags].join(', '),
    articleSection: post.category,
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${siteConfig.url}/blog` },
      {
        '@type': 'ListItem',
        position: 3,
        name: post.title,
        item: `${siteConfig.url}/blog/${post.slug}`,
      },
    ],
  };

  return (
    <>
      <Nav />
      <main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />
        {post.faqs.length > 0 && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'FAQPage',
                mainEntity: post.faqs.map((f) => ({
                  '@type': 'Question',
                  name: f.q,
                  acceptedAnswer: { '@type': 'Answer', text: f.a },
                })),
              }),
            }}
          />
        )}

        <article className="pb-16 pt-28 md:pt-32">
          <div className="mx-auto max-w-3xl px-6">
            <Breadcrumbs
              items={[
                { label: 'Home', href: '/' },
                { label: 'Blog', href: '/blog' },
                { label: post.category, href: `/blog/category/${categorySlug(post.category)}` },
                { label: post.title },
              ]}
            />

            <div className="mt-6 flex items-center gap-3">
              <a
                href={`/blog/category/${categorySlug(post.category)}`}
                className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent"
              >
                {post.category}
              </a>
              <span aria-hidden className="text-line">·</span>
              <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-3">
                {post.readingTime}
              </span>
            </div>

            <h1 className="mt-4 font-display text-display-md text-ink">{post.title}</h1>
            <p className="mt-5 text-lg leading-relaxed text-ink-2">{post.description}</p>

            <div className="mt-8 border-t border-line pt-8" />

            {post.takeaways.length > 0 && (
              <div className="mb-10 rounded-2xl border-l-2 border-accent bg-mist p-6">
                <h2 className="font-mono text-[11px] uppercase tracking-[0.12em] text-navy">
                  Key takeaways
                </h2>
                <ul className="mt-3 space-y-2.5">
                  {post.takeaways.map((t, i) => (
                    <li key={i} className="flex items-start gap-3 text-[15px] leading-relaxed text-ink">
                      <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {post.toc.filter((t) => t.level === 2).length >= 3 && (
              <nav
                aria-label="Table of contents"
                className="mb-10 rounded-2xl border border-line bg-mist p-6"
              >
                <h2 className="font-mono text-[11px] uppercase tracking-[0.12em] text-navy">
                  In this article
                </h2>
                <ol className="mt-3 space-y-2">
                  {post.toc
                    .filter((t) => t.level === 2)
                    .map((t) => (
                      <li key={t.id}>
                        <a
                          href={`#${t.id}`}
                          className="text-[15px] text-ink-2 transition-colors hover:text-accent"
                        >
                          {t.text}
                        </a>
                      </li>
                    ))}
                </ol>
              </nav>
            )}

            <div className="prose" dangerouslySetInnerHTML={{ __html: post.html }} />

            {post.faqs.length > 0 && (
              <section className="mt-12 border-t border-line pt-10">
                <h2 className="font-display text-display-sm text-ink">Frequently asked questions</h2>
                <div className="mt-6 divide-y divide-line border-y border-line">
                  {post.faqs.map((f) => (
                    <div key={f.q} className="py-5">
                      <h3 className="font-display text-base font-medium text-ink md:text-lg">
                        {f.q}
                      </h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{f.a}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Related resources: contextual internal links to hub pages. */}
            <section className="mt-12 border-t border-line pt-8">
              <h2 className="font-mono text-[11px] uppercase tracking-[0.12em] text-navy">
                Related resources
              </h2>
              <ul className="mt-4 space-y-2.5">
                {hubs.map((h) => (
                  <li key={h.href}>
                    <a
                      href={h.href}
                      className="group inline-flex items-center gap-2 text-[15px] font-medium text-ink transition-colors hover:text-accent"
                    >
                      {h.label}
                      <span aria-hidden className="text-ink-3 transition-transform group-hover:translate-x-0.5 group-hover:text-accent">→</span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </article>

        {/* Inline CTA */}
        <section className="mx-auto max-w-3xl px-6 pb-16">
          <div className="relative overflow-hidden rounded-2xl bg-navy p-8 md:p-10">
            <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-50" aria-hidden />
            <div className="relative">
              <h2 className="font-display text-2xl font-semibold text-white">
                Have a system that needs building?
              </h2>
              <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-white/70">
                Book a 30-minute call. We will scope it, price it, and tell you
                exactly what you will have in two months, at a fixed price.
              </p>
              <a
                href="/contact"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-white transition-all hover:-translate-y-0.5 hover:bg-accent/90"
              >
                Book a 30-minute call <span aria-hidden>→</span>
              </a>
            </div>
          </div>
        </section>

        {related.length > 0 && (
          <section className="mx-auto max-w-shell px-6 pb-20">
            <h2 className="mb-6 font-display text-display-sm text-ink">Keep reading</h2>
            <div className="grid gap-5 md:grid-cols-3">
              {related.map((p) => (
                <BlogCard key={p.slug} post={p} />
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
