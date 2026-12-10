import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { cta } from '@/lib/content';
import { getService, services } from '@/lib/services';
import { siteConfig } from '@/lib/site';
import { Ld } from '@/components/JsonLd';
import { Button, Card, Check, Eyebrow, Heading, Lead, Section } from '@/components/ui';
import { CtaBand, MethodSteps, PageHero } from '@/components/sections';

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export const dynamicParams = false;

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const s = getService(params.slug);
  if (!s) return {};
  return {
    title: s.metaTitle,
    description: s.metaDescription,
    alternates: { canonical: `${siteConfig.url}/services/${s.slug}` },
  };
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const s = getService(params.slug);
  if (!s) notFound();

  return (
    <>
      <Ld
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: s.metaTitle,
          description: s.metaDescription,
          provider: { '@id': `${siteConfig.url}/#business` },
          areaServed: { '@type': 'Country', name: siteConfig.country },
          url: `${siteConfig.url}/services/${s.slug}`,
        }}
      />

      <PageHero eyebrow={s.name} title={s.headline} emphasis={s.emphasis} lead={s.lead}>
        <Button href={cta.href}>{cta.label}</Button>
        <Button href="/pricing" variant="ghost">
          See pricing
        </Button>
      </PageHero>

      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <Eyebrow>The problem</Eyebrow>
            <p className="mt-6 text-2xl font-light leading-snug tracking-tight text-white md:text-[28px]">
              {s.problem}
            </p>
          </div>
          <Card>
            <h2 className="text-2xl font-normal tracking-tight text-white">What it can include</h2>
            <ul className="mt-6 space-y-4">
              {s.includes.map((i) => (
                <Check key={i}>{i}</Check>
              ))}
            </ul>
            <h3 className="mt-9 text-[12px] font-medium uppercase tracking-[0.14em] text-dim">
              Connects with
            </h3>
            <p className="mt-3 text-[17px] font-light leading-relaxed text-muted">{s.integrations}</p>
          </Card>
        </div>
      </Section>

      {s.blocks ? (
        <Section tone="surface">
          <Eyebrow>The tools</Eyebrow>
          <Heading size="lg" emphasis="and where we use each one." className="mt-5">
            What we build with,
          </Heading>
          <div className="mt-14 grid gap-4 sm:grid-cols-2">
            {s.blocks.map((b) => (
              <Card key={b.name} className="bg-base">
                <h3 className="text-2xl font-normal tracking-tight text-white">{b.name}</h3>
                <p className="mt-3 text-[17px] font-light leading-relaxed text-muted">{b.body}</p>
              </Card>
            ))}
          </div>
          {s.notes ? (
            <ul className="mt-10 space-y-3">
              {s.notes.map((n) => (
                <Check key={n}>{n}</Check>
              ))}
            </ul>
          ) : null}
        </Section>
      ) : null}

      <Section tone={s.blocks ? 'base' : 'surface'}>
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <Eyebrow>How it is delivered</Eyebrow>
            <Heading size="lg" emphasis="in up to two months." className="mt-5">
              Fixed scope and fixed price,
            </Heading>
          </div>
          <Lead>From $15,000 to $100,000, agreed before we start. You own the result.</Lead>
        </div>
        <div className="mt-16">
          <MethodSteps />
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
