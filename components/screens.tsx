/**
 * Product screens for the home showcase. Each one is a full application
 * layout at a fixed 1440 x 900 design size; the showcase scales it to fit.
 * They show the kind of system Kadmoon builds. All names, companies and
 * figures in them are fictional sample data, not clients or results.
 */
import type { CSSProperties, ReactNode } from 'react';

export type Tone = 'red' | 'blue' | 'green' | 'amber' | 'gray' | 'violet';
export const fg: Record<Tone, string> = { red: '#FF5C7A', blue: '#8E9BFF', green: '#34D399', amber: '#FBBF24', gray: '#A7AEC6', violet: '#C4A1FF' };
export const solid: Record<Tone, string> = { red: '#E11D48', blue: '#6C7CFF', green: '#34D399', amber: '#FBBF24', gray: '#5B6384', violet: '#A678FF' };
export const tint = (t: Tone, a = 0.14): CSSProperties => ({ color: fg[t], backgroundColor: `${solid[t]}${Math.round(a * 255).toString(16).padStart(2, '0')}` });

const icons: Record<string, string> = {
  grid: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  columns: 'M4 4h16v16H4zM9.3 4v16M14.6 4v16',
  users: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M16 4.5a3.5 3.5 0 0 1 0 6.5M18 14.3c2.1.8 3.5 2.8 3.5 5.7',
  mail: 'M3 6h18v12H3zM3 7l9 6 9-6',
  check: 'M4 12.5l5 5L20 6.5',
  checkSq: 'M4 4h16v16H4zM8 12l3 3 5-6',
  chart: 'M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-8',
  line: 'M3 17l5-6 4 3 5-8 4 5',
  cog: 'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1',
  box: 'M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8',
  truck: 'M2 6h11v10H2zM13 9h5l3 3v4h-8zM6.5 19a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6zM17 19a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6z',
  pin: 'M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  file: 'M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6',
  cal: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
  dollar: 'M12 3v18M16.5 7.5c-.8-1.5-2.4-2.2-4.5-2.2-2.5 0-4.2 1.2-4.2 3.1 0 4.3 9 2 9 6.5 0 2-1.9 3.3-4.6 3.3-2.3 0-4.1-.9-4.9-2.6',
  bell: 'M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20a2 2 0 0 0 4 0',
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4',
  plus: 'M12 5v14M5 12h14',
  chev: 'M6 9l6 6 6-6',
  right: 'M9 6l6 6-6 6',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
  inbox: 'M3 13l3-8h12l3 8v6H3zM3 13h5l1.5 3h5L16 13h5',
  flag: 'M5 21V4M5 4h12l-2 4 2 4H5',
  layers: 'M12 3l9 5-9 5-9-5zM3 13l9 5 9-5',
  swap: 'M4 8h14l-3-3M20 16H6l3 3',
  help: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17h.01',
  phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z',
  building: 'M5 21V4h9v17M14 9h5v12M8 8h3M8 12h3M8 16h3',
  wallet: 'M3 7h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H3zM3 7V5h13v2M16 13.5h2',
  route: 'M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM18 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM8 17h6a3 3 0 0 0 0-6h-4a3 3 0 0 1 0-6h6',
  shield: 'M12 3l8 3v6c0 4.5-3.2 7.7-8 9-4.8-1.3-8-4.5-8-9V6z',
  dots: 'M5 12h.01M12 12h.01M19 12h.01',
  filter: 'M4 5h16l-6 7v6l-4 2v-8z',
  up: 'M6 15l6-6 6 6',
  note: 'M5 4h14v12l-4 4H5zM15 20v-4h4M8 9h8M8 13h5',
};

export function Ico({ n, s = 16, className = '', style }: { n: string; s?: number; className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 24 24" width={s} height={s} fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`} style={style} aria-hidden>
      <path d={icons[n]} />
    </svg>
  );
}

export function Av({ i, t = 'blue', s = 26 }: { i: string; t?: Tone; s?: number }) {
  return (
    <span className="grid shrink-0 place-items-center rounded-full font-medium" style={{ ...tint(t, 0.28), color: '#fff', width: s, height: s, fontSize: s * 0.38 }}>
      {i}
    </span>
  );
}

export function Tag({ children, t = 'gray', dot = false }: { children: ReactNode; t?: Tone; dot?: boolean }) {
  return (
    <span className="inline-flex h-[20px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2 text-[11px] font-medium" style={tint(t)}>
      {dot && <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: solid[t] }} />}
      {children}
    </span>
  );
}

export function Meter({ p, t = 'red', h = 5, delay = 0 }: { p: number; t?: Tone; h?: number; delay?: number }) {
  return (
    <span className="block w-full overflow-hidden rounded-full bg-white/[0.07]" style={{ height: h }}>
      <span className="sc-growx block h-full rounded-full" style={{ width: `${p * 100}%`, backgroundColor: solid[t], animationDelay: `${delay}ms` }} />
    </span>
  );
}

export function Card({ title, right, children, className = '', pad = true }: { title?: ReactNode; right?: ReactNode; children: ReactNode; className?: string; pad?: boolean }) {
  return (
    <div className={`flex min-h-0 flex-col rounded-[14px] border border-line bg-raised ${className}`}>
      {title && (
        <div className="flex h-[46px] shrink-0 items-center justify-between border-b border-line px-4">
          <span className="text-[14px] font-medium text-white">{title}</span>
          <span className="flex items-center gap-2 text-[12px] text-dim">{right}</span>
        </div>
      )}
      <div className={`min-h-0 flex-1 ${pad ? 'p-4' : ''}`}>{children}</div>
    </div>
  );
}

export function Kpi({ label, value, delta, t = 'green', sub, p, icon }: { label: string; value: string; delta?: string; t?: Tone; sub: string; p?: number; icon: string }) {
  return (
    <div className="flex-1 rounded-[14px] border border-line bg-raised px-4 py-3.5">
      <div className="flex items-center justify-between text-[12.5px] text-muted">
        {label}
        <Ico n={icon} s={15} className="text-dim" />
      </div>
      <div className="mt-1.5 flex items-baseline gap-2">
        <span className="text-[26px] font-light leading-none tracking-tight text-white tabular-nums">{value}</span>
        {delta && <Tag t={t}>{delta}</Tag>}
      </div>
      {p !== undefined && <div className="mt-2.5"><Meter p={p} t={t} h={4} /></div>}
      <div className="mt-2 text-[11.5px] text-dim">{sub}</div>
    </div>
  );
}

export function Btn({ children, icon }: { children: ReactNode; icon?: string }) {
  return (
    <span className="inline-flex h-[30px] items-center gap-1.5 whitespace-nowrap rounded-[9px] border border-line bg-base/60 px-2.5 text-[12px] text-muted">
      {icon && <Ico n={icon} s={13} />}
      {children}
    </span>
  );
}

export function Seg({ items, active = 0 }: { items: string[]; active?: number }) {
  return (
    <span className="inline-flex h-[30px] items-center rounded-[9px] border border-line bg-base/60 p-[3px] text-[12px]">
      {items.map((it, i) => (
        <span key={it} className={`flex h-full items-center rounded-[6px] px-2.5 ${i === active ? 'bg-white/10 text-white' : 'text-dim'}`}>{it}</span>
      ))}
    </span>
  );
}

export type NavItem = { l: string; i: string; b?: string; bt?: Tone; on?: boolean };
type ShellProps = {
  app: string; org: string; crumb: string[]; search: string; action: string; alerts: number;
  nav: { title: string; items: NavItem[] }[];
  side: ReactNode; children: ReactNode;
};

export function Shell({ app, org, crumb, search, action, alerts, nav, side, children }: ShellProps) {
  return (
    <div className="flex h-[900px] w-[1440px] select-none bg-surface text-[13px] leading-snug text-muted">
      <aside className="flex w-[236px] shrink-0 flex-col border-r border-line bg-base">
        <div className="flex h-[60px] items-center gap-2.5 border-b border-line px-4">
          <span className="grid h-8 w-8 place-items-center rounded-[9px] bg-accent/15">
            <svg viewBox="3.5 2 42 44" width={18} height={18} aria-hidden>
              <path d="M20.12 23 27.66 15.8 41.5 42H30.6Z" fill="#E11D48" />
              <path d="M17 15.6 27.4 6h12.2L17 27.6Z" fill="#FF5C7A" />
              <rect x="7.5" y="6" width="9.5" height="36" rx="2.2" fill="#fff" />
            </svg>
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[14.5px] font-medium leading-tight text-white">{app}</span>
            <span className="block truncate text-[11.5px] text-dim">{org}</span>
          </span>
          <Ico n="chev" s={14} className="text-dim" />
        </div>
        <div className="flex-1 px-3 pt-3">
          {nav.map((sec) => (
            <div key={sec.title} className="mb-3.5">
              <div className="px-2 pb-1.5 text-[10.5px] font-medium uppercase tracking-[0.12em] text-dim">{sec.title}</div>
              {sec.items.map((it) => (
                <div key={it.l} className={`flex h-[33px] items-center gap-2.5 rounded-[9px] px-2 text-[13px] ${it.on ? 'bg-raised font-medium text-white' : 'text-muted'}`}>
                  <Ico n={it.i} s={16} className={it.on ? 'text-accent-soft' : 'text-dim'} />
                  <span className="flex-1 truncate">{it.l}</span>
                  {it.b && <span className="rounded-full px-1.5 text-[10.5px] font-medium leading-[17px]" style={tint(it.bt ?? 'gray', 0.18)}>{it.b}</span>}
                </div>
              ))}
            </div>
          ))}
        </div>
        <div className="px-3 pb-3">{side}</div>
        <div className="flex h-[58px] items-center gap-2.5 border-t border-line px-4">
          <Av i="LB" t="red" s={30} />
          <span className="min-w-0 flex-1">
            <span className="block text-[12.5px] font-medium text-white">Laura Bennett</span>
            <span className="block text-[11px] text-dim">Operations lead</span>
          </span>
          <Ico n="dots" s={16} className="text-dim" />
        </div>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex h-[60px] shrink-0 items-center gap-3 border-b border-line px-5">
          <span className="flex items-center gap-2 text-[13px]">
            {crumb.map((c, i) => (
              <span key={c} className="flex items-center gap-2">
                {i > 0 && <Ico n="right" s={12} className="text-dim" />}
                <span className={i === crumb.length - 1 ? 'font-medium text-white' : 'text-dim'}>{c}</span>
              </span>
            ))}
          </span>
          <span className="flex-1" />
          <span className="flex h-[34px] w-[300px] items-center gap-2 rounded-full border border-line bg-base/70 px-3 text-[12.5px] text-dim">
            <Ico n="search" s={14} />
            <span className="flex-1">{search}</span>
            <span className="rounded-[5px] border border-line px-1.5 text-[10.5px]">⌘K</span>
          </span>
          <span className="grid h-[34px] w-[34px] place-items-center rounded-full border border-line text-muted"><Ico n="help" s={15} /></span>
          <span className="relative grid h-[34px] w-[34px] place-items-center rounded-full border border-line text-muted">
            <Ico n="bell" s={15} />
            <span className="absolute -right-1 -top-1 grid h-[16px] min-w-[16px] place-items-center rounded-full bg-accent px-1 text-[9.5px] font-medium text-white">{alerts}</span>
          </span>
          <span className="flex h-[34px] items-center gap-1.5 rounded-full bg-accent px-3.5 text-[12.5px] font-medium text-white"><Ico n="plus" s={14} />{action}</span>
        </div>
        <div className="flex min-h-0 flex-1">{children}</div>
      </div>
    </div>
  );
}

export function Main({ title, sub, tools, children }: { title: string; sub: string; tools: ReactNode; children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-3.5 p-5">
      <div className="flex items-end justify-between">
        <div>
          <div className="text-[21px] font-medium leading-tight tracking-tight text-white">{title}</div>
          <div className="mt-1 text-[12.5px] text-dim">{sub}</div>
        </div>
        <div className="flex items-center gap-2">{tools}</div>
      </div>
      {children}
    </div>
  );
}

export function Rail({ children }: { children: ReactNode }) {
  return <div className="flex w-[304px] shrink-0 flex-col gap-3.5 border-l border-line bg-base/40 p-4">{children}</div>;
}

export function RailTitle({ children, right }: { children: ReactNode; right?: ReactNode }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-[13.5px] font-medium text-white">{children}</span>
      <span className="text-[11.5px] text-dim">{right}</span>
    </div>
  );
}

export function Feed({ items }: { items: [Tone, string, string, string, string][] }) {
  return (
    <div className="flex flex-col">
      {items.map(([t, who, when, text, meta], i) => (
        <div key={i} className="sc-pop flex gap-2.5 pb-3" style={{ animationDelay: `${200 + i * 70}ms` }}>
          <span className="mt-[5px] flex flex-col items-center gap-1">
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: solid[t] }} />
            {i < items.length - 1 && <span className="w-px flex-1 bg-white/10" />}
          </span>
          <span className="min-w-0 flex-1">
            <span className="flex items-baseline gap-2">
              <span className="text-[12.5px] font-medium" style={{ color: fg[t] }}>{who}</span>
              <span className="text-[11px] text-dim">{when}</span>
            </span>
            <span className="mt-0.5 block text-[12px] leading-[1.4] text-muted">{text}</span>
            <span className="mt-0.5 block font-mono text-[10.5px] text-dim">{meta}</span>
          </span>
        </div>
      ))}
    </div>
  );
}

export function SidePlan({ label, value, p, note }: { label: string; value: string; p: number; note: string }) {
  return (
    <div className="rounded-[12px] border border-line bg-raised/70 p-3">
      <div className="flex items-center justify-between text-[11.5px]">
        <span className="text-muted">{label}</span>
        <span className="font-medium text-white">{value}</span>
      </div>
      <div className="mt-2"><Meter p={p} t="red" h={4} /></div>
      <div className="mt-2 text-[11px] text-dim">{note}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ CRM */

function Crm() {
  const cols: { name: string; total: string; n: number; t: Tone; deals: [string, string, string, number, string, Tone, string, string, Tone][] }[] = [
    { name: 'New lead', total: '$126,000', n: 12, t: 'blue', deals: [
      ['Brightline Dental', 'Annual service plan', '$38,000', 0.2, 'Inbound', 'blue', 'Call · Aug 14', 'MH', 'blue'],
      ['Cedar Ridge Homes', 'HVAC units, 14 homes', '$52,000', 0.25, 'Referral', 'violet', 'Send intro deck', 'PN', 'violet'],
      ['Oakfield Foods', 'Cold room upgrade', '$36,000', 0.15, 'Trade show', 'amber', 'Qualify budget', 'DO', 'amber'],
    ] },
    { name: 'Qualified', total: '$141,500', n: 8, t: 'amber', deals: [
      ['Summit Roofing', 'Warehouse retrofit', '$45,500', 0.45, 'Inbound', 'blue', 'Site visit · Aug 16', 'MH', 'blue'],
      ['Pinecrest Clinics', 'Service contract, 6 sites', '$96,000', 0.5, 'Expansion', 'green', 'Pricing review', 'EC', 'green'],
      ['Larkspur Hotels', 'Kitchen ventilation', '$31,200', 0.4, 'Outbound', 'gray', 'Demo · Aug 19', 'JW', 'red'],
    ] },
    { name: 'Proposal', total: '$118,000', n: 5, t: 'red', deals: [
      ['Harper & Lane Legal', 'Office fit-out', '$41,000', 0.65, 'Referral', 'violet', 'Follow up · 5 days', 'PN', 'violet'],
      ['Bluewater Marine', 'Dock ventilation', '$29,000', 0.6, 'Inbound', 'blue', 'Legal review', 'DO', 'amber'],
      ['Northgate Freight', 'Depot maintenance', '$48,000', 0.7, 'Expansion', 'green', 'Decision · Aug 22', 'EC', 'green'],
    ] },
    { name: 'Won', total: '$74,000', n: 3, t: 'green', deals: [
      ['Alder Street Bakery', 'Oven extraction', '$22,000', 1, 'Inbound', 'blue', 'Kickoff · Aug 18', 'MH', 'blue'],
      ['Ridgeview Fitness', 'Air handling, 2 gyms', '$52,000', 1, 'Referral', 'violet', 'Contract signed', 'PN', 'violet'],
    ] },
  ];
  return (
    <Shell app="Sales CRM" org="northfield-mechanical.com" crumb={['Workspace', 'Pipeline']} search="Search deals, accounts, contacts" action="New deal" alerts={5}
      nav={[
        { title: 'Workspace', items: [{ l: 'Dashboard', i: 'grid' }, { l: 'Pipeline', i: 'columns', on: true, b: '28' }, { l: 'Accounts', i: 'building' }, { l: 'Contacts', i: 'users' }, { l: 'Inbox', i: 'mail', b: '9', bt: 'red' }] },
        { title: 'Selling', items: [{ l: 'Quotes', i: 'file', b: '4' }, { l: 'Tasks', i: 'checkSq', b: '6', bt: 'amber' }, { l: 'Calendar', i: 'cal' }] },
        { title: 'Insights', items: [{ l: 'Forecast', i: 'line' }, { l: 'Reports', i: 'chart' }, { l: 'Settings', i: 'cog' }] },
      ]}
      side={<SidePlan label="Quarter target" value="$459k / $600k" p={0.76} note="76% of Q3 target · 38 days left" />}>
      <Main title="Sales pipeline" sub="28 open deals · $459,500 in pipeline · Q3, all owners"
        tools={<><Seg items={['Board', 'List', 'Forecast']} /><Btn icon="filter">Owner: All</Btn><Btn icon="cal">Q3</Btn></>}>
        <div className="flex gap-3.5">
          <Kpi label="Open pipeline" value="$459.5k" delta="+12%" sub="vs $410k last quarter" p={0.76} icon="dollar" />
          <Kpi label="Win rate" value="31%" delta="+4 pt" sub="Last 90 days · 64 closed" p={0.31} t="blue" icon="line" />
          <Kpi label="Average cycle" value="24 days" delta="-3 d" sub="Lead to signed contract" p={0.55} t="amber" icon="clock" />
          <Kpi label="Closing this month" value="9" delta="$212k" t="red" sub="3 need a next step" p={0.6} icon="flag" />
        </div>
        <div className="flex min-h-0 flex-1 gap-3">
          {cols.map((c, ci) => (
            <div key={c.name} className="flex min-w-0 flex-1 flex-col rounded-[14px] border border-line bg-base/50 p-2.5">
              <div className="flex items-center gap-2 px-1 pb-2.5 pt-1">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: solid[c.t] }} />
                <span className="whitespace-nowrap text-[13px] font-medium text-white">{c.name}</span>
                <span className="rounded-full bg-white/[0.08] px-1.5 text-[10.5px] leading-[17px] text-muted">{c.n}</span>
                <span className="flex-1" />
                <span className="text-[11.5px] text-dim tabular-nums">{c.total}</span>
              </div>
              <div className="flex flex-col gap-2.5">
                {c.deals.map(([co, deal, val, prob, src, st, next, who, wt], j) => (
                  <div key={co} className="sc-pop rounded-[11px] border border-line bg-raised p-3" style={{ animationDelay: `${ci * 70 + j * 90}ms` }}>
                    <div className="flex items-center gap-2">
                      <span className="grid h-[22px] w-[22px] place-items-center rounded-[6px] text-[10.5px] font-medium text-white" style={tint(c.t, 0.3)}>{co[0]}</span>
                      <span className="min-w-0 flex-1 truncate text-[12.5px] font-medium text-white">{co}</span>
                      <Ico n="dots" s={14} className="text-dim" />
                    </div>
                    <div className="mt-1.5 truncate text-[11.5px] text-muted">{deal}</div>
                    <div className="mt-2 flex items-baseline justify-between">
                      <span className="text-[15px] font-medium text-white tabular-nums">{val}</span>
                      <span className="text-[11px] text-dim tabular-nums">{Math.round(prob * 100)}%</span>
                    </div>
                    <div className="mt-1.5"><Meter p={prob} t={c.t} h={3} delay={ci * 70 + j * 90} /></div>
                    <div className="mt-2.5 flex items-center gap-1.5">
                      <Tag t={st}>{src}</Tag>
                      <span className="min-w-0 flex-1 truncate text-right text-[10.5px] text-dim">{next}</span>
                      <Av i={who} t={wt} s={20} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Main>
      <Rail>
        <RailTitle right="4 of 6 open">Today</RailTitle>
        <div className="flex flex-col gap-1.5">
          {[['Call Brightline Dental about service plan', '10:30 AM', false], ['Send revised quote to Pinecrest Clinics', '11:00 AM', false], ['Site visit prep: Summit Roofing', '1:00 PM', false], ['Log notes from Northgate Freight call', 'Done', true], ['Renewal reminder: Ridgeview Fitness', '4:15 PM', false]].map(([t, w, d]) => (
            <div key={t as string} className="flex items-center gap-2.5 rounded-[10px] border border-line bg-raised px-2.5 py-2">
              <span className={`grid h-[16px] w-[16px] place-items-center rounded-[5px] border ${d ? 'border-transparent bg-accent text-white' : 'border-white/25'}`}>{d && <Ico n="check" s={11} />}</span>
              <span className={`min-w-0 flex-1 truncate text-[12px] ${d ? 'text-dim line-through' : 'text-white'}`}>{t}</span>
              <span className="text-[10.5px] text-dim">{w}</span>
            </div>
          ))}
        </div>
        <RailTitle right="Live">Activity</RailTitle>
        <Feed items={[
          ['green', 'Deal won', '12m', 'Ridgeview Fitness signed the contract for air handling at 2 gyms.', '$52,000 · Priya Nair'],
          ['blue', 'Email opened', '40m', 'Harper & Lane Legal opened the proposal for the third time.', 'Proposal v2 · 3 views'],
          ['amber', 'Meeting booked', '1h', 'Site visit with Summit Roofing confirmed for Aug 16, 9:00 AM.', 'Calendar · Marcus Hale'],
          ['red', 'Deal at risk', '2h', 'Bluewater Marine has had no reply for 8 days.', 'Rule · stalled over 7 days'],
          ['violet', 'Note added', '3h', 'Cedar Ridge Homes wants phased delivery across 14 homes.', 'Call · 22 min'],
        ]} />
      </Rail>
    </Shell>
  );
}

/* ------------------------------------------------------------------ ERP */

function Erp() {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const rev = [48, 62, 55, 74, 68, 86, 79, 92, 84, 104, 96, 112];
  const exp = [36, 41, 44, 49, 47, 55, 58, 57, 61, 66, 63, 70];
  const inv: [string, string, string, string, string, string, Tone][] = [
    ['INV-1048', 'Oakfield Foods', 'Aug 02', 'Sep 01', '$12,480.00', 'Paid', 'green'],
    ['INV-1047', 'Summit Roofing', 'Aug 01', 'Aug 31', '$8,950.00', 'Open', 'amber'],
    ['INV-1046', 'Bluewater Marine', 'Jul 29', 'Aug 28', '$21,300.00', 'Paid', 'green'],
    ['INV-1045', 'Cedar Ridge Homes', 'Jul 12', 'Aug 11', '$4,120.00', 'Overdue', 'red'],
    ['INV-1044', 'Pinecrest Clinics', 'Jul 28', 'Aug 27', '$16,700.00', 'Open', 'amber'],
    ['INV-1043', 'Northgate Freight', 'Jul 25', 'Aug 24', '$9,860.00', 'Paid', 'green'],
  ];
  return (
    <Shell app="ERP" org="Northfield Mechanical, Inc." crumb={['Finance', 'Overview']} search="Search invoices, orders, suppliers" action="New invoice" alerts={3}
      nav={[
        { title: 'Finance', items: [{ l: 'Overview', i: 'grid', on: true }, { l: 'Invoices', i: 'file', b: '14', bt: 'amber' }, { l: 'Bills', i: 'wallet', b: '9', bt: 'red' }, { l: 'Banking', i: 'building' }, { l: 'Ledger', i: 'layers' }] },
        { title: 'Operations', items: [{ l: 'Sales orders', i: 'inbox', b: '21' }, { l: 'Purchasing', i: 'swap' }, { l: 'Inventory', i: 'box' }] },
        { title: 'Control', items: [{ l: 'Reports', i: 'chart' }, { l: 'Audit trail', i: 'shield' }, { l: 'Settings', i: 'cog' }] },
      ]}
      side={<SidePlan label="Month-end close" value="Day 3 of 5" p={0.6} note="12 of 20 close tasks completed" />}>
      <Main title="Finance overview" sub="Fiscal year 2026 · all entities · reconciled 2 minutes ago"
        tools={<><Seg items={['Month', 'Quarter', 'Year']} active={2} /><Btn icon="building">All entities</Btn><Btn icon="file">Export</Btn></>}>
        <div className="flex gap-3.5">
          <Kpi label="Revenue, year to date" value="$842,300" delta="+12.4%" sub="vs $749,400 last year" p={0.84} icon="dollar" />
          <Kpi label="Receivables" value="$196,120" delta="14 open" t="amber" sub="$4,120 overdue · DSO 31 days" p={0.42} icon="inbox" />
          <Kpi label="Payables" value="$88,460" delta="9 due" t="red" sub="$31,200 due this week" p={0.35} icon="wallet" />
          <Kpi label="Cash on hand" value="$312,900" delta="+$18k" t="blue" sub="3 accounts · runway 7.2 months" p={0.72} icon="building" />
        </div>
        <div className="flex h-[300px] gap-3.5">
          <Card className="flex-[1.75]" title="Revenue and expenses" right={<><span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-accent" />Revenue</span><span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-white/25" />Expenses</span><Btn>FY26</Btn></>}>
            <div className="relative h-full">
              <div className="absolute inset-0 flex flex-col justify-between pb-5 text-[10.5px] text-dim">
                {['$120k', '$90k', '$60k', '$30k', '0'].map((l) => (
                  <div key={l} className="flex items-center gap-2"><span className="w-8 text-right">{l}</span><span className="h-px flex-1 bg-white/[0.07]" /></div>
                ))}
              </div>
              <div className="absolute inset-0 flex items-end gap-2 pb-5 pl-11 pr-1">
                {months.map((m, i) => (
                  <div key={m} className="relative flex h-full flex-1 items-end justify-center gap-[3px]">
                    <span className="sc-grow w-[13px] rounded-t-[4px]" style={{ height: `${(rev[i] / 120) * 100}%`, backgroundColor: i === 9 ? '#E11D48' : i > 9 ? '#FF5C7A' : 'rgba(225,29,72,0.55)', animationDelay: `${i * 40}ms` }} />
                    <span className="sc-grow w-[13px] rounded-t-[4px] bg-white/20" style={{ height: `${(exp[i] / 120) * 100}%`, animationDelay: `${i * 40 + 60}ms` }} />
                    <span className={`absolute -bottom-5 text-[10.5px] ${i === 9 ? 'font-medium text-white' : 'text-dim'}`}>{m}</span>
                  </div>
                ))}
              </div>
              <div className="absolute left-[66%] top-[2%] rounded-[10px] border border-line bg-[#070A16] px-3 py-2 text-[11.5px] shadow-xl">
                <div className="flex items-center gap-2 text-white"><span className="h-2.5 w-[3px] rounded bg-accent" /><b className="font-medium tabular-nums">$104,200</b></div>
                <div className="mt-1 flex items-center gap-2 text-white"><span className="h-2.5 w-[3px] rounded bg-white/30" /><b className="font-medium tabular-nums">$66,480</b></div>
                <div className="mt-1 text-[10.5px] text-dim">October · margin 36%</div>
              </div>
            </div>
          </Card>
          <Card className="flex-1" title="Expenses by category" right="This year">
            <div className="flex h-full items-center gap-4">
              <svg viewBox="0 0 120 120" width={128} height={128} className="shrink-0">
                <circle cx="60" cy="60" r="44" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="15" />
                {([[0.42, '#E11D48', 0], [0.24, '#6C7CFF', 0.42], [0.18, '#FBBF24', 0.66], [0.1, '#34D399', 0.84]] as const).map(([p, c, o]) => (
                  <circle key={c} cx="60" cy="60" r="44" fill="none" stroke={c} strokeWidth="15" pathLength={1} strokeDasharray={`${p - 0.008} 1`} strokeDashoffset={-o} transform="rotate(-90 60 60)" />
                ))}
                <text x="60" y="58" textAnchor="middle" fontSize="15" fill="#fff" fontWeight="500">$667k</text>
                <text x="60" y="73" textAnchor="middle" fontSize="8.5" fill="#7A829D">total spend</text>
              </svg>
              <div className="flex flex-1 flex-col gap-2.5 text-[12px]">
                {([['Payroll', '$280k', '42%', 'red'], ['Materials', '$160k', '24%', 'blue'], ['Subcontract', '$120k', '18%', 'amber'], ['Fleet', '$67k', '10%', 'green'], ['Other', '$40k', '6%', 'gray']] as [string, string, string, Tone][]).map(([l, v, p, t]) => (
                  <div key={l} className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: solid[t] }} />
                    <span className="flex-1 text-muted">{l}</span>
                    <span className="text-white tabular-nums">{v}</span>
                    <span className="w-7 text-right text-dim tabular-nums">{p}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>
        <Card className="flex-1" pad={false} title="Recent invoices" right={<><Btn icon="filter">Status: All</Btn><span className="text-accent-soft">View all 148</span></>}>
          <div className="grid grid-cols-[110px_1fr_90px_90px_120px_100px_30px] items-center px-4 py-2 text-[11px] uppercase tracking-[0.08em] text-dim">
            <span>Invoice</span><span>Customer</span><span>Issued</span><span>Due</span><span className="text-right">Amount</span><span className="pl-5">Status</span><span />
          </div>
          {inv.map(([n, c, a, d, amt, s, t], i) => (
            <div key={n} className="sc-pop grid grid-cols-[110px_1fr_90px_90px_120px_100px_30px] items-center border-t border-line px-4 py-[7px] text-[12.5px]" style={{ animationDelay: `${i * 50}ms` }}>
              <span className="font-medium text-white">{n}</span>
              <span className="flex items-center gap-2 text-muted"><span className="grid h-[20px] w-[20px] place-items-center rounded-[6px] bg-white/[0.08] text-[10px] text-white">{c[0]}</span>{c}</span>
              <span className="text-dim">{a}</span>
              <span className={t === 'red' ? 'text-accent-soft' : 'text-dim'}>{d}</span>
              <span className="text-right text-white tabular-nums">{amt}</span>
              <span className="pl-5"><Tag t={t} dot>{s}</Tag></span>
              <Ico n="dots" s={14} className="text-dim" />
            </div>
          ))}
        </Card>
      </Main>
      <Rail>
        <RailTitle right="3 accounts">Bank accounts</RailTitle>
        <div className="flex flex-col gap-2">
          {([['Operating · 4471', '$214,380.12', '+$12,480 today', 'green'], ['Payroll · 9920', '$61,200.00', 'Next run Aug 15', 'blue'], ['Reserve · 0038', '$37,319.88', 'No movement', 'gray']] as [string, string, string, Tone][]).map(([n, v, d, t]) => (
            <div key={n} className="rounded-[11px] border border-line bg-raised p-3">
              <div className="flex items-center justify-between text-[11.5px] text-muted">{n}<Tag t={t} dot>{t === 'gray' ? 'Idle' : 'Synced'}</Tag></div>
              <div className="mt-1 text-[17px] font-light text-white tabular-nums">{v}</div>
              <div className="text-[11px] text-dim">{d}</div>
            </div>
          ))}
        </div>
        <RailTitle right="$31,200 this week">Bills due</RailTitle>
        <div className="flex flex-col">
          {([['Delmar Steel Supply', 'Due tomorrow', '$11,840.00', 'red'], ['Fleetline Leasing', 'Due Aug 14', '$6,200.00', 'amber'], ['Kessler Insulation', 'Due Aug 15', '$9,460.00', 'amber'], ['Harbor Tool Rental', 'Due Aug 21', '$3,700.00', 'gray'], ['Tri-County Utilities', 'Due Aug 24', '$1,912.40', 'gray']] as [string, string, string, Tone][]).map(([n, d, v, t]) => (
            <div key={n} className="flex items-center gap-2.5 border-t border-line py-2 first:border-t-0">
              <span className="h-7 w-[3px] rounded" style={{ backgroundColor: solid[t] }} />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[12px] text-white">{n}</span>
                <span className="block text-[10.5px] text-dim">{d}</span>
              </span>
              <span className="text-[12px] text-white tabular-nums">{v}</span>
            </div>
          ))}
        </div>
        <div className="mt-auto flex items-center gap-2.5 rounded-[11px] border border-accent/30 bg-accent/10 p-3 text-[11.5px] text-muted">
          <Ico n="shield" s={16} className="text-accent-soft" />
          <span>2 entries need approval before the books close.</span>
        </div>
      </Rail>
    </Shell>
  );
}

/* ----------------------------------------------------------- Management */

function Management() {
  const line = 'M0 150 L62 128 L124 137 L186 96 L248 104 L310 62 L372 71 L434 28 L496 14';
  const prev = 'M0 160 L62 150 L124 152 L186 130 L248 128 L310 108 L372 112 L434 92 L496 84';
  return (
    <Shell app="Operations" org="Northfield Mechanical, Inc." crumb={['Operations', 'Dashboard']} search="Search requests, people, documents" action="New request" alerts={7}
      nav={[
        { title: 'Workspace', items: [{ l: 'Dashboard', i: 'grid', on: true }, { l: 'Requests', i: 'inbox', b: '42' }, { l: 'Approvals', i: 'checkSq', b: '3', bt: 'red' }, { l: 'Calendar', i: 'cal' }] },
        { title: 'Company', items: [{ l: 'Teams', i: 'users' }, { l: 'Documents', i: 'file' }, { l: 'Assets', i: 'box' }, { l: 'Vendors', i: 'building' }] },
        { title: 'Insights', items: [{ l: 'Reports', i: 'chart' }, { l: 'Audit trail', i: 'shield' }, { l: 'Settings', i: 'cog' }] },
      ]}
      side={<SidePlan label="SLA this week" value="94.2%" p={0.94} note="Target 92% · 6 requests breached" />}>
      <Main title="Operations dashboard" sub="Week 29 · all departments · 5 locations"
        tools={<><Seg items={['This week', 'This month', 'Quarter']} /><Btn icon="filter">All departments</Btn></>}>
        <div className="flex gap-3.5">
          <Kpi label="Requests handled" value="1,284" delta="+8%" sub="vs 1,189 last week" p={0.8} icon="inbox" />
          <Kpi label="Waiting on approval" value="17" delta="3 yours" t="amber" sub="Oldest waiting 4 hours" p={0.34} icon="clock" />
          <Kpi label="Time to close" value="1.4 days" delta="-0.3 d" t="blue" sub="Median, all request types" p={0.62} icon="line" />
          <Kpi label="Open incidents" value="2" delta="1 high" t="red" sub="Both assigned · none breached" p={0.2} icon="flag" />
        </div>
        <div className="flex h-[296px] gap-3.5">
          <Card className="flex-[1.6]" title="Requests handled per week" right={<><span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-accent-soft" />This year</span><span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-white/25" />Last year</span></>}>
            <div className="flex h-full flex-col">
              <div className="flex items-baseline gap-2.5">
                <span className="text-[28px] font-light leading-none text-white tabular-nums">1,284</span>
                <Tag t="green">+8% vs last week</Tag>
                <span className="text-[11.5px] text-dim">318 closed today</span>
              </div>
              <svg viewBox="0 -6 496 196" preserveAspectRatio="none" className="mt-2 min-h-0 w-full flex-1">
                <defs>
                  <linearGradient id="sc-mg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#E11D48" stopOpacity="0.4" /><stop offset="1" stopColor="#E11D48" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {[0, 45, 90, 135, 180].map((y) => <line key={y} x1="0" x2="496" y1={y} y2={y} stroke="rgba(255,255,255,0.07)" vectorEffect="non-scaling-stroke" />)}
                <path d={prev} fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" />
                <path d={`${line} L496 180 L0 180 Z`} fill="url(#sc-mg)" className="sc-fade" />
                <path d={line} fill="none" stroke="#FF5C7A" strokeWidth="2.2" strokeLinejoin="round" pathLength={1} className="sc-draw" vectorEffect="non-scaling-stroke" />
              </svg>
              <div className="mt-1 flex justify-between text-[10.5px] text-dim">
                {['Wk 21', 'Wk 22', 'Wk 23', 'Wk 24', 'Wk 25', 'Wk 26', 'Wk 27', 'Wk 28', 'Wk 29'].map((w) => <span key={w}>{w}</span>)}
              </div>
            </div>
          </Card>
          <Card className="flex-1" pad={false} title="Approvals" right={<Tag t="red">3 waiting on you</Tag>}>
            {([['Purchase request', 'Facilities · $4,200', 'MH', 'Pending', 'amber'], ['New hire: field technician', 'Service · starts Aug 12', 'PN', 'Approved', 'green'], ['Vendor contract renewal', 'Procurement · 12 months', 'DO', 'Pending', 'amber'], ['Travel request', 'Sales · Denver, 3 days', 'EC', 'Approved', 'green'], ['Discount above 15%', 'Sales · Pinecrest Clinics', 'JW', 'Pending', 'amber']] as [string, string, string, string, Tone][]).map(([t, d, w, s, c], i) => (
              <div key={t} className="sc-pop flex items-center gap-2.5 border-t border-line px-4 py-[9px] first:border-t-0" style={{ animationDelay: `${i * 60}ms` }}>
                <Av i={w} t={c} s={26} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[12.5px] font-medium text-white">{t}</span>
                  <span className="block truncate text-[11px] text-dim">{d}</span>
                </span>
                <Tag t={c} dot>{s}</Tag>
              </div>
            ))}
          </Card>
        </div>
        <div className="flex min-h-0 flex-1 gap-3.5">
          <Card className="flex-[1.6]" pad={false} title="Departments" right={<span className="text-accent-soft">View all 9</span>}>
            <div className="grid grid-cols-[1.2fr_70px_70px_1fr_90px] items-center px-4 py-2 text-[11px] uppercase tracking-[0.08em] text-dim">
              <span>Department</span><span className="text-right">Open</span><span className="text-right">Closed</span><span className="pl-5">Workload</span><span className="text-right">SLA</span>
            </div>
            {([['Service', 'Marcus Hale', '14', '412', 0.86, '91%', 'red'], ['Sales', 'Emily Carter', '9', '268', 0.64, '96%', 'blue'], ['Warehouse', 'Daniel Ortiz', '11', '301', 0.72, '93%', 'amber'], ['Finance', 'Priya Nair', '5', '187', 0.41, '98%', 'green'], ['Facilities', 'James Whitfield', '3', '116', 0.28, '97%', 'violet']] as [string, string, string, string, number, string, Tone][]).map(([n, lead, o, c, p, sla, t], i) => (
              <div key={n} className="grid grid-cols-[1.2fr_70px_70px_1fr_90px] items-center border-t border-line px-4 py-[6.5px] text-[12.5px]">
                <span className="flex min-w-0 items-center gap-2.5"><span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: solid[t] }} /><span className="whitespace-nowrap text-white">{n}</span><span className="truncate text-[11px] text-dim">{lead}</span></span>
                <span className="text-right text-white tabular-nums">{o}</span>
                <span className="text-right text-muted tabular-nums">{c}</span>
                <span className="flex items-center gap-2 pl-5"><Meter p={p} t={t} delay={i * 70} /><span className="w-8 text-right text-[11px] text-dim tabular-nums">{Math.round(p * 100)}%</span></span>
                <span className="text-right text-white tabular-nums">{sla}</span>
              </div>
            ))}
          </Card>
          <Card className="flex-1" title="Requests by type" right="This week">
            <div className="flex h-full flex-col justify-between">
              {([['Purchases', 412, 0.92, 'red'], ['Maintenance', 338, 0.75, 'blue'], ['HR and hiring', 221, 0.5, 'amber'], ['IT access', 187, 0.42, 'green'], ['Travel', 126, 0.28, 'violet']] as [string, number, number, Tone][]).map(([l, v, p, t], i) => (
                <div key={l} className="flex items-center gap-3 text-[12px]">
                  <span className="w-[96px] shrink-0 whitespace-nowrap text-muted">{l}</span>
                  <Meter p={p} t={t} h={8} delay={i * 70} />
                  <span className="w-8 text-right text-white tabular-nums">{v}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </Main>
      <Rail>
        <div className="flex items-center gap-3 rounded-[12px] border border-accent/30 bg-accent/10 p-3">
          <span className="grid h-8 w-8 place-items-center rounded-[9px] bg-accent text-white"><Ico n="inbox" s={16} /></span>
          <span className="flex-1">
            <span className="block text-[12.5px] font-medium text-white">3 approvals need you</span>
            <span className="block text-[11px] text-accent-soft">Oldest waiting 4 hours</span>
          </span>
          <Ico n="right" s={14} className="text-accent-soft" />
        </div>
        <RailTitle right="Live">Activity</RailTitle>
        <Feed items={[
          ['amber', 'Purchase request', 'now', 'Marcus Hale requested a pipe threading machine for the service team.', 'REQ-4821 · waiting on approval'],
          ['green', 'Approved', '12m', 'New hire for field technician approved by Finance.', 'REQ-4809 · 2 of 2 approvers'],
          ['blue', 'Document signed', '40m', 'Vendor agreement with Delmar Steel Supply signed by both parties.', 'DOC-1177 · 12 months'],
          ['red', 'Incident opened', '1h', 'Loading dock door 3 reported out of service at the Reno warehouse.', 'INC-0092 · high priority'],
          ['violet', 'Asset assigned', '2h', 'Service van 14 assigned to James Whitfield.', 'AST-0314 · Austin'],
          ['green', 'Closed', '3h', 'Travel request for the Denver site visit closed and reimbursed.', 'REQ-4770 · 1.2 days'],
        ]} />
      </Rail>
    </Shell>
  );
}

/* ------------------------------------------------------------ Logistics */

function Logistics() {
  const routes: { d: string; c: string; on?: boolean }[] = [
    { d: 'M120 280 C180 250 220 214 270 196 S390 206 450 160 S580 96 640 62', c: '#FF5C7A', on: true },
    { d: 'M270 196 C350 226 450 262 560 250 S690 214 740 226', c: '#6C7CFF' },
    { d: 'M120 280 C180 304 260 312 330 296', c: '#34D399' },
  ];
  const cities: [number, number, string][] = [[120, 280, 'Houston'], [270, 196, 'Dallas'], [330, 296, 'San Antonio'], [450, 160, 'Oklahoma City'], [640, 62, 'Kansas City'], [740, 226, 'Memphis']];
  const rows: [string, string, string, string, string, string, Tone, number][] = [
    ['SH-2041', 'Houston → Kansas City', 'James Whitfield', 'Truck 14 · 53 ft', 'Today, 4:20 PM', 'In transit', 'blue', 0.66],
    ['SH-2044', 'Dallas → Memphis', 'Ana Ribeiro', 'Truck 08 · reefer', 'Delivered 9:12 AM', 'Delivered', 'green', 1],
    ['SH-2047', 'Austin → Denver', 'Tom Keller', 'Truck 21 · flatbed', 'Tomorrow, +3 h', 'Delayed', 'red', 0.43],
    ['SH-2050', 'Houston → Atlanta', 'Grace Lin', 'Truck 05 · 53 ft', 'Thu, 11:00 AM', 'In transit', 'blue', 0.52],
    ['SH-2053', 'San Antonio → Phoenix', 'Omar Haddad', 'Truck 17 · 48 ft', 'Dock 4 · loading', 'Loading', 'amber', 0.12],
    ['SH-2056', 'Dallas → St. Louis', 'Maya Brooks', 'Truck 11 · 53 ft', 'Delivered yesterday', 'Delivered', 'green', 1],
  ];
  return (
    <Shell app="Logistics" org="Northgate Freight Co." crumb={['Dispatch', 'Shipments']} search="Search shipments, drivers, orders" action="New shipment" alerts={4}
      nav={[
        { title: 'Dispatch', items: [{ l: 'Overview', i: 'grid' }, { l: 'Shipments', i: 'truck', on: true, b: '24' }, { l: 'Orders', i: 'inbox', b: '61' }, { l: 'Routes', i: 'route' }, { l: 'Live map', i: 'pin' }] },
        { title: 'Fleet', items: [{ l: 'Vehicles', i: 'box', b: '32' }, { l: 'Drivers', i: 'users' }, { l: 'Maintenance', i: 'cog', b: '2', bt: 'amber' }] },
        { title: 'Back office', items: [{ l: 'Billing', i: 'wallet' }, { l: 'Documents', i: 'file' }, { l: 'Reports', i: 'chart' }] },
      ]}
      side={<SidePlan label="Fleet in use" value="27 of 32" p={0.84} note="3 available · 2 in maintenance" />}>
      <Main title="Shipments" sub="24 active · 6 arriving today · 1 delayed"
        tools={<><Seg items={['Map', 'Table', 'Timeline']} /><Btn icon="filter">Status: Active</Btn><Btn icon="cal">Today</Btn></>}>
        <div className="flex gap-3.5">
          <Kpi label="Active shipments" value="24" delta="+3" sub="6 arriving today" p={0.75} icon="truck" />
          <Kpi label="On time this week" value="96%" delta="+2 pt" t="blue" sub="128 loads delivered" p={0.96} icon="clock" />
          <Kpi label="Delayed" value="1" delta="+3 h" t="red" sub="SH-2047 · weather on I-25" p={0.08} icon="flag" />
          <Kpi label="Cost per mile" value="$2.14" delta="-$0.06" t="amber" sub="Fuel 38% · labor 41%" p={0.58} icon="dollar" />
        </div>
        <div className="relative h-[330px] overflow-hidden rounded-[14px] border border-line bg-base">
          <svg viewBox="0 0 838 330" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
            <defs>
              <pattern id="sc-lg" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="rgba(255,255,255,0.045)" /></pattern>
            </defs>
            <rect width="838" height="330" fill="url(#sc-lg)" />
            <path d="M0 230 C130 190 210 300 370 270 S620 180 838 236 V330 H0Z" fill="rgba(108,124,255,0.06)" />
            <path d="M0 100 C150 136 250 64 420 92 S690 54 838 82" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="12" />
            <path d="M330 0 C310 110 370 220 340 330" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="9" />
            <path d="M560 0 C590 100 540 210 600 330" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="7" />
            {routes.map((r) => (
              <g key={r.d}>
                <path d={r.d} fill="none" stroke={r.c} strokeOpacity={0.22} strokeWidth={r.on ? 3 : 2} />
                <path d={r.d} fill="none" stroke={r.c} strokeWidth={r.on ? 3 : 2} strokeLinecap="round" pathLength={1} className="sc-draw" strokeDasharray={r.on ? undefined : '0.02 0.02'} />
              </g>
            ))}
            {cities.map(([x, y, n]) => (
              <g key={n}>
                <circle cx={x} cy={y} r="5" fill="#10152A" stroke="#fff" strokeWidth="1.6" />
                <text x={n === 'Houston' ? x - 10 : n === 'Dallas' || n === 'Memphis' ? x : x + 10} y={y + (n === 'Oklahoma City' ? 22 : n === 'Dallas' || n === 'Memphis' ? -12 : 4)} fontSize="11.5" fill="#A7AEC6" textAnchor={n === 'Houston' ? 'end' : n === 'Dallas' || n === 'Memphis' ? 'middle' : 'start'}>{n}</text>
              </g>
            ))}
            <circle cx="450" cy="160" r="18" fill="#E11D48" opacity="0.25" className="sc-ping" />
            <circle cx="450" cy="160" r="7.5" fill="#E11D48" stroke="#fff" strokeWidth="2" />
            <circle cx="560" cy="250" r="5.5" fill="#6C7CFF" stroke="#fff" strokeWidth="1.6" />
            <circle cx="232" cy="307" r="5.5" fill="#34D399" stroke="#fff" strokeWidth="1.6" />
          </svg>
          <div className="absolute left-3 top-3 flex gap-2">
            <Btn icon="layers">Layers</Btn><Btn icon="route">3 routes shown</Btn>
          </div>
          <div className="absolute left-[24%] top-[9%] w-[236px] rounded-[11px] border border-line bg-[#070A16]/95 p-3 shadow-xl">
            <div className="flex items-center gap-2"><Av i="JW" t="blue" s={26} /><span className="flex-1"><span className="block whitespace-nowrap text-[12.5px] font-medium text-white">SH-2041 · Truck 14</span><span className="block text-[10.5px] text-dim">James Whitfield</span></span><Tag t="blue" dot>Moving</Tag></div>
            <div className="mt-2.5 grid grid-cols-3 gap-2 border-t border-line pt-2 text-[10.5px] text-dim">
              <span><b className="block text-[12.5px] font-medium text-white">62 mph</b>Speed</span>
              <span><b className="block text-[12.5px] font-medium text-white">184 mi</b>To go</span>
              <span><b className="block text-[12.5px] font-medium text-white">4:20 PM</b>ETA</span>
            </div>
          </div>
          <div className="absolute right-3 top-3 flex items-center gap-3 rounded-[9px] border border-line bg-[#070A16]/90 px-3 py-1.5 text-[11px]">
            {([['In transit', 'blue'], ['Selected', 'red'], ['Delivered', 'green']] as [string, Tone][]).map(([l, t]) => (
              <span key={l} className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full" style={{ backgroundColor: solid[t] }} />{l}</span>
            ))}
          </div>
          <div className="absolute bottom-3 right-3 flex flex-col overflow-hidden rounded-[9px] border border-line bg-[#070A16]/90 text-muted">
            <span className="grid h-7 w-7 place-items-center border-b border-line"><Ico n="plus" s={13} /></span>
            <span className="grid h-7 w-7 place-items-center text-[15px] leading-none">−</span>
          </div>
        </div>
        <Card className="flex-1" pad={false}>
          <div className="grid grid-cols-[86px_1.25fr_1fr_1fr_1fr_100px_110px] items-center px-4 py-2 text-[11px] uppercase tracking-[0.08em] text-dim">
            <span>Shipment</span><span>Route</span><span>Driver</span><span>Vehicle</span><span>ETA</span><span>Status</span><span>Progress</span>
          </div>
          {rows.map(([id, route, drv, veh, eta, s, t, p], i) => (
            <div key={id} className={`grid grid-cols-[86px_1.25fr_1fr_1fr_1fr_100px_110px] items-center border-t border-line px-4 py-[6.5px] text-[12.5px] ${i === 0 ? 'bg-accent/[0.07]' : ''}`}>
              <span className="font-medium text-white">{id}</span>
              <span className="text-muted">{route}</span>
              <span className="flex items-center gap-2 text-muted"><Av i={drv.split(' ').map((w) => w[0]).join('')} t={t} s={20} />{drv}</span>
              <span className="text-dim">{veh}</span>
              <span className={t === 'red' ? 'text-accent-soft' : 'text-muted'}>{eta}</span>
              <span><Tag t={t} dot>{s}</Tag></span>
              <span className="flex items-center gap-2"><Meter p={p} t={t} delay={i * 60} /><span className="w-7 text-right text-[11px] text-dim tabular-nums">{Math.round(p * 100)}%</span></span>
            </div>
          ))}
        </Card>
      </Main>
      <Rail>
        <RailTitle right={<Tag t="blue" dot>In transit</Tag>}>SH-2041</RailTitle>
        <div className="rounded-[12px] border border-line bg-raised p-3">
          <div className="flex items-center justify-between text-[12px]"><span className="text-white">Houston, TX</span><Ico n="right" s={13} className="text-dim" /><span className="text-white">Kansas City, MO</span></div>
          <div className="mt-2.5"><Meter p={0.66} t="blue" h={5} /></div>
          <div className="mt-2 flex justify-between text-[10.5px] text-dim"><span>560 of 744 mi</span><span>ETA today, 4:20 PM</span></div>
          <div className="mt-3 grid grid-cols-3 gap-2 border-t border-line pt-2.5 text-[10.5px] text-dim">
            <span><b className="block text-[12.5px] font-medium text-white">18 pallets</b>Load</span>
            <span><b className="block text-[12.5px] font-medium text-white">31,400 lb</b>Weight</span>
            <span><b className="block text-[12.5px] font-medium text-white">36 °F</b>Reefer</span>
          </div>
        </div>
        <RailTitle right="5 stops">Timeline</RailTitle>
        <Feed items={[
          ['green', 'Picked up', '6:05 AM', 'Loaded at Houston distribution center, dock 7.', 'BOL-88213 signed'],
          ['green', 'Departed Dallas', '10:42 AM', 'Fuel stop and 30-minute driver break completed.', 'HOS 5 h 10 m remaining'],
          ['red', 'Oklahoma City', 'now', 'Passing I-35 north at 62 mph. No incidents reported.', 'GPS updated 20 s ago'],
          ['gray', 'Wichita checkpoint', '2:10 PM', 'Scheduled weigh station and temperature check.', 'Planned'],
          ['gray', 'Kansas City', '4:20 PM', 'Delivery window 4:00 to 6:00 PM, receiver notified.', 'Dock 2 reserved'],
        ]} />
        <div className="mt-auto flex items-center gap-2.5 rounded-[11px] border border-line bg-raised p-3">
          <Av i="JW" t="blue" s={30} />
          <span className="flex-1"><span className="block text-[12.5px] font-medium text-white">James Whitfield</span><span className="block text-[11px] text-dim">4.9 rating · 212 loads this year</span></span>
          <span className="grid h-8 w-8 place-items-center rounded-full border border-line text-muted"><Ico n="phone" s={14} /></span>
        </div>
      </Rail>
    </Shell>
  );
}

/* ------------------------------------------------------------- Projects */

function Projects() {
  const rows: [string, string, string, number, number, number, Tone, string][] = [
    ['Discovery and scope', 'Laura Bennett', 'LB', 0, 14, 1, 'blue', 'Done'],
    ['Interface design', 'Priya Nair', 'PN', 9, 18, 0.85, 'red', '85%'],
    ['Data migration', 'Daniel Ortiz', 'DO', 22, 17, 0.45, 'amber', '45%'],
    ['Core modules', 'Marcus Hale', 'MH', 14, 34, 0.5, 'green', '50%'],
    ['Integrations', 'Emily Carter', 'EC', 34, 20, 0.2, 'violet', '20%'],
    ['User testing', 'Priya Nair', 'PN', 48, 14, 0, 'blue', 'Planned'],
    ['Training and go-live', 'Laura Bennett', 'LB', 58, 10, 0, 'red', 'Planned'],
  ];
  return (
    <Shell app="Projects" org="Pinecrest Clinics" crumb={['Portfolio', 'Scheduling system', 'Timeline']} search="Search tasks, files, people" action="New task" alerts={6}
      nav={[
        { title: 'Project', items: [{ l: 'Overview', i: 'grid' }, { l: 'Timeline', i: 'line', on: true }, { l: 'Tasks', i: 'checkSq', b: '38' }, { l: 'Board', i: 'columns' }, { l: 'Files', i: 'file', b: '112' }] },
        { title: 'Delivery', items: [{ l: 'Milestones', i: 'flag', b: '2', bt: 'amber' }, { l: 'Team', i: 'users' }, { l: 'Budget', i: 'wallet' }, { l: 'Risks', i: 'shield', b: '1', bt: 'red' }] },
        { title: 'Client', items: [{ l: 'Client portal', i: 'building' }, { l: 'Reports', i: 'chart' }] },
      ]}
      side={<SidePlan label="Sprint 5" value="Day 6 of 10" p={0.6} note="21 of 34 points completed" />}>
      <Main title="Delivery timeline" sub="Scheduling system · week 5 of 8 · next gate: design approval, Aug 15"
        tools={<><Seg items={['Weeks', 'Months']} /><Btn icon="filter">All owners</Btn><Btn icon="file">Share</Btn></>}>
        <div className="flex gap-3.5">
          <Kpi label="Progress" value="62%" delta="On track" sub="Planned 60% by today" p={0.62} icon="line" />
          <Kpi label="Budget used" value="$58.4k" delta="of $96k" t="blue" sub="61% used · forecast $94k" p={0.61} icon="wallet" />
          <Kpi label="Open tasks" value="38" delta="6 due today" t="amber" sub="112 completed · 4 blocked" p={0.75} icon="checkSq" />
          <Kpi label="Hours logged" value="742 h" delta="+86 h" t="violet" sub="This week · 5 people" p={0.58} icon="clock" />
        </div>
        <Card className="flex-1" pad={false}>
          <div className="relative flex h-full flex-col">
            <div className="flex h-[40px] shrink-0 border-b border-line text-[11px] text-dim">
              <span className="flex w-[250px] shrink-0 items-center px-4 uppercase tracking-[0.08em]">Task</span>
              <span className="flex flex-1">
                {['Jul 21', 'Jul 28', 'Aug 4', 'Aug 11', 'Aug 18', 'Aug 25', 'Sep 1', 'Sep 8'].map((w, i) => (
                  <span key={w} className="flex flex-1 flex-col justify-center border-l border-line px-2"><span className="text-[10px] uppercase tracking-[0.08em]">Week {i + 1}</span><span className={i === 4 ? 'text-white' : ''}>{w}</span></span>
                ))}
              </span>
            </div>
            <div className="relative flex min-h-0 flex-1 flex-col">
              <div className="pointer-events-none absolute inset-y-0 left-[250px] right-0 flex">
                {Array.from({ length: 8 }).map((_, i) => <span key={i} className={`flex-1 border-l border-line ${i === 4 ? 'bg-accent/[0.05]' : ''}`} />)}
              </div>
              <div className="pointer-events-none absolute inset-y-0 z-10 w-px bg-accent" style={{ left: 'calc(250px + (100% - 250px) * 0.562)' }}>
                <span className="absolute -left-[22px] -top-[9px] rounded-full bg-accent px-2 text-[10px] font-medium leading-[18px] text-white">Today</span>
              </div>
              {rows.map(([n, who, ini, x, w, p, t, lbl], i) => (
                <div key={n} className="relative flex flex-1 items-center border-b border-line last:border-b-0">
                  <span className="flex w-[250px] shrink-0 items-center gap-2.5 px-4">
                    <Av i={ini} t={t} s={26} />
                    <span className="min-w-0"><span className="block truncate text-[12.5px] font-medium text-white">{n}</span><span className="block text-[11px] text-dim">{who}</span></span>
                  </span>
                  <span className="relative h-[30px] flex-1">
                    <span className="absolute inset-y-0 overflow-hidden rounded-[8px]" style={{ left: `${(x / 68) * 100}%`, width: `${(w / 68) * 100}%`, backgroundColor: `${solid[t]}33` }}>
                      <span className="sc-growx absolute inset-y-0 left-0 rounded-[8px]" style={{ width: `${p * 100}%`, backgroundColor: solid[t], opacity: 0.9, animationDelay: `${i * 70}ms` }} />
                      <span className="absolute inset-0 flex items-center px-2.5 text-[11px] font-medium text-white">{lbl}</span>
                    </span>
                    {i === 1 && <span className="absolute top-1/2 h-3 w-3 -translate-y-1/2 rotate-45 border-2 border-white bg-accent" style={{ left: `${(28 / 68) * 100}%` }} />}
                    {i === 5 && <span className="absolute top-1/2 h-3 w-3 -translate-y-1/2 rotate-45 border-2 border-white bg-[#6C7CFF]" style={{ left: `${(63 / 68) * 100}%` }} />}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </Main>
      <Rail>
        <RailTitle right="2 of 4 reached">Milestones</RailTitle>
        <div className="flex flex-col gap-1.5">
          {([['Scope approved', 'Jul 25', 'Reached', 'green'], ['Design approved', 'Aug 15', 'In 4 days', 'amber'], ['Working version in staging', 'Aug 29', 'Planned', 'gray'], ['Go-live', 'Sep 12', 'Planned', 'gray']] as [string, string, string, Tone][]).map(([n, d, s, t]) => (
            <div key={n} className="flex items-center gap-2.5 rounded-[10px] border border-line bg-raised px-2.5 py-2">
              <span className="h-2.5 w-2.5 rotate-45" style={{ backgroundColor: solid[t] }} />
              <span className="min-w-0 flex-1"><span className="block truncate text-[12px] text-white">{n}</span><span className="block text-[10.5px] text-dim">{d}</span></span>
              <Tag t={t}>{s}</Tag>
            </div>
          ))}
        </div>
        <RailTitle right="5 people">Team workload</RailTitle>
        <div className="flex flex-col gap-2.5">
          {([['Marcus Hale', 'MH', '38 h', 0.95, 'green'], ['Priya Nair', 'PN', '34 h', 0.85, 'red'], ['Daniel Ortiz', 'DO', '29 h', 0.72, 'amber'], ['Emily Carter', 'EC', '22 h', 0.55, 'violet'], ['Laura Bennett', 'LB', '14 h', 0.35, 'blue']] as [string, string, string, number, Tone][]).map(([n, ini, h, p, t], i) => (
            <div key={n} className="flex items-center gap-2.5">
              <Av i={ini} t={t} s={24} />
              <span className="flex-1"><span className="flex justify-between text-[11.5px]"><span className="text-white">{n}</span><span className="text-dim tabular-nums">{h}</span></span><span className="mt-1 block"><Meter p={p} t={t} h={4} delay={i * 70} /></span></span>
            </div>
          ))}
        </div>
        <RailTitle right="Live">Recent updates</RailTitle>
        <Feed items={[
          ['red', 'Priya Nair', '20m', 'Uploaded the booking flow designs for client review.', '14 screens · v3'],
          ['green', 'Marcus Hale', '1h', 'Closed 4 tasks in Core modules: provider calendars.', 'PR-212 merged'],
          ['amber', 'Daniel Ortiz', '3h', 'Flagged 320 duplicate patient records in the legacy export.', 'Risk R-07 opened'],
        ]} />
      </Rail>
    </Shell>
  );
}

/* ------------------------------------------------------------ Inventory */

function Inventory() {
  const rows: [string, string, string, string, string, string, number, string, string, Tone][] = [
    ['BRK-4010', 'Steel bracket 40 mm', 'Hardware', 'Austin, TX', '4,820', '310', 0.82, '1,200', 'In stock', 'green'],
    ['HNG-2204', 'Door hinge, brushed', 'Hardware', 'Austin, TX', '310', '120', 0.18, '400', 'Low', 'amber'],
    ['SCR-0832', 'Wood screw 8 x 32', 'Fasteners', 'Reno, NV', '12,400', '2,050', 0.64, '5,000', 'In stock', 'green'],
    ['SLD-1150', 'Drawer slide 500 mm', 'Hardware', 'Reno, NV', '42', '40', 0.05, '250', 'Reorder', 'red'],
    ['PNL-7781', 'MDF panel 18 mm', 'Panels', 'Columbus, OH', '1,960', '480', 0.47, '900', 'In stock', 'green'],
    ['HDL-3306', 'Cabinet handle, matte', 'Hardware', 'Columbus, OH', '6,150', '720', 0.91, '1,500', 'In stock', 'green'],
    ['GLU-0045', 'Wood glue 1 gal', 'Consumables', 'Austin, TX', '128', '36', 0.22, '150', 'Low', 'amber'],
    ['EDG-5512', 'Edge banding 22 mm', 'Consumables', 'Reno, NV', '3,340', '260', 0.7, '800', 'In stock', 'green'],
    ['LEG-0910', 'Adjustable leg 100 mm', 'Hardware', 'Columbus, OH', '96', '90', 0.09, '300', 'Reorder', 'red'],
  ];
  const grid = 'grid grid-cols-[86px_minmax(0,1fr)_116px_76px_150px_90px_96px] items-center';
  return (
    <Shell app="Inventory" org="Hartwell Cabinet Supply" crumb={['Warehouse', 'Stock']} search="Search SKUs, suppliers, orders" action="Receive stock" alerts={5}
      nav={[
        { title: 'Warehouse', items: [{ l: 'Overview', i: 'grid' }, { l: 'Stock', i: 'box', on: true, b: '2,410' }, { l: 'Receiving', i: 'inbox', b: '12' }, { l: 'Transfers', i: 'swap', b: '4' }, { l: 'Cycle counts', i: 'checkSq' }] },
        { title: 'Supply', items: [{ l: 'Purchase orders', i: 'file', b: '9' }, { l: 'Suppliers', i: 'building' }, { l: 'Reorder rules', i: 'flag', b: '5', bt: 'red' }] },
        { title: 'Insights', items: [{ l: 'Reports', i: 'chart' }, { l: 'Locations', i: 'pin' }, { l: 'Settings', i: 'cog' }] },
      ]}
      side={<SidePlan label="Storage used" value="71%" p={0.71} note="Reno 84% · Austin 66% · Columbus 62%" />}>
      <Main title="Stock by warehouse" sub="3 warehouses · 2,410 SKUs · last count synced 5 minutes ago"
        tools={<><Seg items={['All', 'Austin', 'Reno', 'Columbus']} /><Btn icon="filter">Category</Btn><Btn icon="file">Export</Btn></>}>
        <div className="flex gap-3.5">
          <Kpi label="Units on hand" value="58,120" delta="+1,240" sub="Received today · 3 deliveries" p={0.71} icon="box" />
          <Kpi label="Stock value" value="$1.26M" delta="+2.1%" t="blue" sub="At average cost" p={0.66} icon="dollar" />
          <Kpi label="Low stock" value="37" delta="5 reorder" t="amber" sub="Below reorder point" p={0.3} icon="flag" />
          <Kpi label="Inbound" value="12 orders" delta="2 late" t="red" sub="Next arrival Tue, 8:00 AM" p={0.5} icon="truck" />
        </div>
        <Card className="flex-1" pad={false} title="Items" right={<><Btn icon="filter">Status: All</Btn><span>1 to 9 of 2,410</span></>}>
          <div className={`${grid} px-4 py-2 text-[11px] uppercase tracking-[0.08em] text-dim`}>
            <span>SKU</span><span>Item</span><span>Warehouse</span><span className="text-right">On hand</span><span className="pl-6">Level</span><span className="text-right">Reorder at</span><span className="pl-4">Status</span>
          </div>
          {rows.map(([sku, item, cat, wh, qty, , p, ro, s, t], i) => (
            <div key={sku} className={`sc-pop ${grid} border-t border-line px-4 py-[10px] text-[12.5px]`} style={{ animationDelay: `${i * 45}ms` }}>
              <span className="font-mono text-[11.5px] text-muted">{sku}</span>
              <span className="flex min-w-0 items-center gap-2.5 pr-3"><span className="grid h-[26px] w-[26px] shrink-0 place-items-center rounded-[7px] bg-white/[0.07] text-dim"><Ico n="box" s={13} /></span><span className="min-w-0"><span className="block truncate font-medium leading-tight text-white">{item}</span><span className="block text-[10.5px] leading-tight text-dim">{cat}</span></span></span>
              <span className="text-muted">{wh}</span>
              <span className="text-right text-white tabular-nums">{qty}</span>
              <span className="flex items-center gap-2 pl-6"><Meter p={p} t={t} delay={i * 45} /><span className="w-8 text-right text-[11px] text-dim tabular-nums">{Math.round(p * 100)}%</span></span>
              <span className="text-right text-dim tabular-nums">{ro}</span>
              <span className="pl-4"><Tag t={t} dot>{s}</Tag></span>
            </div>
          ))}
        </Card>
      </Main>
      <Rail>
        <RailTitle right="5 items">Reorder now</RailTitle>
        <div className="flex flex-col gap-1.5">
          {([['Drawer slide 500 mm', '42 left · 6 days of stock', '500'], ['Adjustable leg 100 mm', '96 left · 9 days of stock', '600'], ['Door hinge, brushed', '310 left · 12 days of stock', '800']] as [string, string, string][]).map(([n, d, q]) => (
            <div key={n} className="flex items-center gap-2.5 rounded-[10px] border border-line bg-raised px-2.5 py-2">
              <span className="h-8 w-[3px] rounded bg-accent" />
              <span className="min-w-0 flex-1"><span className="block truncate text-[12px] text-white">{n}</span><span className="block text-[10.5px] text-dim">{d}</span></span>
              <span className="rounded-full bg-accent px-2.5 text-[10.5px] font-medium leading-[22px] text-white">Order {q}</span>
            </div>
          ))}
        </div>
        <RailTitle right="58,120 units">By warehouse</RailTitle>
        <div className="flex flex-col gap-3 rounded-[12px] border border-line bg-raised p-3">
          {([['Austin, TX', '21,480', 0.66, 'red'], ['Reno, NV', '24,310', 0.84, 'blue'], ['Columbus, OH', '12,330', 0.62, 'green']] as [string, string, number, Tone][]).map(([n, v, p, t], i) => (
            <div key={n}>
              <div className="flex justify-between text-[11.5px]"><span className="text-white">{n}</span><span className="text-dim tabular-nums">{v} units · {Math.round(p * 100)}% full</span></div>
              <div className="mt-1.5"><Meter p={p} t={t} h={6} delay={i * 80} /></div>
            </div>
          ))}
        </div>
        <RailTitle right="12 orders">Inbound</RailTitle>
        <Feed items={[
          ['green', 'PO-3381 received', '25m', 'Delmar Steel Supply: 1,240 brackets checked in at Austin.', 'Dock 2 · no discrepancies'],
          ['blue', 'PO-3379 in transit', '2h', 'Kessler Panels: 400 MDF panels, arriving Tue 8:00 AM.', 'Carrier Northgate · SH-2050'],
          ['red', 'PO-3374 late', '1d', 'Vireo Hardware: drawer slides delayed by 3 days.', 'Supplier notified'],
          ['amber', 'Transfer TR-118', '1d', '600 handles moving from Columbus to Reno.', 'Picked · awaiting truck'],
        ]} />
      </Rail>
    </Shell>
  );
}

/* ----------------------------------------------------------- Mobile apps */

function Phone({ label, note, children, lift = false }: { label: string; note: string; children: ReactNode; lift?: boolean }) {
  return (
    <div className={`sc-pop flex flex-col items-center ${lift ? '-mt-8' : ''}`}>
      <div className="relative h-[664px] w-[326px] rounded-[46px] border border-white/15 bg-base p-[9px] shadow-[0_40px_90px_-30px_rgba(0,0,0,0.9)]">
        <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[38px] border border-line bg-surface text-[12.5px] leading-snug text-muted">
          <div className="flex h-[40px] shrink-0 items-center justify-between px-6 text-[11.5px] font-medium text-white">
            <span>9:41</span>
            <span className="absolute left-1/2 top-[9px] h-[22px] w-[92px] -translate-x-1/2 rounded-full bg-base" />
            <span className="flex items-center gap-1.5">
              <span className="flex items-end gap-[2px]">{[5, 7, 9, 11].map((h) => <span key={h} className="w-[3px] rounded-[1px] bg-white" style={{ height: h }} />)}</span>
              <span className="h-[10px] w-[20px] rounded-[3px] border border-white/60 p-[1px]"><span className="block h-full w-[72%] rounded-[1px] bg-white" /></span>
            </span>
          </div>
          {children}
          <span className="absolute bottom-[7px] left-1/2 h-[4px] w-[112px] -translate-x-1/2 rounded-full bg-white/30" />
        </div>
      </div>
      <div className="mt-5 text-center">
        <div className="text-[15px] font-medium text-white">{label}</div>
        <div className="mt-0.5 text-[12.5px] text-dim">{note}</div>
      </div>
    </div>
  );
}

function Tabs({ items, on }: { items: [string, string][]; on: number }) {
  return (
    <div className="flex h-[62px] shrink-0 items-start justify-around border-t border-line bg-base/70 px-3 pt-2.5">
      {items.map(([l, i], k) => (
        <span key={l} className={`flex flex-col items-center gap-1 text-[10px] ${k === on ? 'text-accent-soft' : 'text-dim'}`}>
          <Ico n={i} s={17} />
          {l}
        </span>
      ))}
    </div>
  );
}

function MobileApps() {
  const jobs: [string, string, string, string, Tone][] = [
    ['8:30 AM', 'Rooftop unit, no cooling', 'Harlow Home Goods · 4.2 mi', 'In progress', 'blue'],
    ['11:00 AM', 'Quarterly maintenance', 'Calder & Finch Retail · 7.8 mi', 'Next', 'amber'],
    ['1:30 PM', 'Thermostat replacement', 'Brightwell Logistics · 3.1 mi', 'Scheduled', 'gray'],
    ['3:45 PM', 'Leak inspection', 'Stonefield Properties · 9.4 mi', 'Scheduled', 'gray'],
  ];
  const steps: [string, string, boolean][] = [
    ['Order confirmed', 'Aug 12, 9:14 AM', true],
    ['Packed at Austin warehouse', 'Aug 12, 3:40 PM', true],
    ['Out for delivery', 'Today, 8:05 AM', true],
    ['Delivered', 'Expected by 2:30 PM', false],
  ];
  const approvals: [string, string, string, string, Tone][] = [
    ['Purchase order PO-2291', 'Northgate Paper Supply', '$18,420', 'MB', 'blue'],
    ['Time off, Aug 25 to 29', 'Daniel Ortiz · Field Eng.', '5 days', 'DO', 'violet'],
    ['Expense report, July', 'Ana Ribeiro · Sales', '$1,284', 'AR', 'amber'],
  ];
  return (
    <div className="relative flex h-[900px] w-[1440px] select-none items-center justify-center gap-[72px] overflow-hidden bg-surface">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(60%_100%_at_50%_0%,rgba(225,29,72,0.16),transparent)]" aria-hidden />

      <Phone label="Field technician app" note="Jobs, checklists and photos, with offline use">
        <div className="flex items-center justify-between px-5 pb-3 pt-2">
          <span>
            <span className="block text-[11.5px] text-dim">Thursday, Aug 14</span>
            <span className="block text-[19px] font-medium tracking-tight text-white">Today&apos;s jobs</span>
          </span>
          <Av i="TK" t="amber" s={34} />
        </div>
        <div className="mx-5 flex gap-2">
          {([['4', 'Jobs'], ['1', 'Done'], ['24.5 mi', 'Route']] as [string, string][]).map(([v, l]) => (
            <span key={l} className="flex-1 rounded-[12px] border border-line bg-raised px-3 py-2">
              <span className="block text-[15px] font-medium text-white">{v}</span>
              <span className="block text-[10.5px] text-dim">{l}</span>
            </span>
          ))}
        </div>
        <div className="mt-3 flex-1 space-y-2 px-5">
          {jobs.map(([time, title, where, st, t], i) => (
            <div key={title} className={`sc-pop rounded-[14px] border p-3 ${i === 0 ? 'border-accent/50 bg-accent/[0.08]' : 'border-line bg-raised'}`} style={{ animationDelay: `${i * 70}ms` }}>
              <div className="flex items-center justify-between">
                <span className="text-[11px] text-dim">{time}</span>
                <Tag t={t} dot>{st}</Tag>
              </div>
              <div className="mt-1 text-[13.5px] font-medium text-white">{title}</div>
              <div className="mt-0.5 flex items-center gap-1 text-[11.5px] text-dim"><Ico n="pin" s={12} />{where}</div>
              {i === 0 && (
                <div className="mt-2.5 flex gap-2">
                  <span className="inline-flex h-[32px] flex-1 items-center justify-center rounded-[10px] bg-accent text-[12px] font-medium text-white">Open checklist</span>
                  <span className="inline-flex h-[32px] items-center justify-center rounded-[10px] border border-line px-3 text-[12px] text-white">Navigate</span>
                </div>
              )}
            </div>
          ))}
        </div>
        <Tabs on={0} items={[['Jobs', 'checkSq'], ['Route', 'route'], ['Parts', 'box'], ['Profile', 'users']]} />
      </Phone>

      <Phone lift label="Customer app" note="Orders, tracking, invoices and support">
        <div className="px-5 pb-3 pt-2">
          <span className="block text-[11.5px] text-dim">Order SO-48231</span>
          <span className="block text-[19px] font-medium tracking-tight text-white">Arriving today</span>
        </div>
        <div className="relative mx-5 h-[150px] overflow-hidden rounded-[16px] border border-line bg-base">
          <svg viewBox="0 0 280 150" className="absolute inset-0 h-full w-full" aria-hidden>
            {[30, 70, 110].map((y) => <path key={y} d={`M0 ${y}H280`} stroke="rgba(255,255,255,0.06)" />)}
            {[50, 120, 190, 250].map((x) => <path key={x} d={`M${x} 0V150`} stroke="rgba(255,255,255,0.06)" />)}
            <path d="M28 120C70 118 76 70 120 70s60 -36 132 -42" fill="none" stroke="#6C7CFF" strokeWidth="3" strokeLinecap="round" pathLength={1} className="sc-draw" />
            <circle cx="28" cy="120" r="5" fill="#5B6384" />
            <circle cx="252" cy="28" r="6" fill="#E11D48" />
            <circle cx="252" cy="28" r="6" fill="none" stroke="#E11D48" className="sc-ping" />
            <circle cx="150" cy="58" r="7" fill="#fff" />
          </svg>
          <span className="absolute bottom-2 left-2 rounded-full bg-raised px-2.5 py-1 text-[11px] text-white">3 stops away · 2:10 PM to 2:30 PM</span>
        </div>
        <div className="mx-5 mt-3 flex-1 rounded-[16px] border border-line bg-raised p-3.5">
          {steps.map(([l, when, done], i) => (
            <div key={l} className="flex gap-3">
              <span className="flex flex-col items-center">
                <span className={`grid h-[18px] w-[18px] place-items-center rounded-full ${done ? 'bg-accent text-white' : 'border border-line text-dim'}`}>{done && <Ico n="check" s={11} />}</span>
                {i < steps.length - 1 && <span className={`w-px flex-1 ${done ? 'bg-accent/60' : 'bg-line'}`} />}
              </span>
              <span className="pb-3.5">
                <span className={`block text-[13px] font-medium leading-[18px] ${done ? 'text-white' : 'text-muted'}`}>{l}</span>
                <span className="block text-[11px] text-dim">{when}</span>
              </span>
            </div>
          ))}
          <div className="flex items-center justify-between border-t border-line pt-3 text-[12px]">
            <span>4 items · Invoice INV-2304</span>
            <span className="font-medium tabular-nums text-white">$1,286.40</span>
          </div>
          <span className="mt-3 flex h-[36px] items-center justify-center rounded-[11px] border border-line text-[12.5px] font-medium text-white">Message support</span>
        </div>
        <div className="h-3 shrink-0" />
        <Tabs on={1} items={[['Home', 'grid'], ['Orders', 'box'], ['Invoices', 'file'], ['Account', 'users']]} />
      </Phone>

      <Phone label="Manager app" note="Approvals and daily numbers from the main system">
        <div className="flex items-center justify-between px-5 pb-3 pt-2">
          <span>
            <span className="block text-[11.5px] text-dim">Redwood Packaging Co.</span>
            <span className="block text-[19px] font-medium tracking-tight text-white">Approvals</span>
          </span>
          <span className="relative grid h-[34px] w-[34px] place-items-center rounded-full border border-line text-muted">
            <Ico n="bell" s={15} />
            <span className="absolute -right-1 -top-1 grid h-[16px] min-w-[16px] place-items-center rounded-full bg-accent px-1 text-[9.5px] font-medium text-white">3</span>
          </span>
        </div>
        <div className="mx-5 rounded-[16px] border border-line bg-raised p-3.5">
          <div className="flex items-center justify-between text-[11.5px]"><span>Orders shipped today</span><Tag t="green">+8%</Tag></div>
          <div className="mt-1 text-[24px] font-medium tracking-tight text-white">412</div>
          <div className="mt-2.5 flex h-[46px] items-end gap-[7px]">
            {[0.42, 0.58, 0.5, 0.72, 0.64, 0.86, 0.78].map((h, i) => (
              <span key={i} className="sc-grow flex-1 rounded-t-[4px]" style={{ height: `${h * 100}%`, backgroundColor: i === 5 ? solid.red : solid.blue, opacity: i === 5 ? 1 : 0.55, animationDelay: `${i * 50}ms` }} />
            ))}
          </div>
        </div>
        <div className="mt-3 flex-1 space-y-2 px-5">
          {approvals.map(([title, who, amount, ini, t], i) => (
            <div key={title} className="sc-pop rounded-[14px] border border-line bg-raised p-3" style={{ animationDelay: `${i * 70}ms` }}>
              <div className="flex items-center gap-2.5">
                <Av i={ini} t={t} s={30} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13px] font-medium text-white">{title}</span>
                  <span className="block truncate text-[11px] text-dim">{who}</span>
                </span>
                <span className="text-[12.5px] font-medium tabular-nums text-white">{amount}</span>
              </div>
              <div className="mt-2.5 flex gap-2">
                <span className="inline-flex h-[30px] flex-1 items-center justify-center rounded-[10px] bg-accent text-[12px] font-medium text-white">Approve</span>
                <span className="inline-flex h-[30px] flex-1 items-center justify-center rounded-[10px] border border-line text-[12px] text-white">Decline</span>
              </div>
            </div>
          ))}
        </div>
        <Tabs on={1} items={[['Today', 'chart'], ['Approvals', 'checkSq'], ['Alerts', 'bell'], ['Team', 'users']]} />
      </Phone>
    </div>
  );
}


export const screens = [
  { key: 'crm', label: 'CRM', line: 'Pipeline, accounts and follow-ups in one screen.', href: '/services/crm', Screen: Crm },
  { key: 'erp', label: 'ERP', line: 'Revenue, receivables, payables and invoices in one system.', href: '/services/erp', Screen: Erp },
  { key: 'management', label: 'Management', line: 'Requests, approvals and team workload in one dashboard.', href: '/services/internal-tools', Screen: Management },
  { key: 'mobile', label: 'Mobile apps', line: 'Apps for field teams, customers and managers, on the same data as the main system.', href: '/services/mobile-app-development', Screen: MobileApps },
  { key: 'logistics', label: 'Logistics', line: 'Every shipment on the map, with status and arrival time.', href: '/services/erp', Screen: Logistics },
  { key: 'projects', label: 'Projects', line: 'Tasks, owners and progress on one delivery timeline.', href: '/services/project-platforms', Screen: Projects },
  { key: 'inventory', label: 'Inventory', line: 'Stock by warehouse, with levels and reorder status.', href: '/services/erp', Screen: Inventory },
];
