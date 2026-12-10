import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getCategories, getPostsByCategorySlug } from '@/lib/blog';
import { siteConfig } from '@/lib/site';
import { BlogExplorer } from '@/components/BlogExplorer';
import { Button, Section } from '@/components/ui';
import { CtaBand, PageHero } from '@/components/sections';

export function generateStaticParams() {
  return getCategories().map((c) => ({ category: c.slug }));
}

export const dynamicParams = false;

function find(slug: string) {
  return getCategories().find((c) => c.slug === slug);
}

export function generateMetadata({ params }: { params: { category: string } }): Metadata {
  const c = find(params.category);
  if (!c) return {};
  return {
    title: `${c.name} articles`,
    description: `Kadmoon articles in the ${c.name} category: practical guides for companies that need business software built.`,
    alternates: { canonical: `${siteConfig.url}/blog/category/${c.slug}` },
  };
}

export default function CategoryPage({ params }: { params: { category: string } }) {
  const c = find(params.category);
  if (!c) notFound();
  const posts = getPostsByCategorySlug(c.slug);
  return (
    <>
      <PageHero
        eyebrow="Blog category"
        title={c.name}
        emphasis={`${c.count} articles.`}
        lead={`Every article in the ${c.name} category.`}
      >
        <Button href="/blog" variant="ghost">
          All articles
        </Button>
      </PageHero>
      <Section>
        <BlogExplorer posts={posts} categories={[]} />
      </Section>
      <CtaBand />
    </>
  );
}
