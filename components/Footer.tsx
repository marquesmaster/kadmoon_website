import Link from 'next/link';
import { nav, since } from '@/lib/content';
import { siteConfig } from '@/lib/site';
import { Logo } from './Logo';
import { Container } from './ui';

export function Footer() {
  return (
    <footer className="border-t border-line bg-base pb-10 pt-16">
      <Container>
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-[16px] font-light leading-relaxed text-muted">
              A US custom-software company. Senior specialists ship complete, production-grade
              systems in up to two months, at a fixed scope.
            </p>
            <p className="mt-4 max-w-sm text-[15px] text-white">{since}</p>
            <a href={`mailto:${siteConfig.email}`} className="mt-5 inline-block text-[16px] text-white underline decoration-accent underline-offset-4">
              {siteConfig.email}
            </a>
          </div>
          <FooterCol title="Services" links={nav.services} />
          <FooterCol
            title="Company"
            links={[{ label: 'All services', href: '/services' }, ...nav.links]}
          />
          <FooterCol
            title="Legal"
            links={[
              { label: 'Privacy Policy', href: '/privacy' },
              { label: 'Terms of Use', href: '/terms' },
            ]}
          />
        </div>
        <p className="mt-14 border-t border-line pt-6 text-[14px] font-light text-dim">
          © {new Date().getFullYear()} {siteConfig.legalName} All rights reserved.
        </p>
      </Container>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-dim">{title}</p>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-[16px] font-light text-muted transition-colors hover:text-white">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
