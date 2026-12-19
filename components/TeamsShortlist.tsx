import { t } from '@/lib/i18n/server';
/**
 * Hero visual of the Teams home: an example shortlist in an application window.
 * All profiles are fictional sample data, labeled as an example. No names.
 */
const profiles = [
  {
    initials: 'A',
    role: 'Senior full-stack engineer',
    years: '11 years',
    stack: ['React', 'Node.js', 'PostgreSQL', 'AWS'],
    score: 'Technical interview: strong',
    slot: 'Your interview: Tue 10:00',
    tone: 'bg-emerald-400/15 text-emerald-300',
    status: 'Recommended',
  },
  {
    initials: 'B',
    role: 'Senior full-stack engineer',
    years: '9 years',
    stack: ['Next.js', 'TypeScript', 'Python', 'GCP'],
    score: 'Technical interview: strong',
    slot: 'Your interview: Tue 14:00',
    tone: 'bg-sky-400/15 text-sky-300',
    status: 'Available',
  },
  {
    initials: 'C',
    role: 'Senior full-stack engineer',
    years: '13 years',
    stack: ['React', 'Java', 'Kafka', 'Azure'],
    score: 'Technical interview: strong',
    slot: 'Your interview: Wed 11:00',
    tone: 'bg-amber-400/15 text-amber-300',
    status: 'Available in 2 weeks',
  },
];

export function TeamsShortlist() {
  return (
    <div
      className="relative overflow-hidden rounded-2xl border border-white/10 bg-surface shadow-[0_50px_140px_-30px_rgba(225,29,72,0.5)]"
      data-testid="teams-shortlist"
      aria-label={t('Example of a shortlist sent to a client')}
      role="img"
    >
      <div className="flex items-center gap-2 border-b border-line bg-raised px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="ml-3 text-[12px] text-dim">{t('Kadmoon Teams · Shortlist')}</span>
        <span className="ml-auto rounded-full border border-white/15 px-2 py-0.5 text-[11px] uppercase tracking-[0.12em] text-dim">
          {t('Example')}
        </span>
      </div>
      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[12px] uppercase tracking-[0.14em] text-accent-soft">{t('Role brief approved · Day 5')}</p>
            <p className="mt-1.5 text-[20px] font-normal text-white">{t('Senior full-stack engineer')}</p>
            <p className="mt-1 text-[13px] text-dim">{t('Full time · Your business hours · Start within 2 weeks')}</p>
          </div>
          <div className="flex gap-2 text-[12px]">
            <span className="rounded-full bg-white/5 px-3 py-1 text-muted">{t('3 profiles')}</span>
            <span className="rounded-full bg-accent/15 px-3 py-1 text-accent-soft">{t('Interviews this week')}</span>
          </div>
        </div>
        <ul className="mt-5 space-y-3">
          {profiles.map((p) => (
            <li key={p.initials} className="rounded-xl border border-line bg-base/60 p-4">
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/10 text-[13px] text-white">
                  {t(p.initials)}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[14px] text-white">
                    {t('Profile')}{' '}{t(p.initials)} · {t(p.years)}
                  </p>
                  <p className="truncate text-[12px] text-dim">{t(p.score)}</p>
                </div>
                <span className={`hidden shrink-0 rounded-full px-2.5 py-1 text-[11px] sm:inline ${p.tone}`}>{t(p.status)}</span>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-1.5">
                {p.stack.map((s) => (
                  <span key={s} className="rounded-md bg-white/5 px-2 py-0.5 text-[11px] text-muted">
                    {t(s)}
                  </span>
                ))}
                <span className="ml-auto text-[11px] text-dim">{t(p.slot)}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
