import Link from '@/components/Link';
import { nav, since } from '@/lib/content';
import { groupAnchor, groupCompanies, siteConfig } from '@/lib/site';
import { Logo } from './Logo';
import { Container } from './ui';
import { teamPages } from '@/lib/teams';

import { t } from '@/lib/i18n/server';
export function Footer() {
  return (
    <footer className="border-t border-line bg-base pb-10 pt-16">
      <Container>
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1fr_1fr]">
          <div className="col-span-2 lg:col-span-1">
            <Logo />
            <p className="mt-5 max-w-sm text-[16px] font-light leading-relaxed text-muted">
              {t('A US custom-software company serving the United States and Canada. Senior specialists ship complete, production-grade systems in up to two months, at a fixed scope.')}
            </p>
            <p className="mt-4 max-w-sm text-[15px] text-white">{t(since)}</p>
            <a href={`mailto:${siteConfig.email}`} className="mt-5 inline-block text-[16px] text-white underline decoration-accent underline-offset-4">
              {t(siteConfig.email)}
            </a>
          </div>
          <FooterCol title={t('Services')} links={nav.services} />
          <FooterCol title={t('Solutions')} links={nav.solutions} />
          <FooterCol title={t('Systems')} links={nav.systems} />
          <FooterCol title={t('Industries')} links={nav.industries} />
          <FooterCol
            title={t('Company')}
            links={[{ label: 'All services', href: '/services' }, ...nav.links]}
          />
        </div>
        <div className="mt-14 border-t border-line pt-6" data-testid="footer-teams">
          <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-dim">
            <Link href="/teams" className="transition-colors hover:text-white">{t('Kadmoon Teams')}</Link>
          </p>
          <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-2.5">
            {teamPages.map((p) => (
              <li key={p.slug}>
                <Link href={`/teams/${p.slug}`} className="text-[16px] font-light text-muted transition-colors hover:text-white">
                  {t(p.name)}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/teams/pricing" className="text-[16px] font-light text-muted transition-colors hover:text-white">
                {t('Teams pricing')}
              </Link>
            </li>
          </ul>
        </div>
        <div className="mt-6 border-t border-line pt-6" data-testid="group-companies">
          <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-dim">{t('Bradata group companies')}</p>
          <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-2.5">
            {groupCompanies.map((c) => (
              <li key={c.url}>
                <a href={c.url} className="text-[16px] font-light text-muted transition-colors hover:text-white">
                  {t(groupAnchor(c))}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-line pt-6 text-[14px] font-light text-dim">
          <p>
            © {t(new Date().getFullYear())} {t(siteConfig.legalName)}{' '}{t('All rights reserved.')}
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="transition-colors hover:text-white">
              {t('Privacy Policy')}
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              {t('Terms of Use')}
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-dim">{t(title)}</p>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-[16px] font-light text-muted transition-colors hover:text-white">
              {t(l.label)}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
