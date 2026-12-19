import type { ReactNode } from 'react';
import { Container, Eyebrow, Heading } from './ui';

import { t } from '@/lib/i18n/server';
export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <Container className="!max-w-3xl py-20 md:py-28">
      <Eyebrow>{t('Legal')}</Eyebrow>
      <Heading as="h1" size="lg" className="mt-5">
        {t(title)}
      </Heading>
      <p className="mt-4 text-[14px] uppercase tracking-[0.12em] text-dim">{t('Last updated:')}{' '}{t(updated)}</p>
      <div className="prose-legal mt-10">{children}</div>
    </Container>
  );
}
