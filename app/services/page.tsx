import type { Metadata } from 'next';
import { cta } from '@/lib/content';
import { siteConfig } from '@/lib/site';
import { Button, Eyebrow, Heading, Lead, Section } from '@/components/ui';
import { CtaBand, MethodSteps, PageHero, ServiceGrid } from '@/components/sections';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'What Kadmoon builds: CRM, ERP, internal tools, project platforms, websites and web apps, and Microsoft 365 solutions. Fixed scope, delivered in up to two months, you own the code.',
  alternates: { canonical: `${siteConfig.url}/services` },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="What we build:"
        emphasis="six service lines, one delivery method."
        lead="Each build has a fixed scope, ships in up to two months, and is handed over with the code."
      >
        <Button href={cta.href}>{cta.label}</Button>
        <Button href="/pricing" variant="ghost">
          See pricing
        </Button>
      </PageHero>

      <Section>
        <ServiceGrid />
      </Section>

      <Section tone="surface">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <Eyebrow>How every build is delivered</Eyebrow>
            <Heading size="lg" emphasis="in four phases." className="mt-5">
              The delivery method
            </Heading>
          </div>
          <Lead>The same four phases apply to every service line, with a gate you sign off at each one.</Lead>
        </div>
        <div className="mt-16">
          <MethodSteps />
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
