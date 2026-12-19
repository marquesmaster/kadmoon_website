import type { Metadata } from 'next';
import { cta } from '@/lib/content';
import { siteConfig } from '@/lib/site';
import { solutions } from '@/lib/solutions';
import { industries } from '@/lib/industries';
import { Button, Eyebrow, Heading, Lead, Section } from '@/components/ui';
import { CtaBand, MethodSteps, PageHero, ServiceGrid } from '@/components/sections';

import { alternatesFor, t } from '@/lib/i18n/server';
export const metadata: Metadata = {
  title: 'Custom Software Development Services',
  description:
    'Custom software development services: CRM, ERP, internal tools, web apps, Microsoft 365, AI, and operations systems. Fixed scope, monthly subscription.',
  alternates: alternatesFor(`/services`),
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={t('What we build:')}
        emphasis="business systems, on one delivery method."
        lead="Each build has a fixed scope, ships in up to two months, and then runs as a monthly subscription hosted by Kadmoon."
      >
        <Button href={cta.href}>{t(cta.label)}</Button>
        <Button href="/pricing" variant="ghost">
          {t('See pricing')}
        </Button>
      </PageHero>

      <Section>
        <ServiceGrid />
      </Section>

      <Section tone="surface">
        <Eyebrow>{t('By kind of project')}</Eyebrow>
        <Heading size="lg" emphasis="AI, modernization, automation, integration." className="mt-5 max-w-4xl">
          {t('Solutions:')}
        </Heading>
        <div className="mt-14">
          <ServiceGrid items={solutions.filter((s) => s.group === 'solution')} />
        </div>
      </Section>

      <Section>
        <Eyebrow>{t('By kind of system')}</Eyebrow>
        <Heading size="lg" emphasis="operations, purchasing, finance, HR, documents." className="mt-5 max-w-4xl">
          {t('Systems:')}
        </Heading>
        <div className="mt-14">
          <ServiceGrid items={solutions.filter((s) => s.group === 'system')} />
        </div>
      </Section>

      <Section tone="surface">
        <Eyebrow>{t('By industry')}</Eyebrow>
        <Heading size="lg" emphasis="real estate, construction, manufacturing, services." className="mt-5 max-w-4xl">
          {t('Industries:')}
        </Heading>
        <div className="mt-14">
          <ServiceGrid items={industries} />
        </div>
      </Section>

      <Section>
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <Eyebrow>{t('How every build is delivered')}</Eyebrow>
            <Heading size="lg" emphasis="in four phases." className="mt-5">
              {t('The delivery method')}
            </Heading>
          </div>
          <Lead>{t('The same four phases apply to every service line, with a gate you sign off at each one.')}</Lead>
        </div>
        <div className="mt-16">
          <MethodSteps />
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
