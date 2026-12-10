/**
 * Platform screens: legacy migration cockpit, SaaS admin console, customer
 * web application admin and a request app on Microsoft 365. Same fixed
 * 1440 x 900 design size and helpers as ./screens. All names, companies and
 * figures are fictional sample data.
 */
import type { ReactNode } from 'react';
import { Shell, Main, Rail, RailTitle, Feed, SidePlan, Card, Kpi, Tag, Meter, Av, Btn, Seg, Ico, tint, fg, solid, type Tone } from './screens';

const initials = (name: string) => name.split(' ').map((w) => w[0]).join('');

function Check({ done }: { done: boolean }) {
  return (
    <span className={`grid h-[16px] w-[16px] shrink-0 place-items-center rounded-[5px] border ${done ? 'border-transparent bg-accent text-white' : 'border-white/25'}`}>
      {done && <Ico n="check" s={11} />}
    </span>
  );
}

/* ------------------------------------------------------------ Migration */

export function Migration() {
  const modules: [string, string, string, string, Tone, number, string][] = [
    ['Customers', 'users', '14 of 14 screens · 212 tests', 'Live', 'green', 1, 'Legacy retired Aug 24'],
    ['Orders', 'inbox', '22 of 24 screens · 341 tests', 'Parallel run', 'blue', 0.92, 'Legacy still in use'],
    ['Billing', 'wallet', '11 of 17 screens · 156 tests', 'In build', 'amber', 0.64, 'Legacy still in use'],
    ['Reports', 'chart', '5 of 18 reports rebuilt', 'In build', 'violet', 0.28, 'Legacy still in use'],
    ['Users', 'shield', '6 of 6 screens · 88 tests', 'Live', 'green', 1, 'Legacy retired Aug 31'],
  ];
  const checklist: [string, string, boolean][] = [
    ['Freeze legacy price changes', 'Done', true],
    ['Full backup of legacy database', 'Done', true],
    ['Dry run 2 signed off', 'Done', true],
    ['Train billing team, 2 sessions', 'Sep 16', false],
    ['Resolve 23 open mismatches', 'Sep 17', false],
    ['Set legacy to read-only', 'Sep 18', false],
    ['Final delta load and go-live', 'Sep 20', false],
  ];
  const data: [string, string, number, number, number, number, string, Tone][] = [
    ['Customers', 'users', 18420, 18420, 18420, 0, 'Complete', 'green'],
    ['Products', 'box', 9860, 9860, 9852, 8, 'Review', 'amber'],
    ['Orders', 'inbox', 412300, 412300, 409870, 6, 'Validating', 'blue'],
    ['Invoices', 'file', 388150, 301600, 288400, 9, 'Migrating', 'violet'],
    ['Order lines', 'layers', 1486200, 1102500, 1040300, 0, 'Migrating', 'violet'],
    ['Users and roles', 'shield', 164, 164, 164, 0, 'Complete', 'green'],
  ];
  const n = (v: number) => v.toLocaleString('en-US');
  const grid = 'grid grid-cols-[minmax(0,1fr)_104px_100px_100px_92px_170px_104px] items-center';
  return (
    <Shell app="Modernization" org="Calloway Building Supply" crumb={['Migration', 'Cutover cockpit']} search="Search records, modules, issues" action="Run validation" alerts={4}
      nav={[
        { title: 'Migration', items: [{ l: 'Cockpit', i: 'grid', on: true }, { l: 'Modules', i: 'layers', b: '5' }, { l: 'Data migration', i: 'swap', b: '6' }, { l: 'Validation', i: 'checkSq', b: '23', bt: 'red' }, { l: 'Cutover plan', i: 'flag' }] },
        { title: 'New system', items: [{ l: 'Customers', i: 'users' }, { l: 'Orders', i: 'inbox' }, { l: 'Billing', i: 'wallet' }, { l: 'Reports', i: 'chart' }] },
        { title: 'Control', items: [{ l: 'Legacy access', i: 'clock', b: 'Read', bt: 'amber' }, { l: 'Audit trail', i: 'note' }, { l: 'Settings', i: 'cog' }] },
      ]}
      side={<SidePlan label="Cutover" value="5 days left" p={0.8} note="Go-live Sun, Sep 20 · dry run 2 passed" />}>
      <Main title="Cutover cockpit" sub="Legacy desktop system (2009) to new web platform · dry run 2 passed · go-live Sep 20"
        tools={<><Seg items={['Cockpit', 'Dry runs', 'Log']} /><Btn icon="clock">Last sync 4 min ago</Btn><Btn icon="file">Export</Btn></>}>
        <div className="flex gap-3.5">
          <Kpi label="Records migrated" value="1.84M" delta="80%" sub="of 2.32M legacy records" p={0.8} icon="swap" />
          <Kpi label="Validation pass rate" value="99.99%" delta="+0.02 pt" t="blue" sub="1,767,006 records checked" p={0.99} icon="checkSq" />
          <Kpi label="Modules live" value="2 of 5" delta="1 in parallel" t="amber" sub="Customers and Users in use" p={0.4} icon="layers" />
          <Kpi label="Open mismatches" value="23" delta="-41" t="red" sub="Was 64 after dry run 1" p={0.26} icon="flag" />
        </div>
        <div className="flex h-[296px] gap-3.5">
          <Card className="min-w-0 flex-1" pad={false} title="Modules rebuilt" right={<><span>Overall 77%</span><Tag t="green" dot>2 live</Tag></>}>
            <div className="flex h-full flex-col">
              {modules.map(([name, icon, sub, status, t, p, legacy], i) => (
                <div key={name} className="sc-pop grid flex-1 grid-cols-[30px_minmax(0,1fr)_104px_140px] items-center gap-3 border-t border-line px-4 first:border-t-0" style={{ animationDelay: `${i * 60}ms` }}>
                  <span className="grid h-[30px] w-[30px] place-items-center rounded-[8px]" style={tint(t, 0.16)}><Ico n={icon} s={15} /></span>
                  <span className="min-w-0">
                    <span className="block truncate text-[13px] font-medium text-white">{name}</span>
                    <span className="block truncate text-[11px] text-dim">{sub}</span>
                  </span>
                  <span><Tag t={t} dot>{status}</Tag></span>
                  <span className="min-w-0">
                    <span className="flex items-center gap-2"><Meter p={p} t={t} delay={i * 60} /><span className="w-8 text-right text-[11px] text-white tabular-nums">{Math.round(p * 100)}%</span></span>
                    <span className="mt-1 block whitespace-nowrap text-[10.5px] text-dim">{legacy}</span>
                  </span>
                </div>
              ))}
            </div>
          </Card>
          <Card className="w-[304px] shrink-0" pad={false} title="Cutover checklist" right="3 of 7 done">
            <div className="flex h-full flex-col">
              {checklist.map(([text, when, done]) => (
                <div key={text} className="flex flex-1 items-center gap-2.5 border-t border-line px-4 first:border-t-0">
                  <Check done={done} />
                  <span className={`min-w-0 flex-1 truncate text-[12px] ${done ? 'text-dim line-through' : 'text-white'}`}>{text}</span>
                  <span className={`whitespace-nowrap text-[10.5px] ${done ? 'text-dim' : 'text-muted'}`}>{when}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
        <Card className="flex-1" pad={false} title="Data migration" right={<><span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-white/25" />Migrated</span><span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-accent-soft" />Validated</span><Btn icon="filter">All entities</Btn></>}>
          <div className={`${grid} px-4 py-2 text-[11px] uppercase tracking-[0.08em] text-dim`}>
            <span>Entity</span><span className="text-right">Legacy</span><span className="text-right">Migrated</span><span className="text-right">Validated</span><span className="text-right">Mismatches</span><span className="pl-6">Reconciliation</span><span className="pl-4">Status</span>
          </div>
          {data.map(([name, icon, legacy, mig, val, mis, status, t], i) => (
            <div key={name} className={`${grid} border-t border-line px-4 py-[7px] text-[12.5px]`}>
              <span className="flex min-w-0 items-center gap-2.5"><Ico n={icon} s={14} className="text-dim" /><span className="truncate font-medium text-white">{name}</span></span>
              <span className="text-right text-muted tabular-nums">{n(legacy)}</span>
              <span className="text-right text-white tabular-nums">{n(mig)}</span>
              <span className="text-right text-white tabular-nums">{n(val)}</span>
              <span className={`text-right tabular-nums ${mis ? 'font-medium text-accent-soft' : 'text-dim'}`}>{mis}</span>
              <span className="flex items-center gap-2 pl-6">
                <span className="relative block h-[6px] w-full overflow-hidden rounded-full bg-white/[0.07]">
                  <span className="sc-growx absolute inset-y-0 left-0 rounded-full bg-white/25" style={{ width: `${(mig / legacy) * 100}%`, animationDelay: `${i * 60}ms` }} />
                  <span className="sc-growx absolute inset-y-0 left-0 rounded-full" style={{ width: `${(val / legacy) * 100}%`, backgroundColor: solid[t], animationDelay: `${i * 60 + 120}ms` }} />
                </span>
                <span className="w-9 text-right text-[11px] text-dim tabular-nums">{Math.floor((val / legacy) * 100)}%</span>
              </span>
              <span className="pl-4"><Tag t={t} dot>{status}</Tag></span>
            </div>
          ))}
        </Card>
      </Main>
      <Rail>
        <RailTitle right="23 open">Validation issues</RailTitle>
        <div className="flex flex-col gap-1.5">
          {([
            ['Invoice total differs by $0.01', 'Invoices · 9 records · rounding rule', 'Fix ready', 'amber'],
            ['Unit of measure not mapped', 'Products · 8 records · "BDL" code', 'Mapping', 'red'],
            ['Order date before customer created', 'Orders · 4 records · legacy typo', 'Review', 'blue'],
            ['Tax region missing on order', 'Orders · 2 records · closed stores', 'Review', 'blue'],
          ] as [string, string, string, Tone][]).map(([title, sub, s, t]) => (
            <div key={title} className="flex items-center gap-2.5 rounded-[10px] border border-line bg-raised px-2.5 py-2">
              <span className="h-8 w-[3px] shrink-0 rounded" style={{ backgroundColor: solid[t] }} />
              <span className="min-w-0 flex-1"><span className="block truncate text-[12px] text-white">{title}</span><span className="block truncate text-[10.5px] text-dim">{sub}</span></span>
              <Tag t={t}>{s}</Tag>
            </div>
          ))}
        </div>
        <RailTitle right="Sep 14 to 21">Cutover timeline</RailTitle>
        <Feed items={[
          ['green', 'Dry run 2', 'Sep 14', 'Full load finished in 3 h 42 m with 23 mismatches left.', 'Signed off · Laura Bennett'],
          ['red', 'Parallel run', 'now', 'Orders entered in both systems. Totals match for 6 days.', 'Day 6 of 10 · 0 differences'],
          ['amber', 'Legacy read-only', 'Fri 6 PM', 'Legacy accepts no new orders. Staff use the new system.', 'Sep 18 · all branches notified'],
          ['gray', 'Final delta load', 'Sat', 'Changes since dry run 2 are migrated and validated.', 'Sep 19 · about 41,000 records'],
          ['gray', 'Go-live', 'Sun', 'Billing and Reports open. Support desk on site Monday.', 'Sep 20 · rollback until 8 PM'],
        ]} />
        <div className="mt-auto flex items-center gap-2.5 rounded-[11px] border border-accent/30 bg-accent/10 p-3 text-[11.5px] text-muted">
          <Ico n="shield" s={16} className="text-accent-soft" />
          <span>Rollback plan tested on Sep 12. Restore time 48 minutes.</span>
        </div>
      </Rail>
    </Shell>
  );
}

/* ----------------------------------------------------------------- SaaS */

export function SaaS() {
  const months = ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'];
  const mrr = [142, 147, 151, 158, 163, 171, 178, 184, 193, 201, 209, 218.4];
  const target = [140, 147, 154, 161, 168, 175, 182, 189, 196, 203, 210, 217];
  const path = (vals: number[]) => vals.map((v, i) => `${i === 0 ? 'M' : 'L'}${((i * 496) / 11).toFixed(1)} ${(((240 - v) / 120) * 180).toFixed(1)}`).join(' ');
  const line = path(mrr);
  const plans: [string, string, number, string, number, Tone][] = [
    ['Starter', '$49', 612, '$29,988', 0.137, 'gray'],
    ['Team', '$149', 438, '$65,262', 0.299, 'blue'],
    ['Business', '$399', 198, '$79,002', 0.362, 'red'],
    ['Enterprise', 'Custom', 36, '$44,148', 0.202, 'violet'],
  ];
  const accounts: [string, string, string, Tone, string, number, string, Tone, string, string][] = [
    ['Pinecrest Clinics', 'pinecrestclinics.com', 'Enterprise', 'violet', '240 / 250', 0.96, 'Active', 'green', 'Jan 12', '$2,450'],
    ['Ridgeview Fitness', 'ridgeviewfit.com', 'Business', 'red', '48 / 50', 0.88, 'Active', 'green', 'Oct 03', '$399'],
    ['Harper & Lane Legal', 'harperlane.law', 'Business', 'red', '31 / 50', 0.54, 'Active', 'green', 'Nov 18', '$399'],
    ['Larkspur Hotels', 'larkspurhotels.com', 'Team', 'blue', '20 / 20', 1, 'Seat limit', 'amber', 'Oct 21', '$149'],
    ['Alder Street Bakery', 'alderstreet.co', 'Starter', 'gray', '4 / 5', 0.12, 'At risk', 'red', 'Sep 29', '$49'],
    ['Brightline Dental', 'brightlinedental.com', 'Team', 'blue', '9 / 20', 0.61, 'Trial, day 9', 'blue', 'Sep 22', '$0'],
    ['Summit Roofing', 'summitroofing.com', 'Team', 'blue', '14 / 20', 0.47, 'Past due', 'amber', 'Sep 11', '$149'],
  ];
  const grid = 'grid grid-cols-[minmax(0,1fr)_96px_76px_150px_108px_76px_70px] items-center';
  return (
    <Shell app="Admin console" org="Tidewell Scheduling" crumb={['Admin', 'Business overview']} search="Search accounts, users, invoices" action="New account" alerts={3}
      nav={[
        { title: 'Business', items: [{ l: 'Overview', i: 'grid', on: true }, { l: 'Accounts', i: 'building', b: '1,284' }, { l: 'Subscriptions', i: 'wallet' }, { l: 'Trials', i: 'clock', b: '158', bt: 'blue' }, { l: 'Invoices', i: 'file', b: '7', bt: 'amber' }] },
        { title: 'Product', items: [{ l: 'Feature flags', i: 'flag', b: '6' }, { l: 'Plans and pricing', i: 'layers' }, { l: 'Usage', i: 'chart' }, { l: 'Integrations', i: 'swap' }] },
        { title: 'Operations', items: [{ l: 'Support', i: 'inbox', b: '14', bt: 'red' }, { l: 'System health', i: 'line' }, { l: 'Audit log', i: 'shield' }, { l: 'Settings', i: 'cog' }] },
      ]}
      side={<SidePlan label="ARR goal" value="$2.62M / $3M" p={0.87} note="87% of fiscal year goal · 3 months left" />}>
      <Main title="Business overview" sub="September 2026 · 1,284 paying accounts · 21,460 active seats · data as of 9:40 AM"
        tools={<><Seg items={['Month', 'Quarter', 'Year']} /><Btn icon="filter">All plans</Btn><Btn icon="file">Export</Btn></>}>
        <div className="flex gap-3.5">
          <Kpi label="Active accounts" value="1,284" delta="+27" sub="Net of 11 churned this month" p={0.86} icon="building" />
          <Kpi label="Monthly recurring revenue" value="$218,400" delta="+4.5%" t="blue" sub="vs $209,000 in August" p={0.87} icon="dollar" />
          <Kpi label="Trial conversions" value="38" delta="24%" t="violet" sub="158 trials started · 14 days" p={0.24} icon="up" />
          <Kpi label="Churned this month" value="11" delta="-$2,940" t="red" sub="0.9% of accounts · 7 Starter" p={0.18} icon="flag" />
        </div>
        <div className="flex h-[258px] gap-3.5">
          <Card className="min-w-0 flex-[1.7]" title="MRR trend" right={<><span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-accent-soft" />MRR</span><span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-white/25" />Plan</span><Btn>12 months</Btn></>}>
            <div className="flex h-full flex-col">
              <div className="flex items-baseline gap-2.5">
                <span className="text-[26px] font-light leading-none text-white tabular-nums">$218,400</span>
                <Tag t="green">+$9,400 net new</Tag>
                <span className="whitespace-nowrap text-[11.5px] text-dim">New $8,120 · expansion $4,220 · churn $2,940</span>
              </div>
              <div className="mt-3 flex min-h-0 flex-1 gap-2">
                <div className="flex w-9 shrink-0 flex-col justify-between text-right text-[10.5px] leading-none text-dim">
                  {['$240k', '$210k', '$180k', '$150k', '$120k'].map((l) => <span key={l}>{l}</span>)}
                </div>
                <div className="relative min-w-0 flex-1">
                  <svg viewBox="0 0 496 180" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
                    <defs>
                      <linearGradient id="sc-saas" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="#E11D48" stopOpacity="0.4" /><stop offset="1" stopColor="#E11D48" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    {[0, 45, 90, 135, 180].map((y) => <line key={y} x1="0" x2="496" y1={y} y2={y} stroke="rgba(255,255,255,0.07)" vectorEffect="non-scaling-stroke" />)}
                    <path d={path(target)} fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" />
                    <path d={`${line} L496 180 L0 180 Z`} fill="url(#sc-saas)" className="sc-fade" />
                    <path d={line} fill="none" stroke="#FF5C7A" strokeWidth="2.2" strokeLinejoin="round" pathLength={1} className="sc-draw" vectorEffect="non-scaling-stroke" />
                  </svg>
                  <span className="absolute h-[10px] w-[10px] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-accent" style={{ left: '100%', top: '18%' }} />
                  <div className="absolute right-4 top-[30%] rounded-[10px] border border-line bg-[#070A16] px-3 py-2 text-[11.5px] shadow-xl">
                    <div className="flex items-center gap-2 text-white"><span className="h-2.5 w-[3px] rounded bg-accent" /><b className="font-medium tabular-nums">$218,400</b></div>
                    <div className="mt-1 whitespace-nowrap text-[10.5px] text-dim">September · plan $217,000</div>
                  </div>
                </div>
              </div>
              <div className="mt-1.5 flex justify-between pl-11 text-[10.5px] text-dim">
                {months.map((m, i) => <span key={m} className={i === 11 ? 'font-medium text-white' : ''}>{m}</span>)}
              </div>
            </div>
          </Card>
          <Card className="min-w-0 flex-1" title="Plans and flags" right="1,284 accounts">
            <div className="flex h-full flex-col">
              <div className="flex h-[9px] gap-[2px] overflow-hidden rounded-full">
                {plans.map(([name, , , , share, t], i) => (
                  <span key={name} className="sc-growx h-full" style={{ width: `${share * 100}%`, backgroundColor: solid[t], animationDelay: `${i * 70}ms` }} />
                ))}
              </div>
              <div className="mt-2.5 flex flex-col gap-[7px] text-[12px]">
                {plans.map(([name, price, count, rev, , t]) => (
                  <div key={name} className="flex items-center gap-2">
                    <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: solid[t] }} />
                    <span className="w-[66px] text-white">{name}</span>
                    <span className="flex-1 text-[11px] text-dim">{price}</span>
                    <span className="w-8 text-right text-muted tabular-nums">{count}</span>
                    <span className="w-[58px] text-right text-white tabular-nums">{rev}</span>
                  </div>
                ))}
              </div>
              <div className="mt-auto flex flex-col gap-[7px] border-t border-line pt-2.5 text-[12px]">
                {([['Waitlist auto-fill', '100% of Business', true], ['Two-way calendar sync', '25% rollout', true], ['Shift swap approvals', 'Internal only', false]] as [string, string, boolean][]).map(([name, scope, on]) => (
                  <div key={name} className="flex items-center gap-2">
                    <span className={`flex h-[14px] w-[24px] shrink-0 items-center rounded-full px-[2px] ${on ? 'justify-end bg-accent' : 'bg-white/15'}`}><span className="h-[10px] w-[10px] rounded-full bg-white" /></span>
                    <span className="min-w-0 flex-1 truncate text-muted">{name}</span>
                    <span className="whitespace-nowrap text-[11px] text-dim">{scope}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>
        <Card className="flex-1" pad={false} title="Accounts" right={<><Btn icon="filter">Needs attention</Btn><span>1 to 7 of 1,284</span></>}>
          <div className={`${grid} px-4 py-2 text-[11px] uppercase tracking-[0.08em] text-dim`}>
            <span>Account</span><span>Plan</span><span className="text-right">Seats</span><span className="pl-6">Usage, 30 days</span><span className="pl-4">Status</span><span>Renewal</span><span className="text-right">MRR</span>
          </div>
          {accounts.map(([name, domain, plan, pt, seats, usage, status, st, renew, rev], i) => (
            <div key={name} className={`sc-pop ${grid} border-t border-line px-4 py-[7.5px] text-[12.5px]`} style={{ animationDelay: `${i * 45}ms` }}>
              <span className="flex min-w-0 items-center gap-2.5 pr-3">
                <span className="grid h-[20px] w-[20px] shrink-0 place-items-center rounded-[6px] bg-white/[0.08] text-[10px] text-white">{name[0]}</span>
                <span className="truncate font-medium text-white">{name}</span>
                <span className="truncate text-[11px] text-dim">{domain}</span>
              </span>
              <span><Tag t={pt}>{plan}</Tag></span>
              <span className="text-right text-muted tabular-nums">{seats}</span>
              <span className="flex items-center gap-2 pl-6"><Meter p={usage} t={usage < 0.3 ? 'red' : usage > 0.95 ? 'amber' : 'green'} delay={i * 45} /><span className="w-8 text-right text-[11px] text-dim tabular-nums">{Math.round(usage * 100)}%</span></span>
              <span className="pl-4"><Tag t={st} dot>{status}</Tag></span>
              <span className={st === 'red' || status === 'Past due' ? 'text-accent-soft' : 'text-dim'}>{renew}</span>
              <span className="text-right text-white tabular-nums">{rev}</span>
            </div>
          ))}
        </Card>
      </Main>
      <Rail>
        <RailTitle right="9 today">Recent sign-ups</RailTitle>
        <div className="flex flex-col gap-1.5">
          {([
            ['Oakfield Foods', 'Team trial · 12 seats · web', '8m', 'blue'],
            ['Cedar Ridge Homes', 'Business · 35 seats · sales call', '52m', 'red'],
            ['Bluewater Marine', 'Starter · 3 seats · web', '2h', 'gray'],
            ['Northgate Freight', 'Team trial · 18 seats · referral', '3h', 'blue'],
          ] as [string, string, string, Tone][]).map(([name, sub, when, t]) => (
            <div key={name} className="flex items-center gap-2.5 rounded-[10px] border border-line bg-raised px-2.5 py-2">
              <span className="grid h-[26px] w-[26px] shrink-0 place-items-center rounded-[7px] text-[11px] font-medium text-white" style={tint(t, 0.3)}>{name[0]}</span>
              <span className="min-w-0 flex-1"><span className="block truncate text-[12px] text-white">{name}</span><span className="block truncate text-[10.5px] text-dim">{sub}</span></span>
              <span className="text-[10.5px] text-dim">{when}</span>
            </div>
          ))}
        </div>
        <RailTitle right={<Tag t="green" dot>All systems normal</Tag>}>System health</RailTitle>
        <div className="rounded-[12px] border border-line bg-raised p-3">
          <div className="flex flex-col gap-2 text-[11.5px]">
            {([['Web app', '99.99%', '182 ms', 'green'], ['Booking API', '99.97%', '96 ms', 'green'], ['Reminders, SMS, email', '99.90%', 'Queue 41', 'amber'], ['Calendar sync', '99.98%', '1.4 s lag', 'green']] as [string, string, string, Tone][]).map(([name, up, lat, t]) => (
              <div key={name} className="flex items-center gap-2">
                <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: solid[t] }} />
                <span className="min-w-0 flex-1 truncate text-white">{name}</span>
                <span className="text-dim tabular-nums">{lat}</span>
                <span className="w-[46px] text-right text-muted tabular-nums">{up}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 flex h-[18px] items-end gap-[2px] border-t border-line pt-2.5">
            {Array.from({ length: 30 }).map((_, i) => (
              <span key={i} className="h-full flex-1 rounded-[2px]" style={{ backgroundColor: i === 17 ? solid.amber : `${solid.green}99` }} />
            ))}
          </div>
          <div className="mt-1.5 flex justify-between text-[10.5px] text-dim"><span>30 days ago</span><span>Uptime 99.96%</span><span>Today</span></div>
        </div>
        <RailTitle right="14 open · first reply 22 min">Support</RailTitle>
        <div className="flex flex-col">
          {([
            ['Recurring shifts skip a holiday week', 'Pinecrest Clinics · Enterprise', 'High', 'red'],
            ['Cannot add the 21st seat', 'Larkspur Hotels · Team', 'Billing', 'amber'],
            ['Export bookings to spreadsheet', 'Ridgeview Fitness · Business', 'How to', 'gray'],
            ['Card declined on renewal', 'Summit Roofing · Team', 'Billing', 'amber'],
          ] as [string, string, string, Tone][]).map(([title, sub, s, t]) => (
            <div key={title} className="flex items-center gap-2.5 border-t border-line py-2 first:border-t-0">
              <span className="h-7 w-[3px] shrink-0 rounded" style={{ backgroundColor: solid[t] }} />
              <span className="min-w-0 flex-1"><span className="block truncate text-[12px] text-white">{title}</span><span className="block truncate text-[10.5px] text-dim">{sub}</span></span>
              <Tag t={t}>{s}</Tag>
            </div>
          ))}
        </div>
        <div className="mt-auto flex items-center gap-2.5 rounded-[11px] border border-line bg-raised p-3 text-[11.5px] text-muted">
          <Ico n="up" s={16} className="text-accent-soft" />
          <span>Release 4.18 went out at 7:00 AM with no rollbacks.</span>
        </div>
      </Rail>
    </Shell>
  );
}

/* --------------------------------------------------------------- WebApp */

export function WebApp() {
  const hours = ['8 AM', '9 AM', '10 AM', '11 AM', '12 PM', '1 PM', '2 PM', '3 PM', '4 PM', '5 PM'];
  const state: Record<string, Tone> = { done: 'green', now: 'red', booked: 'blue', online: 'violet', unpaid: 'amber' };
  const lanes: { loc: string; bay: string; t: Tone; items: [number, number, string, string, keyof typeof state][] }[] = [
    { loc: 'Downtown', bay: 'Bay 1', t: 'red', items: [[0, 1, 'Whitlock', 'Express', 'done'], [1.5, 2.5, 'Okafor', 'Full detail', 'now'], [4.5, 1.5, 'Brennan', 'Interior', 'booked'], [6.5, 3, 'Castillo', 'Ceramic coating', 'online']] },
    { loc: 'Downtown', bay: 'Bay 2', t: 'red', items: [[0.5, 2, 'Lind', 'Full detail', 'done'], [3, 1, 'Park', 'Express', 'now'], [5, 2, 'Ames', 'Full detail', 'booked'], [8, 1.5, 'Doyle', 'Interior', 'unpaid']] },
    { loc: 'Northside', bay: 'Bay 1', t: 'blue', items: [[0, 3, 'Hargrove', 'Ceramic coating', 'done'], [3.5, 1, 'Nguyen', 'Express', 'now'], [5.5, 2, 'Sato', 'Full detail', 'booked'], [8, 1, 'Reyes', 'Express', 'online']] },
    { loc: 'Northside', bay: 'Bay 2', t: 'blue', items: [[1, 1.5, 'Miller', 'Interior', 'done'], [3, 2.5, 'Orchard Realty', 'fleet, 4 cars', 'now'], [6, 1.5, 'Kaplan', 'Interior', 'booked'], [8, 2, 'Webb', 'Full detail', 'booked']] },
    { loc: 'Lakeview', bay: 'Bay 1', t: 'green', items: [[0.5, 1, 'Cole', 'Express', 'done'], [2, 2, 'Ivanov', 'Full detail', 'now'], [4.5, 3, 'Marsh', 'Ceramic coating', 'booked'], [8, 1.5, 'Pruitt', 'Interior', 'online']] },
    { loc: 'Lakeview', bay: 'Bay 2', t: 'green', items: [[0, 2, 'Barnes', 'Full detail', 'done'], [2.5, 1, 'Yoon', 'Express', 'done'], [4, 1.5, 'Flores', 'Interior', 'booked'], [6, 2.5, 'Grant', 'Full detail', 'unpaid']] },
  ];
  const funnel: [string, string, number, string, Tone][] = [
    ['Site visits', '8,420', 1, '', 'gray'],
    ['Started booking', '1,936', 0.52, '23.0%', 'blue'],
    ['Booked', '1,114', 0.3, '57.5%', 'violet'],
    ['Paid online', '968', 0.26, '86.9%', 'green'],
  ];
  const pages: [string, string, string, string, string, Tone][] = [
    ['/', '1.1 s', '4,180 visits', 'Fast', 'Bounce 31%', 'green'],
    ['/book', '1.4 s', '1,936 visits', 'Fast', 'Completion 57%', 'green'],
    ['/services', '2.6 s', '1,420 visits', 'Slow images', 'Bounce 44%', 'amber'],
    ['/locations', '0.9 s', '884 visits', 'Fast', 'Bounce 27%', 'green'],
  ];
  const customers: [string, string, string, string, string, string, string, string, Tone, Tone][] = [
    ['Dana Whitlock', 'dana.whitlock@example.com', 'Downtown', 'Gray SUV, 2023', '14', 'Today, 8:00 AM', '$1,860', 'Member', 'violet', 'red'],
    ['Samuel Okafor', 's.okafor@example.com', 'Downtown', 'Black sedan, 2021', '6', 'Today, 9:30 AM', '$1,140', 'Account', 'blue', 'blue'],
    ['Orchard Realty', 'fleet@orchardrealty.example', 'Northside', 'Fleet, 4 vehicles', '22', 'Today, 11:00 AM', '$6,380', 'Business', 'amber', 'amber'],
    ['Irene Castillo', 'irene.castillo@example.com', 'Downtown', 'White coupe, 2024', '1', 'Today, 2:30 PM', '$720', 'New', 'green', 'green'],
  ];
  const grid = 'grid grid-cols-[minmax(0,1fr)_100px_140px_54px_124px_84px_92px] items-center';
  return (
    <Shell app="Site admin" org="baylinedetail.com" crumb={['baylinedetail.com', 'admin', 'bookings']} search="Search bookings, customers, pages" action="New booking" alerts={5}
      nav={[
        { title: 'Business', items: [{ l: 'Dashboard', i: 'grid' }, { l: 'Bookings', i: 'cal', on: true, b: '24' }, { l: 'Customers', i: 'users', b: '3,180' }, { l: 'Services', i: 'layers' }, { l: 'Locations', i: 'pin', b: '3' }] },
        { title: 'Website', items: [{ l: 'Pages', i: 'file', b: '12' }, { l: 'Booking flow', i: 'route' }, { l: 'Promotions', i: 'flag', b: '2', bt: 'amber' }, { l: 'Reviews', i: 'note', b: '5', bt: 'red' }, { l: 'Analytics', i: 'chart' }] },
        { title: 'Setup', items: [{ l: 'Payments', i: 'wallet' }, { l: 'Staff', i: 'shield' }, { l: 'Settings', i: 'cog' }] },
      ]}
      side={<SidePlan label="Booked online" value="68%" p={0.68} note="This month · 32% by phone or walk-in" />}>
      <Main title="Bookings and customers" sub="Thu, Sep 17 · 24 bookings today · 3 locations"
        tools={<><Seg items={['All', 'Downtown', 'Northside', 'Lakeview']} /><Btn icon="cal">Today</Btn><Btn icon="right">View site</Btn></>}>
        <Card className="h-[274px] shrink-0" pad={false} title={"Today's bookings"} right={<>
          {([['Done', 'green'], ['In progress', 'red'], ['Booked', 'blue'], ['New online', 'violet'], ['Unpaid', 'amber']] as [string, Tone][]).map(([l, t]) => (
            <span key={l} className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full" style={{ backgroundColor: solid[t] }} />{l}</span>
          ))}
        </>}>
          <div className="flex h-full flex-col">
            <div className="flex h-[27px] shrink-0 border-b border-line text-[10.5px] text-dim">
              <span className="flex w-[138px] shrink-0 items-center px-4 uppercase tracking-[0.08em]">Location</span>
              <span className="flex flex-1">{hours.map((h) => <span key={h} className="flex flex-1 items-center border-l border-line px-1.5">{h}</span>)}</span>
            </div>
            <div className="relative flex min-h-0 flex-1 flex-col">
              <div className="pointer-events-none absolute inset-y-0 left-[138px] right-0 flex">
                {hours.map((h) => <span key={h} className="flex-1 border-l border-line" />)}
              </div>
              <div className="pointer-events-none absolute inset-y-0 z-10 w-px bg-accent" style={{ left: 'calc(138px + (100% - 138px) * 0.367)' }}>
                <span className="absolute -left-[26px] -top-[9px] whitespace-nowrap rounded-full bg-accent px-2 text-[10px] font-medium leading-[18px] text-white">11:40</span>
              </div>
              {lanes.map((lane, li) => (
                <div key={lane.loc + lane.bay} className="relative flex flex-1 items-center border-b border-line last:border-b-0">
                  <span className="flex w-[138px] shrink-0 items-center gap-2 px-4">
                    <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: solid[lane.t] }} />
                    <span className="whitespace-nowrap text-[12px] font-medium text-white">{lane.loc}</span>
                    <span className="whitespace-nowrap text-[10.5px] text-dim">{lane.bay}</span>
                  </span>
                  <span className="relative h-full flex-1">
                    {lane.items.map(([start, dur, who, what, st], j) => (
                      <span key={who} className="sc-pop absolute inset-y-[4px] flex items-center overflow-hidden rounded-[6px] border-l-2 px-1.5 text-[10.5px]"
                        style={{ left: `calc(${start * 10}% + 2px)`, width: `calc(${dur * 10}% - 4px)`, backgroundColor: `${solid[state[st]]}${st === 'done' ? '1f' : '3d'}`, borderColor: solid[state[st]], animationDelay: `${li * 40 + j * 60}ms` }}>
                        <span className="truncate"><span className="font-medium text-white">{who}</span>{dur >= 2 && <span className="text-muted"> · {what}</span>}</span>
                      </span>
                    ))}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Card>
        <div className="flex h-[184px] shrink-0 gap-3.5">
          <Card className="min-w-0 flex-1" title="Online booking funnel" right="Last 30 days · 11.5% of visits pay">
            <div className="flex h-full flex-col justify-between">
              {funnel.map(([label, value, p, rate, t], i) => (
                <div key={label} className="flex items-center gap-3 text-[12px]">
                  <span className="w-[98px] shrink-0 whitespace-nowrap text-muted">{label}</span>
                  <span className="block h-[16px] min-w-0 flex-1 overflow-hidden rounded-[5px] bg-white/[0.05]">
                    <span className="sc-growx block h-full rounded-[5px]" style={{ width: `${p * 100}%`, backgroundColor: solid[t], opacity: 0.85, animationDelay: `${i * 80}ms` }} />
                  </span>
                  <span className="w-10 text-right text-white tabular-nums">{value}</span>
                  <span className="w-11 text-right text-[11px] text-dim tabular-nums">{rate}</span>
                </div>
              ))}
            </div>
          </Card>
          <div className="grid w-[420px] shrink-0 grid-cols-2 grid-rows-2 gap-2.5">
            {pages.map(([path, load, visits, status, extra, t]) => (
              <div key={path} className="flex min-w-0 flex-col justify-between rounded-[12px] border border-line bg-raised px-3 py-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate font-mono text-[11.5px] text-white">{path}</span>
                  <Tag t={t} dot>{status}</Tag>
                </div>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-[19px] font-light leading-none text-white tabular-nums">{load}</span>
                  <span className="text-[10.5px] text-dim">load time</span>
                </div>
                <div className="flex justify-between whitespace-nowrap text-[10.5px] text-dim"><span>{visits}</span><span>{extra}</span></div>
              </div>
            ))}
          </div>
        </div>
        <Card className="flex-1" pad={false} title="Customers" right={<><Btn icon="filter">Booked today</Btn><span>1 to 4 of 3,180</span></>}>
          <div className={`${grid} px-4 py-2 text-[11px] uppercase tracking-[0.08em] text-dim`}>
            <span>Customer</span><span>Location</span><span>Vehicle</span><span className="text-right">Visits</span><span className="pl-5">Last booking</span><span className="text-right">Spend</span><span className="pl-4">Account</span>
          </div>
          {customers.map(([name, email, loc, car, visits, last, spend, kind, kt, at]) => (
            <div key={name} className={`${grid} border-t border-line px-4 py-[5px] text-[12.5px]`}>
              <span className="flex min-w-0 items-center gap-2.5 pr-3">
                <Av i={initials(name)} t={at} s={26} />
                <span className="min-w-0"><span className="block truncate font-medium leading-tight text-white">{name}</span><span className="block truncate text-[10.5px] leading-tight text-dim">{email}</span></span>
              </span>
              <span className="text-muted">{loc}</span>
              <span className="truncate text-dim">{car}</span>
              <span className="text-right text-white tabular-nums">{visits}</span>
              <span className="whitespace-nowrap pl-5 text-muted">{last}</span>
              <span className="text-right text-white tabular-nums">{spend}</span>
              <span className="pl-4"><Tag t={kt}>{kind}</Tag></span>
            </div>
          ))}
        </Card>
      </Main>
      <Rail>
        <RailTitle right={<Tag t="green" dot>Live</Tag>}>New online bookings</RailTitle>
        <Feed items={[
          ['violet', 'Irene Castillo', '4m', 'Ceramic coating at Downtown, today 2:30 PM. Paid by card.', '/book · $720.00 · new customer'],
          ['violet', 'Luis Reyes', '26m', 'Express wash at Northside, today 4:00 PM. Paid by card.', '/book · $29.00 · promo FALL10'],
          ['amber', 'Megan Doyle', '48m', 'Interior clean at Downtown, today 4:00 PM. Pays on site.', '/book · $165.00 · unpaid'],
          ['violet', 'Aaron Pruitt', '1h', 'Interior clean at Lakeview, today 4:00 PM. Paid by card.', 'Mobile · $165.00 · member'],
        ]} />
        <RailTitle right="12 pages">Site content</RailTitle>
        <div className="flex flex-col">
          {([
            ['Home', '/', 'Published', 'Today, 9:42 AM', 'green'],
            ['Services and pricing', '/services', 'Draft changes', 'Sep 12', 'amber'],
            ['Book online', '/book', 'Published', 'Sep 15', 'green'],
            ['Locations and hours', '/locations', 'Published', 'Sep 09', 'green'],
            ['Fall membership offer', '/offers/fall', 'Scheduled', 'Goes live Sep 21', 'blue'],
          ] as [string, string, string, string, Tone][]).map(([name, path, s, when, t]) => (
            <div key={path} className="flex items-center gap-2.5 border-t border-line py-[7px] first:border-t-0">
              <Ico n="file" s={14} className="text-dim" />
              <span className="min-w-0 flex-1"><span className="block truncate text-[12px] text-white">{name}</span><span className="block truncate text-[10.5px] text-dim"><span className="font-mono">{path}</span> · {when}</span></span>
              <Tag t={t} dot>{s}</Tag>
            </div>
          ))}
        </div>
        <div className="mt-auto flex items-center gap-2.5 rounded-[11px] border border-line bg-raised p-3">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[9px]" style={tint('green', 0.18)}><Ico n="shield" s={16} /></span>
          <span className="min-w-0 flex-1"><span className="block text-[12px] font-medium text-white">Site is online</span><span className="block truncate text-[10.5px] text-dim">Uptime 99.98% · secure checkout active</span></span>
        </div>
      </Rail>
    </Shell>
  );
}

/* ------------------------------------------------------------- Requests */

function Field({ label, children, className = '' }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div className={`min-w-0 ${className}`}>
      <div className="text-[10.5px] font-medium uppercase tracking-[0.08em] text-dim">{label}</div>
      <div className="mt-1 flex h-[32px] items-center gap-2 rounded-[8px] border border-line bg-base/60 px-2.5 text-[12.5px] text-white">{children}</div>
    </div>
  );
}

export function Requests() {
  const list: [string, string, 'Equipment' | 'Access', string, string, string, string, Tone, string][] = [
    ['REQ-2291', 'Mobile workstation, 16 in', 'Equipment', 'Daniel Ortiz', 'Field Eng.', 'L. Bennett', 'IT security', 'red', '1 d'],
    ['REQ-2290', 'VPN and CAD license access', 'Access', 'Grace Lin', 'Design', 'M. Hale', 'Manager', 'amber', '3 h'],
    ['REQ-2288', 'Badge access: Lab 2', 'Access', 'Omar Haddad', 'Testing', 'L. Bennett', 'IT security', 'red', '1 d'],
    ['REQ-2287', 'Dual monitors, 27 in', 'Equipment', 'Maya Brooks', 'Finance', 'P. Nair', 'Procurement', 'blue', '2 d'],
    ['REQ-2285', 'Survey drone battery set', 'Equipment', 'Tom Keller', 'Field Eng.', 'E. Carter', 'Manager', 'amber', '2 d'],
    ['REQ-2284', 'Shared mailbox for bids', 'Access', 'Ana Ribeiro', 'Sales', 'L. Bennett', 'IT security', 'red', '3 d'],
    ['REQ-2281', 'Standing desk frame', 'Equipment', 'James Whitfield', 'Operations', 'P. Nair', 'Fulfilled', 'green', '4 d'],
    ['REQ-2279', 'Project site admin rights', 'Access', 'Priya Nair', 'Finance', 'L. Bennett', 'IT security', 'red', '4 d'],
  ];
  const stages: [string, string, 'done' | 'now' | 'next'][] = [
    ['Submitted', 'Sep 14, 9:12 AM', 'done'],
    ['Manager', 'E. Carter · 3 h', 'done'],
    ['IT security', 'Waiting on you', 'now'],
    ['Procurement', 'P. Nair', 'next'],
    ['Fulfilled', 'Target Sep 25', 'next'],
  ];
  return (
    <Shell app="Requests" org="Hollis & Reed Engineering" crumb={['Requests', 'All requests', 'REQ-2291']} search="Search requests, people, items" action="New request" alerts={4}
      nav={[
        { title: 'Requests', items: [{ l: 'My requests', i: 'inbox', b: '3' }, { l: 'All requests', i: 'columns', on: true, b: '34' }, { l: 'Approvals', i: 'checkSq', b: '4', bt: 'red' }, { l: 'Completed', i: 'check' }] },
        { title: 'Catalog', items: [{ l: 'Equipment', i: 'box' }, { l: 'Software access', i: 'shield' }, { l: 'Building access', i: 'building' }, { l: 'Approvers', i: 'users' }] },
        { title: 'Admin', items: [{ l: 'Flows', i: 'route', b: '1', bt: 'amber' }, { l: 'Data sources', i: 'layers' }, { l: 'Reports', i: 'chart' }, { l: 'Settings', i: 'cog' }] },
      ]}
      side={<SidePlan label="Approved within 2 days" value="91%" p={0.91} note="Target 90% · 87 requests this month" />}>
      <Main title="Equipment and access requests" sub="34 open · 4 waiting on you · data source: SharePoint list, Equipment Requests"
        tools={<><Seg items={['All', 'Mine', 'My team']} /><Btn icon="filter">Stage: Open</Btn><Btn icon="file">Export</Btn></>}>
        <div className="flex gap-3.5">
          <Kpi label="Open requests" value="34" delta="+5" sub="19 equipment · 15 access" p={0.57} icon="inbox" />
          <Kpi label="Average approval time" value="1.6 days" delta="-0.4 d" t="blue" sub="Was 4.1 days on email" p={0.4} icon="clock" />
          <Kpi label="Awaiting me" value="4" delta="1 over 3 d" t="red" sub="All at IT security review" p={0.3} icon="checkSq" />
          <Kpi label="Completed this month" value="87" delta="+12%" t="amber" sub="78 approved · 9 rejected" p={0.72} icon="check" />
        </div>
        <div className="flex min-h-0 flex-1 gap-3.5">
          <Card className="w-[420px] shrink-0" pad={false} title="Requests" right={<span>1 to 8 of 34</span>}>
            <div className="flex h-full flex-col">
              <div className="flex h-[42px] shrink-0 items-center justify-between border-b border-line px-4">
                <Seg items={['All 34', 'Equipment 19', 'Access 15']} />
                <span className="text-[11px] text-dim">Newest first</span>
              </div>
              {list.map(([id, title, type, who, dept, approver, stage, t, age], i) => (
                <div key={id} className={`sc-pop flex flex-1 items-center gap-2.5 border-t border-line px-4 first:border-t-0 ${i === 0 ? 'bg-accent/[0.07]' : ''}`} style={{ animationDelay: `${i * 45}ms` }}>
                  <span className="grid h-[30px] w-[30px] shrink-0 place-items-center rounded-[8px]" style={tint(type === 'Equipment' ? 'blue' : 'violet', 0.16)}><Ico n={type === 'Equipment' ? 'box' : 'shield'} s={15} /></span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline gap-2"><span className="truncate text-[12.5px] font-medium text-white">{title}</span></span>
                    <span className="block truncate text-[11px] text-dim">{type} · {who} · {dept}</span>
                  </span>
                  <span className="flex shrink-0 flex-col items-end gap-[3px]">
                    <Tag t={t} dot>{stage}</Tag>
                    <span className="whitespace-nowrap text-[10.5px] text-dim">{approver} · {age}</span>
                  </span>
                </div>
              ))}
            </div>
          </Card>
          <div className="flex min-w-0 flex-1 flex-col gap-3.5">
            <Card className="flex-1" title={<span className="flex items-center gap-2"><span className="font-mono text-[12.5px] text-muted">REQ-2291</span>Request details</span>} right={<Tag t="red" dot>IT security review</Tag>}>
              <div className="flex h-full flex-col justify-between">
                <div className="grid grid-cols-2 gap-x-3 gap-y-2.5">
                  <Field label="Request type"><Ico n="box" s={14} className="text-dim" /><span className="flex-1 truncate">Equipment</span><Ico n="chev" s={13} className="text-dim" /></Field>
                  <Field label="Requested for"><Av i="TK" t="green" s={18} /><span className="truncate">Tom Keller, new hire</span></Field>
                  <Field label="Department"><span className="flex-1 truncate">Field Engineering</span><Ico n="chev" s={13} className="text-dim" /></Field>
                  <Field label="Cost center"><span className="font-mono text-[12px]">CC-4120</span></Field>
                  <Field label="Item"><span className="truncate">Mobile workstation, 16 in</span></Field>
                  <div className="grid grid-cols-2 gap-3">
                    <Field label="Needed by"><span className="whitespace-nowrap">Sep 25</span></Field>
                    <Field label="Est. cost"><span className="tabular-nums">$2,340</span></Field>
                  </div>
                </div>
                <div>
                  <div className="text-[10.5px] font-medium uppercase tracking-[0.08em] text-dim">Business justification</div>
                  <div className="mt-1 rounded-[8px] border border-line bg-base/60 px-2.5 py-2 text-[12px] leading-[1.45] text-muted">
                    Tom starts Sep 28 on the Marlow bridge survey and needs to run CAD and point cloud models on site.
                  </div>
                </div>
                <div className="flex items-center gap-2.5 rounded-[9px] border border-dashed border-white/15 px-2.5 py-2">
                  <span className="grid h-[28px] w-[28px] shrink-0 place-items-center rounded-[7px] bg-white/[0.07] text-muted"><Ico n="file" s={14} /></span>
                  <span className="min-w-0 flex-1"><span className="block truncate text-[12px] text-white">workstation-quote-Q-5512.pdf</span><span className="block text-[10.5px] text-dim">184 KB · added by Daniel Ortiz</span></span>
                  <span className="text-[11px] text-accent-soft">Open</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="min-w-0 flex-1 truncate text-[11px] text-dim">Submitted by Daniel Ortiz</span>
                  <Btn icon="note">Ask for info</Btn>
                  <Btn>Reject</Btn>
                  <span className="inline-flex h-[30px] items-center gap-1.5 whitespace-nowrap rounded-[9px] bg-accent px-3 text-[12px] font-medium text-white"><Ico n="check" s={13} />Approve</span>
                </div>
              </div>
            </Card>
            <Card className="h-[146px] shrink-0" pad={false} title="Approval stages" right="Stage 3 of 5 · 1 d 2 h open">
              <div className="relative flex h-full items-start px-2 pt-4">
                <span className="absolute left-[12%] right-[12%] top-[28px] h-[2px] bg-white/10" />
                <span className="sc-growx absolute left-[12%] top-[28px] h-[2px] w-[38%] bg-accent" />
                {stages.map(([name, sub, s], i) => (
                  <div key={name} className="relative flex min-w-0 flex-1 flex-col items-center text-center">
                    <span className={`grid h-[26px] w-[26px] place-items-center rounded-full border-2 text-[11px] font-medium ${s === 'done' ? 'border-transparent bg-accent text-white' : s === 'now' ? 'border-accent bg-[#161C36] text-white' : 'border-white/20 bg-[#161C36] text-dim'}`}>
                      {s === 'done' ? <Ico n="check" s={13} /> : i + 1}
                    </span>
                    <span className={`mt-1.5 whitespace-nowrap text-[11.5px] font-medium ${s === 'next' ? 'text-muted' : 'text-white'}`}>{name}</span>
                    <span className="whitespace-nowrap text-[10px]" style={{ color: s === 'now' ? fg.red : undefined }}>{sub}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </Main>
      <Rail>
        <RailTitle right="Power Automate">Flow run history</RailTitle>
        <div className="flex flex-col gap-1.5">
          {([
            ['Equipment request approval', 'REQ-2291 · 10:14 AM · 2.1 s', 'Succeeded', 'green'],
            ['Access request approval', 'REQ-2290 · 9:48 AM · 1.8 s', 'Succeeded', 'green'],
            ['Reminder after 2 days', 'REQ-2284 · 9:00 AM · 0.9 s', 'Succeeded', 'green'],
            ['Create purchase order', 'REQ-2287 · 8:31 AM · 30 s', 'Retried', 'amber'],
            ['Equipment request approval', 'REQ-2281 · Sep 14 · 2.4 s', 'Succeeded', 'green'],
          ] as [string, string, string, Tone][]).map(([name, sub, s, t], i) => (
            <div key={i} className="flex items-center gap-2.5 rounded-[10px] border border-line bg-raised px-2.5 py-2">
              <Ico n="route" s={14} style={{ color: fg[t] }} />
              <span className="min-w-0 flex-1"><span className="block truncate text-[12px] text-white">{name}</span><span className="block truncate text-[10.5px] text-dim">{sub}</span></span>
              <Tag t={t}>{s}</Tag>
            </div>
          ))}
        </div>
        <RailTitle right="46 today">Notifications sent</RailTitle>
        <Feed items={[
          ['red', 'Teams', '10:14 AM', 'Approval card sent to Laura Bennett for REQ-2291.', 'Channel: IT Approvals'],
          ['blue', 'Email', '10:14 AM', 'Daniel Ortiz told that the manager approved his request.', 'REQ-2291 · stage 2 of 5 done'],
          ['amber', 'Teams', '9:00 AM', 'Reminder: shared mailbox request has waited 3 days.', 'REQ-2284 · reminder 1 of 2'],
          ['green', 'Email', 'Sep 14', 'James Whitfield told that his desk frame is ready for pickup.', 'REQ-2281 · fulfilled'],
        ]} />
        <div className="mt-auto flex items-center gap-2.5 rounded-[11px] border border-line bg-raised p-3">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[9px] bg-white/[0.07] text-muted"><Ico n="layers" s={16} /></span>
          <span className="min-w-0 flex-1"><span className="block truncate text-[12px] font-medium text-white">SharePoint list: Equipment Requests</span><span className="block truncate text-[10.5px] text-dim">1,206 items · synced 1 minute ago</span></span>
        </div>
      </Rail>
    </Shell>
  );
}
