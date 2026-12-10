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
    </Container>
  );
}
