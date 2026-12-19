import type { Metadata } from 'next';
import { cta, since } from '@/lib/content';
import { siteConfig } from '@/lib/site';
import { Button, Card, Eyebrow, Heading, Lead, Section } from '@/components/ui';
import { CtaBand, PageHero, ReadySystems, StatsBand, WorkedWith } from '@/components/sections';

import { alternatesFor, t } from '@/lib/i18n/server';
export const metadata: Metadata = {
  title: 'About',
  description:
    'Kadmoon, Inc. is a US custom-software company serving the United States and Canada. Senior specialists ship complete systems in up to two months.',
  alternates: alternatesFor(`/about`),
};

const roles = [
  {
    title: 'Engineering lead',
    body: 'Owns the architecture and the build, and keeps the system clean, fast and maintainable.',
  },
  {
    title: 'Product and design',
    body: 'Shapes the system around how your business works, from flows to interface.',
  },
  {
    title: 'AI engineering',
    body: 'Puts advanced AI to work across the build so a small senior team ships complete systems in weeks.',
  },
  {
    title: 'Delivery lead',
    body: 'Runs scoping and delivery, and keeps every step on scope and on time.',
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow={since}
        title={t('A senior US software team')}
        emphasis="that ships complete systems in up to two months."
        lead="Kadmoon, Inc. is a US custom-software company that works with businesses in the United States and Canada. We build the systems a business runs on: CRM, ERP, operations tools, web systems, and solutions on Microsoft 365."
      >
        <Button href={cta.href}>{t(cta.label)}</Button>
        <Button href="/services" variant="ghost">
          {t('See what we build')}
        </Button>
      </PageHero>

      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <Eyebrow>{t('Why we exist')}</Eyebrow>
            <Heading size="md" emphasis="without a fixed scope." className="mt-5">
              {t('Most custom software runs for quarters')}
            </Heading>
          </div>
          <div className="space-y-5">
            <Lead>
              {t('A long project with a scope that keeps moving. The buyer carries the risk and finds out late what was actually built.')}
            </Lead>
            <Lead>
              {t('At Kadmoon, a senior team starts from a ready system, uses advanced AI for the heavy lifting, and reviews every step. You know the scope and the date before we begin.')}
            </Lead>
          </div>
        </div>
      </Section>

      <Section>
        <Eyebrow>{t('What we start from')}</Eyebrow>
        <Heading size="lg" emphasis="tailored to each client." className="mt-5 max-w-3xl">
          {t('Systems we have already built,')}
        </Heading>
        <div className="mt-14">
          <ReadySystems />
        </div>
      </Section>

      <Section tone="surface">
        <Eyebrow>{t('Track record')}</Eyebrow>
        <Heading size="lg" emphasis="on the team." className="mt-5">
          {t('Track record of the specialists')}
        </Heading>
        <div className="mt-14">
          <StatsBand />
        </div>
      </Section>

      <WorkedWith />

      <Section>
        <Eyebrow>{t('The team on your project')}</Eyebrow>
        <Heading size="lg" emphasis="from scope to launch." className="mt-5">
          {t('The same senior specialists')}
        </Heading>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {roles.map((r) => (
            <Card key={r.title}>
              <h3 className="text-xl font-normal text-white">{t(r.title)}</h3>
              <p className="mt-3 text-[16px] font-light leading-relaxed text-muted">{t(r.body)}</p>
            </Card>
          ))}
        </div>
        <p className="mt-6 text-[16px] font-light text-muted">
          {t('Roles shown reflect the team you work with on a project. We introduce the people on the first call.')}
        </p>
      </Section>

      <Section tone="surface">
        <Eyebrow>{t('The group')}</Eyebrow>
        <p className="mt-5 max-w-3xl text-[17px] font-light leading-relaxed text-muted" data-testid="group-paragraph">
          {t('Kadmoon is part of the Bradata group. The other companies of the group are')}{' '}
          <a href="https://bradata.com.br" className="text-white underline decoration-accent underline-offset-4">{t('Bradata, custom software development')}</a>,{' '}
          <a href="https://cyberwalk.com.br" className="text-white underline decoration-accent underline-offset-4">{t('Cyberwalk, IT staffing in every area')}</a>{t(', and')}{' '}
          <a href="https://key4t.com.br" className="text-white underline decoration-accent underline-offset-4">{t('Key4T')}</a>.
        </p>
      </Section>

      <CtaBand />
    </>
  );
}
