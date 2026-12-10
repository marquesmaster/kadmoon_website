import type { Metadata } from 'next';
import { getAllPostMeta, getCategories } from '@/lib/blog';
import { siteConfig } from '@/lib/site';
import { BlogExplorer, PostCard } from '@/components/BlogExplorer';
import { featuredSlugs } from '@/lib/hubs';
import { Eyebrow, Section } from '@/components/ui';
import { CtaBand, PageHero } from '@/components/sections';

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Articles on custom software, CRM, ERP, internal tools, web apps, and Microsoft 365 solutions with SharePoint, Power Apps and Power Automate.',
  alternates: { canonical: `${siteConfig.url}/blog` },
};

export default function BlogPage() {
  const posts = getAllPostMeta();
  const categories = getCategories().map((c) => ({ name: c.name, count: c.count }));
  const featured = featuredSlugs.flatMap((slug) => posts.filter((p) => p.slug === slug));
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Articles on building"
        emphasis="the software a business runs on."
        lead="Practical guides on CRM, ERP, internal tools, web apps, and Microsoft 365 solutions with SharePoint, Power Apps and Power Automate."
      />
      {featured.length ? (
        <Section tone="surface">
          <Eyebrow>Most searched topics</Eyebrow>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-testid="blog-featured">
            {featured.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </Section>
      ) : null}
      <Section>
        <BlogExplorer posts={posts} categories={categories} />
      </Section>
      <CtaBand />
    </>
  );
}
