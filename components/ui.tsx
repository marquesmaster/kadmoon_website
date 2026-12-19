import Link from '@/components/Link';
import type { ReactNode } from 'react';

import { t } from '@/lib/i18n/server';
export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-site px-6 md:px-10 ${className}`}>{children}</div>;
}

export function Section({
  children,
  className = '',
  tone = 'base',
  id,
}: {
  children: ReactNode;
  className?: string;
  tone?: 'base' | 'surface';
  id?: string;
}) {
  return (
    <section
      id={id}
      className={`relative py-20 md:py-28 ${tone === 'surface' ? 'border-y border-line bg-surface' : ''} ${className}`}
    >
      <Container className="reveal">{children}</Container>
    </section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-accent-soft">{children}</p>
  );
}

/** Section heading: white first part, accent second part, as on the hero. */
export function Heading({
  as: Tag = 'h2',
  size = 'lg',
  children,
  emphasis,
  className = '',
}: {
  as?: 'h1' | 'h2';
  size?: 'xl' | 'lg' | 'md';
  children: ReactNode;
  emphasis?: ReactNode;
  className?: string;
}) {
  const sizes = { xl: 'text-display-xl', lg: 'text-display-lg', md: 'text-display-md' };
  return (
    <Tag className={`${sizes[size]} font-light text-white ${className}`}>
      {children}
      {emphasis ? <span className="block text-accent-soft">{t(emphasis)}</span> : null}
    </Tag>
  );
}

export function Lead({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <p className={`text-lg font-light leading-relaxed text-muted md:text-xl ${className}`}>{children}</p>
  );
}

function Arrow() {
  return (
    <svg width="22" height="12" viewBox="0 0 22 12" fill="none" aria-hidden>
      <path d="M0 6h20M15 1l5 5-5 5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function Button({
  href,
  children,
  variant = 'primary',
  size = 'md',
  className = '',
}: {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'ghost';
  size?: 'sm' | 'md';
  className?: string;
}) {
  const external = /^https?:/.test(href);
  const base =
    'btn inline-flex items-center justify-center gap-3 rounded-full font-medium';
  const sizes = { sm: 'px-5 py-2.5 text-[15px]', md: 'px-7 py-4 text-[17px]' };
  const variants = {
    primary: 'btn-sheen bg-accent text-white shadow-[0_10px_40px_-10px_rgba(225,29,72,0.7)] hover:bg-accent-hover',
    ghost: 'border border-white/20 text-white hover:border-white/50 hover:bg-white/5',
  };
  const cls = `${base} ${sizes[size]} ${variants[variant]} ${className}`;
  const inner = (
    <>
      {children}
      {size === 'md' ? <Arrow /> : null}
    </>
  );
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {t(inner)}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {t(inner)}
    </Link>
  );
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`lift rounded-3xl border border-line bg-surface p-7 md:p-8 ${className}`}>{children}</div>
  );
}

/** Rounded dark panel with the dotted grid and the accent glow. */
export function Panel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-panel border border-line bg-surface ${className}`}>
      <div className="pointer-events-none absolute inset-0 bg-dots" aria-hidden />
      <div className="glow-breathe pointer-events-none absolute inset-0 glow-bottom" aria-hidden />
      <div className="relative">{children}</div>
    </div>
  );
}

export function Check({ children }: { children: ReactNode }) {
  return (
    <li className="flex gap-3 text-[17px] font-light leading-snug text-muted">
      <svg className="mt-1 shrink-0 text-accent-soft" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
        <path d="M2.5 8.5l3.5 3.5 7.5-8" stroke="currentColor" strokeWidth="1.6" />
      </svg>
      <span>{children}</span>
    </li>
  );
}
