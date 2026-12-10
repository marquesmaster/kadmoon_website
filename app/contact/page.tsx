import type { Metadata } from 'next';
import { cta } from '@/lib/content';
import { siteConfig } from '@/lib/site';
import { ContactForm } from '@/components/ContactForm';
import { Button, Container, Eyebrow, Heading, Lead } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Tell Kadmoon what you need built. Within one business day you get a scoped plan and a fixed quote, with no obligation.',
  alternates: { canonical: `${siteConfig.url}/contact` },
};

const next = [
  'We read your brief and reply within one business day.',
  'A 30-minute call to understand the system and how your team works.',
  'You receive a scoped plan and a fixed quote, with no obligation.',
];

export default function ContactPage() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-dots opacity-60" aria-hidden />
      <div className="pointer-events-none absolute inset-0 glow-hero" aria-hidden />
      <Container className="relative grid gap-14 py-20 md:py-28 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <Eyebrow>Contact</Eyebrow>
          <Heading as="h1" size="lg" emphasis="Get a fixed quote." className="mt-5">
            Tell us what you need built.
          </Heading>
          <Lead className="mt-7">
            Share the system you need and how your team works today. Or book the call directly.
          </Lead>
          <div className="mt-8">
            <Button href={cta.href}>{cta.label}</Button>
          </div>
          <ol className="mt-12 space-y-5 border-t border-line pt-8">
            {next.map((n, i) => (
              <li key={n} className="flex gap-4">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/50 text-[14px] text-white">
                  {i + 1}
                </span>
                <span className="pt-1 text-[17px] font-light leading-snug text-muted">{n}</span>
              </li>
            ))}
          </ol>
          <p className="mt-10 text-[16px] font-light text-muted">
            Prefer email?{' '}
            <a href={`mailto:${siteConfig.email}`} className="text-white underline decoration-accent underline-offset-4">
              {siteConfig.email}
            </a>
          </p>
        </div>
        <div className="rounded-panel border border-line bg-surface p-7 md:p-10">
          <h2 className="text-2xl font-normal tracking-tight text-white">Project brief</h2>
          <div className="mt-7">
            <ContactForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
