import Link from '@/components/Link';
import { placements, teamLines, teamPagesByLine, teamStats, teamSteps, type TeamLine } from '@/lib/teams';
import { Container } from './ui';

import { t } from '@/lib/i18n/server';
/** The four steps of an engagement, per line, in the style of the method line. */
export function TeamSteps({ line }: { line: TeamLine }) {
  const steps = teamSteps[line];
  return (
    <ol className="grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-0" data-testid="team-steps">
      {steps.map((m, i) => (
        <li key={m.name} className="group relative lg:pr-8">
          <div className="flex items-center">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-white/70 text-[17px] text-white transition-colors duration-300 group-hover:border-accent group-hover:bg-accent">
              {String(i + 1).padStart(2, '0')}
            </span>
            {i < steps.length - 1 ? (
              <span className="hidden h-px flex-1 bg-gradient-to-r from-accent to-accent/20 lg:block" aria-hidden />
            ) : null}
          </div>
          <h3 className="mt-6 text-2xl font-normal tracking-tight text-white">{t(m.name)}</h3>
          <p className="mt-3 text-[16px] font-light leading-relaxed text-muted">{t(m.body)}</p>
        </li>
      ))}
    </ol>
  );
}

export function TeamStats() {
  return (
    <div className="grid overflow-hidden rounded-3xl border border-line sm:grid-cols-3">
      {teamStats.map((s, i) => (
        <div key={s.label} className="border-line p-6 max-sm:border-b max-sm:last:border-b-0 sm:border-r sm:last:border-r-0 md:p-8">
          <p className={`text-[44px] font-extralight tracking-[-0.05em] sm:text-6xl ${i === 0 ? 'text-accent-soft' : 'text-white'}`}>
            {t(s.value)}
          </p>
          <p className="mt-3 text-[17px] leading-snug text-white sm:text-[18px]">{t(s.label)}</p>
          <p className="mt-1.5 text-[15px] font-light leading-snug text-muted">{t(s.note)}</p>
        </div>
      ))}
    </div>
  );
}

/** Companies where specialists were placed (owner-provided list). */
export function Placements() {
  return (
    <div className="border-b border-line py-10" data-testid="placements">
      <Container>
        <p className="text-[17px] font-light text-muted">{t('Companies where our specialists have been placed')}</p>
        <ul className="mt-6 flex flex-wrap gap-x-12 gap-y-4">
          {placements.map((name) => (
            <li key={name} className="text-2xl font-light tracking-tight text-white/60">
              {t(name)}
            </li>
          ))}
        </ul>
      </Container>
    </div>
  );
}

/** The three lines with their pages, as cards. */
export function TeamLineGrid() {
  return (
    <div className="grid gap-4 lg:grid-cols-3" data-testid="team-lines">
      {teamLines.map((l, i) => (
        <div key={l.key} className="flex flex-col rounded-3xl border border-line bg-surface p-7 md:p-8">
          <p className="text-[13px] text-dim">{String(i + 1).padStart(2, '0')}</p>
          <h3 className="mt-3 text-2xl font-normal tracking-tight text-white">{t(l.name)}</h3>
          <p className="mt-2 text-[16px] font-light leading-snug text-muted">{t(l.short)}</p>
          <ul className="mt-6 space-y-3 border-t border-line pt-6">
            {teamPagesByLine(l.key).map((p) => (
              <li key={p.slug}>
                <Link href={`/teams/${p.slug}`} className="group block text-[17px] font-light text-white hover:text-accent-soft">
                  {t(p.name)}
                  <span className="block text-[15px] text-dim group-hover:text-muted">{t(p.short)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
