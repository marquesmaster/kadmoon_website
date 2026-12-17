import Link from 'next/link';
import { cta, nav } from '@/lib/content';
import { Logo } from './Logo';
import { Button, Container } from './ui';
import { MobileMenu } from './MobileMenu';

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-base/85 backdrop-blur-md">
      <Container className="flex h-[72px] items-center justify-between gap-6">
        <Link href="/" aria-label="Kadmoon home">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          <div className="group relative">
            <Link
              href="/services"
              className="flex items-center gap-1.5 py-6 text-[16px] text-white/80 transition-colors hover:text-white"
            >
              Services
              <svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden>
                <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </Link>
            <div className="invisible absolute left-0 top-full w-[1120px] -translate-x-[22%] opacity-0 transition-opacity duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <div className="grid grid-cols-[1.25fr_1fr_1fr_1fr] gap-2 rounded-3xl border border-line bg-raised p-4 shadow-2xl">
                <div>
                  <p className="px-3 pb-1 pt-2 text-[11px] uppercase tracking-[0.16em] text-dim">Service lines</p>
                  {nav.services.map((s) => (
                    <Link key={s.href} href={s.href} className="block rounded-xl px-3 py-2.5 transition-colors hover:bg-white/5">
                      <span className="block text-[15px] text-white">{s.label}</span>
                      <span className="mt-0.5 block text-[13px] font-light leading-snug text-dim">{s.desc}</span>
                    </Link>
                  ))}
                </div>
                {[
                  { title: 'Solutions', items: nav.solutions },
                  { title: 'Systems', items: nav.systems },
                  { title: 'Industries', items: nav.industries },
                ].map((col) => (
                  <div key={col.title} className="border-l border-line pl-2">
                    <p className="px-3 pb-1 pt-2 text-[11px] uppercase tracking-[0.16em] text-dim">{col.title}</p>
                    {col.items.map((s) => (
                      <Link
                        key={s.href}
                        href={s.href}
                        className="block rounded-xl px-3 py-2.5 text-[15px] text-white/85 transition-colors hover:bg-white/5 hover:text-white"
                      >
                        {s.label}
                      </Link>
                    ))}
                  </div>
                ))}
                <Link
                  href="/services"
                  className="col-span-4 mt-1 rounded-xl border-t border-line px-3 pb-2 pt-4 text-[15px] text-accent-soft hover:text-white"
                >
                  All services →
                </Link>
              </div>
            </div>
          </div>
          {nav.links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-[16px] text-white/80 transition-colors hover:text-white"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button href={cta.href} size="sm" className="hidden sm:inline-flex">
            {cta.label}
          </Button>
          <MobileMenu />
        </div>
      </Container>
    </header>
  );
}
