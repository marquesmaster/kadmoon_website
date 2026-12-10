import type { Metadata } from 'next';
import { getAllPostMeta, getCategories } from '@/lib/blog';
import { siteConfig } from '@/lib/site';
import { BlogExplorer } from '@/components/BlogExplorer';
import { Section } from '@/components/ui';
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
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Articles on building"
        emphasis="the software a business runs on."
        lead="Practical guides on CRM, ERP, internal tools, web apps, and Microsoft 365 solutions with SharePoint, Power Apps and Power Automate."
      />
      <Section>
        <BlogExplorer posts={posts} categories={categories} />
      </Section>
      <CtaBand />
    </>
  );
}
