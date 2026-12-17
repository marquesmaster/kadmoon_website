import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { cta } from '@/lib/content';
import { getTeamPage, teamLines, teamPages, teamPagesByLine } from '@/lib/teams';
import { siteConfig } from '@/lib/site';
import { Ld } from '@/components/JsonLd';
import { Button, Card, Check, Eyebrow, Heading, Section } from '@/components/ui';
import { CtaBand, PageHero } from '@/components/sections';
import { Breadcrumbs, FaqSection } from '@/components/productParts';
import { TeamSteps } from '@/components/teamsParts';

export function generateStaticParams() {
  return teamPages.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getTeamPage(params.slug);
  if (!p) return {};
  return {
    title: p.metaTitle,
    description: p.metaDescription,
    alternates: { canonical: `${siteConfig.url}/teams/${p.slug}` },
  };
}

export default function TeamPage({ params }: { params: { slug: string } }) {
  const p = getTeamPage(params.slug);
  if (!p) notFound();
  const line = teamLines.find((l) => l.key === p.line)!;
  const siblings = teamPagesByLine(p.line).filter((x) => x.slug !== p.slug);

  return (
    <>
      <Ld
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: p.metaTitle,
          description: p.metaDescription,
          provider: { '@id': `${siteConfig.url}/#business` },
          areaServed: { '@type': 'Country', name: siteConfig.country },
          url: `${siteConfig.url}/teams/${p.slug}`,
        }}
      />
      <Breadcrumbs
        items={[
          { name: 'Teams', path: '/teams' },
          { name: p.name, path: `/teams/${p.slug}` },
        ]}
      />

      <PageHero eyebrow={`Kadmoon Teams · ${line.name}`} title={p.headline} emphasis={p.emphasis} lead={p.lead}>
        <Button href={cta.href}>{cta.label}</Button>
        <Button href="/teams/pricing" variant="ghost">
          See Teams pricing
        </Button>
      </PageHero>

      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <Eyebrow>The problem</Eyebrow>
            <p className="mt-6 text-2xl font-light leading-snug tracking-tight text-white md:text-[28px]">{p.problem}</p>
            <h2 className="mt-12 text-[12px] font-medium uppercase tracking-[0.14em] text-dim">A good fit when</h2>
            <ul className="mt-5 space-y-3.5">
              {p.fit.map((f) => (
                <Check key={f}>{f}</Check>
              ))}
            </ul>
          </div>
          <Card>
            <h2 className="text-2xl font-normal tracking-tight text-white">What it includes</h2>
            <ul className="mt-6 space-y-4">
              {p.includes.map((i) => (
                <Check key={i}>{i}</Check>
              ))}
            </ul>
          </Card>
        </div>
      </Section>

      <Section tone="surface">
        <Eyebrow>How it works</Eyebrow>
        <Heading size="lg" emphasis="with your approval at each step." className="mt-5 max-w-3xl">
          Four steps,
        </Heading>
        <div className="mt-14">
          <TeamSteps line={p.line} />
        </div>
      </Section>

      <FaqSection faqs={p.faqs} />

      {siblings.length ? (
        <Section tone="surface">
          <Eyebrow>More in {line.name.toLowerCase()}</Eyebrow>
          <ul className="mt-6 flex flex-wrap gap-3" data-testid="team-siblings">
            {siblings.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/teams/${s.slug}`}
                  className="inline-block rounded-full border border-white/20 px-5 py-2.5 text-[16px] text-white transition-colors hover:border-accent"
                >
                  {s.name}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/teams"
                className="inline-block rounded-full border border-white/20 px-5 py-2.5 text-[16px] text-accent-soft transition-colors hover:border-accent"
              >
                All of Kadmoon Teams
              </Link>
            </li>
          </ul>
        </Section>
      ) : null}

      <CtaBand
        title="Tell us the role or the problem."
        emphasis="You get profiles or a plan in five business days."
        body="Book a 30-minute call. We confirm the role, the scope and the start date, with no obligation."
        briefHref={`/contact?service=${p.slug}`}
      />
    </>
  );
}
