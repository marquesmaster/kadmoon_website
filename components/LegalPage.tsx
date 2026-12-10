import type { ReactNode } from 'react';
import { Container, Eyebrow, Heading } from './ui';

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <Container className="!max-w-3xl py-20 md:py-28">
      <Eyebrow>Legal</Eyebrow>
      <Heading as="h1" size="lg" className="mt-5">
        {title}
      </Heading>
      <p className="mt-4 text-[14px] uppercase tracking-[0.12em] text-dim">Last updated: {updated}</p>
      <div className="prose-legal mt-10">{children}</div>
      <p className="mt-12 rounded-2xl border border-line bg-surface px-5 py-4 text-[14px] font-light leading-relaxed text-muted">
        This is a general template provided for convenience and does not constitute legal advice.
        Have it reviewed by qualified counsel before relying on it.
      </p>
    </Container>
  );
}
