import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { categorySlug, getAllPosts, getPostBySlug, getRelatedPosts } from '@/lib/blog';
import { hubsForArticle } from '@/lib/hubs';
import { ArticleToc } from '@/components/ArticleToc';
import { cta } from '@/lib/content';
import { siteConfig } from '@/lib/site';
import { Ld } from '@/components/JsonLd';
import { PostCard } from '@/components/BlogExplorer';
import { Button, Container, Heading, Lead, Section } from '@/components/ui';
import { Faq } from '@/components/sections';
import { PostScreen } from '@/components/PostScreen';
import { postScreens } from '@/components/postScreens';

/** Splits the article HTML at `[[screen:key]]` paragraphs. Odd items are screen keys. */
const SCREEN_MARK = /<p>\[\[screen:([a-z0-9-]+)\]\]<\/p>/;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getPostBySlug(params.slug);
  if (!post) return {};
  const url = `${siteConfig.url}/blog/${post.slug}`;
  return {
    // The " | Kadmoon" suffix pushes long titles past what Google shows, so drop it for them.
    title: post.title.length > 50 ? { absolute: post.title } : post.title,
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
  };
}

export default function BlogPost({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();
  const related = getRelatedPosts(post.slug, 3);
  const hubs = hubsForArticle(post.slug, post.category);
  const tocItems = post.toc.filter((t) => t.level === 2).map(({ id, text }) => ({ id, text }));
  const url = `${siteConfig.url}/blog/${post.slug}`;

  return (
    <>
      <Ld
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: post.title,
          description: post.description,
          datePublished: post.date,
          dateModified: post.date,
          mainEntityOfPage: url,
          author: { '@type': 'Organization', name: siteConfig.legalName, url: siteConfig.url },
          publisher: { '@id': `${siteConfig.url}/#business` },
        }}
      />
      <Ld
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Blog', item: `${siteConfig.url}/blog` },
            {
              '@type': 'ListItem',
              position: 2,
              name: post.category,
              item: `${siteConfig.url}/blog/category/${categorySlug(post.category)}`,
            },
            { '@type': 'ListItem', position: 3, name: post.title, item: `${siteConfig.url}/blog/${post.slug}` },
          ],
        }}
      />
      {post.faqs.length ? (
        <Ld
          data={{
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: post.faqs.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
          }}
        />
      ) : null}

      <section className="relative overflow-hidden border-b border-line">
        <div className="pointer-events-none absolute inset-0 bg-dots opacity-60" aria-hidden />
        <div className="pointer-events-none absolute inset-0 glow-hero" aria-hidden />
        <Container className="relative py-16 md:py-24">
          <nav aria-label="Breadcrumb" className="text-[14px] font-light text-dim">
            <Link href="/blog" className="hover:text-white">Blog</Link>
            <span className="mx-2">/</span>
            <Link href={`/blog/category/${categorySlug(post.category)}`} className="text-accent-soft hover:text-white">
              {post.category}
            </Link>
          </nav>
          <Heading as="h1" size="lg" className="mt-6 max-w-4xl">
            {post.title}
          </Heading>
          <Lead className="mt-6 max-w-3xl">{post.description}</Lead>
          <p className="mt-6 text-[14px] font-light text-dim">{post.readingTime}</p>
        </Container>
      </section>

      <Container className="py-14 md:py-20 lg:grid lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-16">
        <div className="min-w-0 max-w-[820px]">
        {post.takeaways.length ? (
          <div className="rounded-3xl border border-line bg-surface p-7 md:p-9">
            <h2 className="text-[12px] font-medium uppercase tracking-[0.14em] text-accent-soft">Key takeaways</h2>
            <ul className="mt-5 space-y-3">
              {post.takeaways.map((t) => (
                <li key={t} className="flex gap-3 text-[17px] font-light leading-relaxed text-white/90">
                  <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {tocItems.length > 2 ? (
          <details className="mt-8 rounded-2xl border border-line bg-surface px-6 py-4 lg:hidden">
            <summary className="cursor-pointer text-[15px] text-white">On this page</summary>
            <ul className="mt-3 space-y-2.5 pb-1">
              {tocItems.map((t) => (
                <li key={t.id}>
                  <a href={`#${t.id}`} className="text-[15px] font-light text-muted hover:text-white">
                    {t.text}
                  </a>
                </li>
              ))}
            </ul>
          </details>
        ) : null}

        <article className="mt-12">
          {post.html.split(SCREEN_MARK).map((part, i) => {
            if (i % 2 === 0) {
              return part.trim() ? (
                <div key={i} className="prose-article" dangerouslySetInnerHTML={{ __html: part }} />
              ) : null;
            }
            const shot = postScreens[part];
            return shot ? (
              <PostScreen key={i} caption={shot.caption}>
                <shot.Screen />
              </PostScreen>
            ) : null;
          })}
        </article>

        <div className="mt-14 rounded-3xl border border-line bg-surface p-7 md:p-9">
          <h2 className="text-[12px] font-medium uppercase tracking-[0.14em] text-dim">Related pages</h2>
          <ul className="mt-4 flex flex-wrap gap-2.5">
            {hubs.map((h) => (
              <li key={h.href}>
                <Link href={h.href} className="inline-block rounded-full border border-white/20 px-4 py-2 text-[15px] text-white transition-colors hover:border-accent">
                  {h.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-7">
            <Button href={cta.href}>{cta.label}</Button>
          </div>
        </div>

        {post.faqs.length ? (
          <div className="mt-14">
            <h2 className="text-3xl font-light tracking-tight text-white">Frequently asked questions</h2>
            <div className="mt-6">
              <Faq items={post.faqs} />
            </div>
          </div>
        ) : null}
        </div>

        {tocItems.length > 2 ? (
          <aside className="hidden lg:block">
            <div className="sticky top-28 max-h-[calc(100vh-9rem)] overflow-y-auto pr-2">
              <ArticleToc items={tocItems} />
              <div className="mt-8 rounded-2xl border border-line bg-surface p-5">
                <p className="text-[15px] font-light leading-snug text-white">Have a system like this to build?</p>
                <div className="mt-4">
                  <Button href={cta.href} size="sm">
                    {cta.label}
                  </Button>
                </div>
              </div>
            </div>
          </aside>
        ) : null}
      </Container>

      {related.length ? (
        <Section tone="surface">
          <h2 className="text-3xl font-light tracking-tight text-white">Related articles</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {related.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </Section>
      ) : null}
    </>
  );
}
