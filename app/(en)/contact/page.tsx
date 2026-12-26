import type { Metadata } from 'next';
import { cta } from '@/lib/content';
import { siteConfig } from '@/lib/site';
import { ContactForm } from '@/components/ContactForm';
import { Button, Container, Eyebrow, Heading, Lead } from '@/components/ui';

import { alternatesFor, t } from '@/lib/i18n/server';
export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Tell Kadmoon what you need built. Within one business day you get a scoped plan, with no obligation.',
  alternates: alternatesFor(`/contact`),
};

const next = [
  'We read your brief and reply within one business day.',
  'A 30-minute call to understand the system and how your team works.',
  'You receive a scoped plan, with no obligation.',
];

export default function ContactPage() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-dots opacity-60" aria-hidden />
      <div className="pointer-events-none absolute inset-0 glow-hero" aria-hidden />
      <Container className="relative grid gap-14 py-20 md:py-28 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <Eyebrow>{t('Contact')}</Eyebrow>
          <Heading as="h1" size="lg" emphasis="Get a scoped plan." className="mt-5">
            {t('Tell us what you need built.')}
          </Heading>
          <Lead className="mt-7">
            {t('Share the system you need and how your team works today. Or book the call directly.')}
          </Lead>
          <div className="mt-8">
            <Button href={cta.href}>{t(cta.label)}</Button>
          </div>
          <ol className="mt-12 space-y-5 border-t border-line pt-8">
            {next.map((n, i) => (
              <li key={n} className="flex gap-4">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/50 text-[14px] text-white">
                  {t(i + 1)}
                </span>
                <span className="pt-1 text-[17px] font-light leading-snug text-muted">{t(n)}</span>
              </li>
            ))}
          </ol>
          <p className="mt-10 text-[16px] font-light text-muted">
            {t('Prefer email?')}{' '}
            <a href={`mailto:${siteConfig.email}`} className="text-white underline decoration-accent underline-offset-4">
              {t(siteConfig.email)}
            </a>
          </p>
          <p className="mt-3 text-[16px] font-light text-muted">
            {t('Phone:')}{' '}
            <a href={`tel:${siteConfig.phone}`} className="text-white underline decoration-accent underline-offset-4">
              {siteConfig.phoneDisplay}
            </a>
          </p>
        </div>
        <div className="rounded-panel border border-line bg-surface p-7 md:p-10">
          <h2 className="text-2xl font-normal tracking-tight text-white">{t('Project brief')}</h2>
          <div className="mt-7">
            <ContactForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
