/**
 * Industry screens, set B: construction accounting (job cost, work in
 * progress, pay application), construction scheduling (Gantt, look-ahead,
 * daily log) and equipment rental (availability, contract, utilization).
 * Same 1440 x 900 design size and helpers as screens.tsx. All names,
 * companies and figures are fictional sample data.
 */
import type { ComponentType } from 'react';
import { Shell, Main, Rail, RailTitle, Feed, SidePlan, Card, Kpi, Tag, Meter, Av, Btn, Seg, Ico, solid, fg, type Tone, type NavItem } from './screens';

const usd = (n: number, d = 0) => `$${n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d })}`;
/** Accounting format: negative amounts in parentheses. */
const acct = (n: number) => (n < 0 ? `(${usd(-n)})` : usd(n));
const pct = (p: number, d = 0) => `${(p * 100).toFixed(d)}%`;
const ini = (s: string) => s.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();
const head = 'px-4 py-2 text-[11px] uppercase tracking-[0.08em] text-dim';
const hatch = 'repeating-linear-gradient(135deg, rgba(255,255,255,0.07) 0 6px, transparent 6px 12px)';

function Check({ done, children }: { done: boolean; children: string }) {
  return (
    <div className="flex h-[24px] items-center gap-2.5">
      <span className={`grid h-[15px] w-[15px] shrink-0 place-items-center rounded-[5px] border ${done ? 'border-transparent bg-accent text-white' : 'border-white/25'}`}>{done && <Ico n="check" s={10} />}</span>
      <span className={`min-w-0 flex-1 truncate text-[12px] ${done ? 'text-muted' : 'text-white'}`}>{children}</span>
    </div>
  );
}

function Line({ l, v, strong = false, t }: { l: string; v: string; strong?: boolean; t?: Tone }) {
  return (
    <div className={`flex items-center justify-between py-[5px] text-[12px] ${strong ? 'border-t border-line pt-2' : ''}`}>
      <span className={strong ? 'font-medium text-white' : 'text-muted'}>{l}</span>
      <span className={`tabular-nums ${strong ? 'text-[14px] font-medium' : ''}`} style={{ color: t ? fg[t] : '#fff' }}>{v}</span>
    </div>
  );
}

/* ================================================ Construction accounting */

const acctNav = (on: string): { title: string; items: NavItem[] }[] => ([
  { title: 'Jobs', items: [{ l: 'Job list', i: 'building', b: '9' }, { l: 'Job cost', i: 'layers' }, { l: 'Change orders', i: 'swap', b: '6', bt: 'amber' }, { l: 'Commitments', i: 'file', b: '84' }] },
  { title: 'Billing', items: [{ l: 'Pay applications', i: 'wallet', b: '3', bt: 'red' }, { l: 'Retainage', i: 'shield' }, { l: 'Receivables', i: 'inbox' }, { l: 'Subcontractor pay', i: 'users' }] },
  { title: 'Reporting', items: [{ l: 'Work in progress', i: 'chart' }, { l: 'Cash forecast', i: 'line' }, { l: 'Payroll by job', i: 'clock' }, { l: 'Settings', i: 'cog' }] },
] as { title: string; items: NavItem[] }[]).map((sec) => ({ ...sec, items: sec.items.map((it) => ({ ...it, on: it.l === on })) }));

const acctSide = <SidePlan label="October close" value="Day 2 of 6" p={0.33} note="WIP review Thursday · 3 pay apps to issue" />;

function JobCost() {
  // code, description, type, budget, committed, actual, estimate to complete
  const rows: [string, string, string, number, number, number, number][] = [
    ['01-500', 'General conditions', 'Self-perform', 412000, 96400, 268300, 150000],
    ['03-300', 'Cast-in-place concrete', 'Subcontract', 688000, 671500, 671500, 0],
    ['05-120', 'Structural steel', 'Subcontract', 924000, 948200, 902700, 45500],
    ['06-100', 'Rough carpentry', 'Self-perform', 186000, 142000, 121400, 58000],
    ['07-500', 'Roofing', 'Subcontract', 342000, 338000, 84500, 253500],
    ['08-400', 'Storefront and glazing', 'Subcontract', 296000, 301800, 0, 301800],
    ['09-250', 'Drywall and framing', 'Subcontract', 518000, 506000, 126500, 379500],
    ['22-000', 'Plumbing', 'Subcontract', 472000, 465000, 209250, 255750],
    ['23-000', 'HVAC', 'Subcontract', 836000, 851000, 297850, 553150],
    ['26-000', 'Electrical', 'Subcontract', 764000, 758000, 303200, 454800],
    ['31-200', 'Earthwork', 'Subcontract', 254000, 262400, 262400, 0],
  ];
  const grid = 'grid grid-cols-[62px_minmax(0,1fr)_88px_88px_88px_88px_82px_104px] items-center';
  const cos: [string, string, number, string, Tone][] = [
    ['CO-004', 'Added exam room casework', 38600, 'Approved', 'green'],
    ['CO-005', 'Rock excavation, footing line C', 52300, 'Approved', 'green'],
    ['CO-006', 'Owner upgrade: rooftop units', 61400, 'Pending', 'amber'],
    ['CO-007', 'Storefront revision, east entry', 25500, 'Pending', 'amber'],
  ];
  return (
    <Shell app="Job Cost" org="Halvorsen Builders, Inc." crumb={['Jobs', '24-017 Larkin Medical Office', 'Job cost']} search="Search jobs, cost codes, vendors" action="New commitment" alerts={4}
      nav={acctNav('Job cost')} side={acctSide}>
      <Main title="Job cost by cost code" sub="24-017 Larkin Medical Office Building · costs posted through Oct 31 · project manager Dana Whitlock"
        tools={<><Seg items={['Cost codes', 'Cost types', 'Vendors']} /><Btn icon="filter">With activity</Btn><Btn icon="file">Export</Btn></>}>
        <div className="flex gap-3.5">
          <Kpi label="Revised contract" value="$6,692,400" delta="+$212k" t="blue" sub="Original $6,480,000 · 5 approved change orders" p={0.97} icon="file" />
          <Kpi label="Cost to date" value="$3,412,600" delta="57%" sub="Of $5,981,200 projected cost" p={0.57} icon="dollar" />
          <Kpi label="Open commitments" value="$2,094,700" delta="31 open" t="amber" sub="Subcontracts and POs not yet invoiced" p={0.36} icon="wallet" />
          <Kpi label="Projected margin" value="10.6%" delta="-0.4 pt" t="red" sub="$711,200 · budgeted 11.0%" p={0.53} icon="line" />
        </div>
        <Card className="flex-1" pad={false} title="Cost codes" right={<><Btn icon="filter">Type: All</Btn><span>11 of 38 codes</span></>}>
          <div className="flex h-full flex-col">
            <div className={`${grid} ${head}`}>
              <span>Code</span><span>Description</span><span className="text-right">Budget</span><span className="text-right">Committed</span><span className="text-right">Actual</span><span className="text-right">Projected</span><span className="text-right">Variance</span><span className="pl-4">Spent</span>
            </div>
            {rows.map(([code, desc, type, budget, committed, actual, etc], i) => {
              const projected = actual + etc;
              const variance = budget - projected;
              const p = actual / projected;
              const t: Tone = variance < -10000 ? 'red' : variance < 0 ? 'amber' : 'green';
              return (
                <div key={code} className={`sc-pop ${grid} border-t border-line px-4 py-[9.5px] text-[12.5px]`} style={{ animationDelay: `${i * 40}ms` }}>
                  <span className="font-mono text-[11.5px] text-muted">{code}</span>
                  <span className="flex min-w-0 items-baseline gap-2 pr-2"><span className="truncate font-medium text-white">{desc}</span><span className="shrink-0 text-[10.5px] text-dim">{type}</span></span>
                  <span className="text-right text-muted tabular-nums">{usd(budget)}</span>
                  <span className="text-right text-muted tabular-nums">{usd(committed)}</span>
                  <span className="text-right text-white tabular-nums">{usd(actual)}</span>
                  <span className="text-right text-white tabular-nums">{usd(projected)}</span>
                  <span className="text-right tabular-nums" style={{ color: fg[t] }}>{acct(variance)}</span>
                  <span className="flex items-center gap-2 pl-4"><Meter p={p} t={t} delay={i * 40} /><span className="w-8 text-right text-[11px] text-dim tabular-nums">{pct(p)}</span></span>
                </div>
              );
            })}
            <div className={`${grid} mt-auto border-t border-line bg-white/[0.03] px-4 py-[10px] text-[12.5px]`}>
              <span />
              <span className="font-medium text-white">Job total, 38 codes</span>
              <span className="text-right text-white tabular-nums">{usd(5956000)}</span>
              <span className="text-right text-white tabular-nums">{usd(5742800)}</span>
              <span className="text-right text-white tabular-nums">{usd(3412600)}</span>
              <span className="text-right text-white tabular-nums">{usd(5981200)}</span>
              <span className="text-right tabular-nums" style={{ color: fg.red }}>{acct(5956000 - 5981200)}</span>
              <span className="pl-4 text-[11px] text-dim">57% spent</span>
            </div>
          </div>
        </Card>
      </Main>
      <Rail>
        <RailTitle right="2 pending">Change orders</RailTitle>
        <div className="flex flex-col gap-1.5">
          {cos.map(([id, what, amt, st, t]) => (
            <div key={id} className="flex items-center gap-2.5 rounded-[10px] border border-line bg-raised px-2.5 py-2">
              <span className="h-8 w-[3px] shrink-0 rounded" style={{ backgroundColor: solid[t] }} />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[12px] text-white">{what}</span>
                <span className="block text-[10.5px] text-dim">{id} · {usd(amt)}</span>
              </span>
              <Tag t={t}>{st}</Tag>
            </div>
          ))}
        </div>
        <div className="rounded-[12px] border border-line bg-raised px-3 py-2">
          <Line l="Original contract" v={usd(6480000)} />
          <Line l="Approved change orders" v={usd(212400)} />
          <Line l="Revised contract" v={usd(6692400)} strong />
          <Line l="Pending, not in contract" v={usd(86900)} t="amber" />
        </div>
        <RailTitle right="This month">Cost alerts</RailTitle>
        <Feed items={[
          ['red', 'Over budget', '2h', 'Structural steel is projected $24,200 over after the added moment connections.', '05-120 · Kestrel Steel invoice 1184'],
          ['amber', 'Commitment above budget', '1d', 'HVAC subcontract exceeds the code budget by $15,000.', '23-000 · buyout variance'],
          ['blue', 'Cost posted', '1d', 'Payroll for week ending Oct 25 posted to 6 cost codes.', '412 hours · $28,640'],
          ['green', 'Code closed', '3d', 'Cast-in-place concrete closed $16,500 under budget.', '03-300 · final invoice paid'],
        ]} />
      </Rail>
    </Shell>
  );
}

function Wip() {
  // job no., job, project manager, revised contract, estimated cost, cost to date, billed to date
  const jobs: [string, string, string, number, number, number, number][] = [
    ['24-017', 'Larkin Medical Office Building', 'D. Whitlock', 6692400, 5981200, 3412600, 3806100],
    ['24-009', 'Pruitt Street Parking Deck', 'R. Amato', 4180000, 3762000, 2821500, 3010000],
    ['24-021', 'Eastbrook Elementary Addition', 'S. Okafor', 3240000, 2948400, 884520, 1134000],
    ['23-044', 'Wexford Distribution Center TI', 'R. Amato', 1860000, 1674000, 1506600, 1581000],
    ['24-012', 'Calder Bank Branch', 'D. Whitlock', 2450000, 2229500, 1337700, 1470000],
    ['24-026', 'Riverton Fire Station No. 4', 'S. Okafor', 5120000, 4710400, 471040, 640000],
    ['23-051', 'Mason Avenue Retail Shell', 'J. Brandt', 980000, 911400, 820260, 833000],
    ['24-003', 'St. Brendan Parish Hall', 'J. Brandt', 1420000, 1320600, 990450, 1136000],
    ['24-015', 'Okemah Water Plant Upgrade', 'R. Amato', 2760000, 2566800, 1540080, 1518000],
  ];
  const calc = jobs.map(([no, name, pm, contract, est, cost, billed]) => {
    const p = cost / est;
    const earned = Math.round(contract * p);
    return { no, name, pm, contract, est, cost, billed, p, earned, diff: billed - earned };
  });
  const sum = (f: (r: (typeof calc)[number]) => number) => calc.reduce((a, r) => a + f(r), 0);
  const over = sum((r) => Math.max(r.diff, 0));
  const under = sum((r) => Math.max(-r.diff, 0));
  const tot = { contract: sum((r) => r.contract), est: sum((r) => r.est), cost: sum((r) => r.cost), earned: sum((r) => r.earned), billed: sum((r) => r.billed) };
  const grid = 'grid grid-cols-[minmax(0,1fr)_92px_92px_92px_50px_92px_92px_96px] items-center';
  return (
    <Shell app="Job Cost" org="Halvorsen Builders, Inc." crumb={['Reporting', 'Work in progress']} search="Search jobs, cost codes, vendors" action="New adjustment" alerts={4}
      nav={acctNav('Work in progress')} side={acctSide}>
      <Main title="Work in progress report" sub="As of Oct 31 · 9 open jobs · percent complete by cost to cost · draft, not yet posted"
        tools={<><Seg items={['Open jobs', 'Closed this year']} /><Btn icon="cal">Oct 31</Btn><Btn icon="file">Export</Btn></>}>
        <div className="flex gap-3.5">
          <Kpi label="Contract value, open jobs" value={`$${(tot.contract / 1e6).toFixed(1)}M`} delta="9 jobs" t="blue" sub={`${usd(tot.contract - tot.earned)} left to earn`} p={tot.earned / tot.contract} icon="building" />
          <Kpi label="Earned revenue" value={usd(tot.earned)} delta={pct(tot.earned / tot.contract)} sub={`Billed to date ${usd(tot.billed)}`} p={tot.earned / tot.contract} icon="dollar" />
          <Kpi label="Overbilled" value={usd(over)} delta={`${calc.filter((r) => r.diff > 0).length} jobs`} t="amber" sub="Billings in excess of earned revenue" p={over / (over + under)} icon="up" />
          <Kpi label="Underbilled" value={usd(under)} delta={`${calc.filter((r) => r.diff < 0).length} jobs`} t="red" sub="Earned revenue not yet billed" p={under / (over + under)} icon="flag" />
        </div>
        <Card className="flex-1" pad={false} title="Open jobs" right={<><Btn icon="filter">Manager: All</Btn><span>Sorted by job number</span></>}>
          <div className="flex h-full flex-col">
            <div className={`${grid} ${head}`}>
              <span>Job</span><span className="text-right">Contract</span><span className="text-right">Est. cost</span><span className="text-right">Cost to date</span><span className="text-right">%</span><span className="text-right">Earned</span><span className="text-right">Billed</span><span className="text-right">Over (under)</span>
            </div>
            {calc.map((r, i) => {
              const t: Tone = r.diff > 0 ? 'amber' : r.diff < 0 ? 'red' : 'gray';
              return (
                <div key={r.no} className={`sc-pop ${grid} border-t border-line px-4 py-[7.5px] text-[12.5px]`} style={{ animationDelay: `${i * 40}ms` }}>
                  <span className="min-w-0 pr-2"><span className="block truncate font-medium leading-tight text-white">{r.name}</span><span className="block text-[10.5px] leading-tight text-dim">{r.no} · {r.pm}</span></span>
                  <span className="text-right text-muted tabular-nums">{usd(r.contract)}</span>
                  <span className="text-right text-muted tabular-nums">{usd(r.est)}</span>
                  <span className="text-right text-muted tabular-nums">{usd(r.cost)}</span>
                  <span className="text-right text-white tabular-nums">{pct(r.p)}</span>
                  <span className="text-right text-white tabular-nums">{usd(r.earned)}</span>
                  <span className="text-right text-white tabular-nums">{usd(r.billed)}</span>
                  <span className="text-right font-medium tabular-nums" style={{ color: fg[t] }}>{acct(r.diff)}</span>
                </div>
              );
            })}
            <div className={`${grid} mt-auto border-t border-line bg-white/[0.03] px-4 py-[10px] text-[12.5px]`}>
              <span className="font-medium text-white">Total, 9 jobs</span>
              <span className="text-right text-white tabular-nums">{usd(tot.contract)}</span>
              <span className="text-right text-white tabular-nums">{usd(tot.est)}</span>
              <span className="text-right text-white tabular-nums">{usd(tot.cost)}</span>
              <span className="text-right text-white tabular-nums">{pct(tot.cost / tot.est)}</span>
              <span className="text-right text-white tabular-nums">{usd(tot.earned)}</span>
              <span className="text-right text-white tabular-nums">{usd(tot.billed)}</span>
              <span className="text-right font-medium tabular-nums" style={{ color: fg[over - under > 0 ? 'amber' : 'red'] }}>{acct(over - under)}</span>
            </div>
          </div>
        </Card>
      </Main>
      <Rail>
        <RailTitle right="Oct 31">Balance sheet entry</RailTitle>
        <div className="rounded-[12px] border border-line bg-raised px-3 py-2">
          <Line l="Billings in excess of costs" v={usd(over)} t="amber" />
          <Line l="Costs in excess of billings" v={usd(under)} t="red" />
          <Line l={over > under ? 'Net overbilled' : 'Net underbilled'} v={usd(Math.abs(over - under))} strong />
          <div className="mt-1 text-[10.5px] leading-[1.45] text-dim">Overbilling posts as a liability and underbilling as an asset. The entry reverses on the first day of next month.</div>
        </div>
        <RailTitle right="4 jobs">Needs review</RailTitle>
        <div className="flex flex-col gap-1.5">
          {([
            ['Okemah Water Plant Upgrade', 'Underbilled and 60% complete. Pay app 5 not issued.', 'red'],
            ['Pruitt Street Parking Deck', 'Underbilled. Stored material not on last pay app.', 'red'],
            ['Riverton Fire Station No. 4', 'Billed 12.5% of contract at 10% complete.', 'amber'],
            ['Wexford Distribution Center TI', '90% complete. Estimate not updated in 45 days.', 'amber'],
          ] as [string, string, Tone][]).map(([n, d, t]) => (
            <div key={n} className="flex gap-2.5 rounded-[10px] border border-line bg-raised px-2.5 py-2">
              <span className="w-[3px] shrink-0 rounded" style={{ backgroundColor: solid[t] }} />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[12px] font-medium text-white">{n}</span>
                <span className="block text-[10.5px] leading-[1.4] text-dim">{d}</span>
              </span>
            </div>
          ))}
        </div>
        <RailTitle right="Month-end">Review steps</RailTitle>
        <div className="rounded-[12px] border border-line bg-raised px-3 py-2">
          <Check done>Costs posted through Oct 31</Check>
          <Check done>Change orders updated on all jobs</Check>
          <Check done={false}>Cost to complete confirmed by each manager</Check>
          <Check done={false}>Controller sign-off and journal entry</Check>
        </div>
      </Rail>
    </Shell>
  );
}

function PayApp() {
  // item, description, scheduled value, previous applications, this period, stored materials
  const sov: [string, string, number, number, number, number][] = [
    ['1', 'General conditions', 486000, 243000, 40500, 0],
    ['2', 'Sitework and earthwork', 312000, 312000, 0, 0],
    ['3', 'Concrete', 792000, 760320, 31680, 0],
    ['4', 'Structural steel', 1068000, 854400, 160200, 0],
    ['5', 'Carpentry and casework', 264000, 52800, 39600, 18400],
    ['6', 'Roofing', 396000, 0, 99000, 42000],
    ['7', 'Storefront and glazing', 348000, 0, 0, 0],
    ['8', 'Drywall and finishes', 702000, 70200, 105300, 0],
    ['9', 'Plumbing', 548000, 164400, 82200, 0],
    ['10', 'HVAC', 964000, 192800, 144600, 61500],
    ['11', 'Electrical', 600000, 180000, 60000, 0],
    ['12', 'Change orders 1 to 5', 212400, 52300, 38600, 0],
  ];
  const rate = 0.1;
  const t = sov.reduce((a, [, , s, p, c, m]) => ({ s: a.s + s, p: a.p + p, c: a.c + c, m: a.m + m }), { s: 0, p: 0, c: 0, m: 0 });
  const done = t.p + t.c + t.m;
  const ret = done * rate;
  const prevCert = t.p * (1 - rate);
  const due = done - ret - prevCert;
  const grid = 'grid grid-cols-[26px_minmax(0,1fr)_92px_88px_84px_70px_92px_46px_88px_76px] items-center';
  const r = 'text-right tabular-nums';
  return (
    <Shell app="Job Cost" org="Halvorsen Builders, Inc." crumb={['Billing', 'Pay applications', 'Application 7']} search="Search jobs, cost codes, vendors" action="New pay application" alerts={4}
      nav={acctNav('Pay applications')} side={acctSide}>
      <Main title="Pay application 7" sub="24-017 Larkin Medical Office Building · period ending Oct 31 · owner Larkin Health Partners · retainage 10%"
        tools={<><Tag t="amber" dot>In review</Tag><Btn icon="file">Preview forms</Btn><Btn icon="check">Submit</Btn></>}>
        <div className="flex gap-3.5">
          <Kpi label="Contract sum to date" value={usd(t.s)} delta="5 COs" t="blue" sub="Original $6,480,000 plus $212,400" p={1} icon="file" />
          <Kpi label="Completed and stored" value={usd(done)} delta={pct(done / t.s, 1)} sub={`${usd(t.c + t.m)} this period`} p={done / t.s} icon="layers" />
          <Kpi label="Retainage held" value={usd(ret)} delta="10%" t="amber" sub="Released at substantial completion" p={0.1} icon="shield" />
          <Kpi label="Current payment due" value={usd(due)} delta="Net 30" t="red" sub="After retainage and prior certificates" p={due / done} icon="dollar" />
        </div>
        <Card className="flex-1" pad={false} title="Schedule of values" right={<><span>12 lines</span><Btn icon="plus">Add change order line</Btn></>}>
          <div className="flex h-full flex-col">
            <div className={`${grid} ${head}`}>
              <span>#</span><span>Description of work</span><span className="text-right">Scheduled</span><span className="text-right">Previous</span><span className="text-right">This period</span><span className="text-right">Stored</span><span className="text-right">Total</span><span className="text-right">%</span><span className="text-right">Balance</span><span className="text-right">Retainage</span>
            </div>
            {sov.map(([no, desc, s, p, c, m], i) => {
              const tot = p + c + m;
              return (
                <div key={no} className={`sc-pop ${grid} border-t border-line px-4 py-[8px] text-[12px] ${c + m > 0 ? '' : 'opacity-70'}`} style={{ animationDelay: `${i * 35}ms` }}>
                  <span className="text-dim tabular-nums">{no}</span>
                  <span className="truncate pr-2 font-medium text-white">{desc}</span>
                  <span className={`${r} text-muted`}>{usd(s)}</span>
                  <span className={`${r} text-muted`}>{usd(p)}</span>
                  <span className={`${r} ${c > 0 ? 'text-white' : 'text-dim'}`}>{usd(c)}</span>
                  <span className={`${r} ${m > 0 ? 'text-white' : 'text-dim'}`}>{usd(m)}</span>
                  <span className={`${r} text-white`}>{usd(tot)}</span>
                  <span className={`${r} text-muted`}>{pct(tot / s)}</span>
                  <span className={`${r} text-muted`}>{usd(s - tot)}</span>
                  <span className={`${r} text-muted`}>{usd(tot * rate)}</span>
                </div>
              );
            })}
            <div className={`${grid} mt-auto border-t border-line bg-white/[0.03] px-4 py-[10px] text-[12px] font-medium text-white`}>
              <span /><span>Total</span>
              <span className={r}>{usd(t.s)}</span><span className={r}>{usd(t.p)}</span><span className={r}>{usd(t.c)}</span><span className={r}>{usd(t.m)}</span>
              <span className={r}>{usd(done)}</span><span className={r}>{pct(done / t.s)}</span><span className={r}>{usd(t.s - done)}</span><span className={r}>{usd(ret)}</span>
            </div>
          </div>
        </Card>
      </Main>
      <Rail>
        <RailTitle right="Application 7">Summary</RailTitle>
        <div className="rounded-[12px] border border-line bg-raised px-3 py-2">
          <Line l="Contract sum to date" v={usd(t.s)} />
          <Line l="Total completed and stored" v={usd(done)} />
          <Line l="Retainage, 10%" v={`(${usd(ret)})`} />
          <Line l="Earned less retainage" v={usd(done - ret)} />
          <Line l="Less previous certificates" v={`(${usd(prevCert)})`} />
          <Line l="Current payment due" v={usd(due)} strong t="green" />
          <Line l="Balance to finish, with retainage" v={usd(t.s - (done - ret))} />
        </div>
        <RailTitle right="2 of 4 done">Approval</RailTitle>
        <div className="flex flex-col gap-1.5">
          {([
            ['Project manager review', 'Dana Whitlock · Nov 2', 'Done', 'green'],
            ['Controller review', 'Marisol Vega · Nov 3', 'Done', 'green'],
            ['Architect certification', 'Sent Nov 3 · due Nov 10', 'Waiting', 'amber'],
            ['Owner payment', 'Due 30 days after certification', 'Planned', 'gray'],
          ] as [string, string, string, Tone][]).map(([n, d, s, tone]) => (
            <div key={n} className="flex items-center gap-2.5 rounded-[10px] border border-line bg-raised px-2.5 py-2">
              <span className="h-2.5 w-2.5 shrink-0 rotate-45" style={{ backgroundColor: solid[tone] }} />
              <span className="min-w-0 flex-1"><span className="block truncate text-[12px] text-white">{n}</span><span className="block truncate text-[10.5px] text-dim">{d}</span></span>
              <Tag t={tone}>{s}</Tag>
            </div>
          ))}
        </div>
        <RailTitle right="7 of 9 received">Subcontractor lien waivers</RailTitle>
        <div className="flex flex-col">
          {([
            ['Kestrel Steel Erectors', 'Conditional waiver · $160,200', 'Received', 'green'],
            ['Dunmore Electric', 'Conditional waiver · $60,000', 'Received', 'green'],
            ['Pallister Roofing', 'Requested Oct 28', 'Missing', 'red'],
            ['Oriole Plumbing', 'Requested Oct 28', 'Missing', 'red'],
          ] as [string, string, string, Tone][]).map(([n, d, s, tone]) => (
            <div key={n} className="flex items-center gap-2.5 border-t border-line py-2 first:border-t-0">
              <span className="min-w-0 flex-1"><span className="block truncate text-[12px] text-white">{n}</span><span className="block truncate text-[10.5px] text-dim">{d}</span></span>
              <Tag t={tone} dot>{s}</Tag>
            </div>
          ))}
        </div>
      </Rail>
    </Shell>
  );
}

/* ================================================ Construction scheduling */

const schedNav = (on: string): { title: string; items: NavItem[] }[] => ([
  { title: 'Schedule', items: [{ l: 'Master schedule', i: 'line' }, { l: 'Look-ahead', i: 'cal', b: '3 wk' }, { l: 'Milestones', i: 'flag', b: '2', bt: 'amber' }, { l: 'Baselines', i: 'layers' }] },
  { title: 'Field', items: [{ l: 'Daily logs', i: 'note', b: '1', bt: 'red' }, { l: 'Delays', i: 'clock', b: '2', bt: 'red' }, { l: 'Inspections', i: 'checkSq', b: '5' }, { l: 'Deliveries', i: 'truck' }] },
  { title: 'Resources', items: [{ l: 'Crews', i: 'users' }, { l: 'Subcontractors', i: 'building', b: '14' }, { l: 'Reports', i: 'chart' }, { l: 'Settings', i: 'cog' }] },
] as { title: string; items: NavItem[] }[]).map((sec) => ({ ...sec, items: sec.items.map((it) => ({ ...it, on: it.l === on })) }));

const schedSide = <SidePlan label="Schedule progress" value="38% of 41%" p={0.38} note="3 calendar days behind baseline" />;

function Gantt() {
  const total = 70;
  const today = 32;
  // id, activity, responsible, start day, duration, percent done, critical, float days, predecessor row
  const acts: [string, string, string, number, number, number, boolean, number, number | null][] = [
    ['A100', 'Footings and foundation walls', 'Tamarack concrete crew', 0, 10, 1, true, 0, null],
    ['A110', 'Underslab plumbing and electrical', 'Oriole Plumbing', 10, 6, 1, true, 0, 0],
    ['A120', 'Slab on grade', 'Tamarack concrete crew', 16, 6, 1, true, 0, 1],
    ['A200', 'Structural steel erection', 'Kestrel Steel Erectors', 22, 14, 0.7, true, 0, 2],
    ['A210', 'Masonry stair cores', 'Bramwell Masonry', 22, 10, 0.9, false, 6, 2],
    ['A220', 'Metal deck and elevated slab', 'Tamarack concrete crew', 36, 10, 0, true, 0, 3],
    ['A300', 'Roof framing and deck', 'Kestrel Steel Erectors', 46, 8, 0, true, 0, 5],
    ['A310', 'Exterior framing and sheathing', 'Sablewood Framing', 46, 12, 0, false, 4, 5],
    ['A320', 'Roofing membrane', 'Pallister Roofing', 54, 8, 0, true, 0, 6],
    ['A330', 'Mechanical and electrical rough-in', 'Oriole and Dunmore', 46, 18, 0, false, 6, 5],
  ];
  const n = acts.length + 1;
  const x = (d: number) => `${(d / total) * 100}%`;
  const weeks = ['Sep 7', 'Sep 14', 'Sep 21', 'Sep 28', 'Oct 5', 'Oct 12', 'Oct 19', 'Oct 26', 'Nov 2', 'Nov 9'];
  return (
    <Shell app="Scheduler" org="Tamarack Construction Group" crumb={['Harlan Street Mixed-Use, Building B', 'Master schedule']} search="Search activities, crews, logs" action="New activity" alerts={3}
      nav={schedNav('Master schedule')} side={schedSide}>
      <Main title="Master schedule" sub="Harlan Street Mixed-Use, Building B · structure and enclosure phase · data date Fri, Oct 9"
        tools={<><Seg items={['Gantt', 'List', 'Network']} /><Btn icon="filter">Critical first</Btn><Btn icon="layers">Baseline 2</Btn></>}>
        <div className="flex gap-3.5">
          <Kpi label="Percent complete" value="38%" delta="Plan 41%" t="amber" sub="Earned by activity duration" p={0.38} icon="line" />
          <Kpi label="Critical path" value="7 activities" delta="0 d float" t="red" sub="Steel to deck to roof to dry-in" p={0.7} icon="route" />
          <Kpi label="Building dry-in" value="Nov 8" delta="+3 days" t="red" sub="Baseline Nov 5 · contract Nov 12" p={0.52} icon="flag" />
          <Kpi label="Open delays" value="2" delta="5 days" t="blue" sub="1 excusable · 1 under review" p={0.3} icon="clock" />
        </div>
        <Card className="flex-1" pad={false}>
          <div className="flex h-full flex-col">
            <div className="flex h-[38px] shrink-0 border-b border-line text-[11px] text-dim">
              <span className="flex w-[232px] shrink-0 items-center px-3.5 uppercase tracking-[0.08em]">Activity</span>
              <span className="flex flex-1">
                {weeks.map((w, i) => <span key={w} className={`flex flex-1 items-center border-l border-line px-2 ${i === 4 ? 'text-white' : ''}`}>{w}</span>)}
              </span>
            </div>
            <div className="relative flex min-h-0 flex-1 flex-col">
              <div className="pointer-events-none absolute inset-y-0 left-[232px] right-0 flex">
                {weeks.map((w, i) => <span key={w} className={`flex-1 border-l border-line ${i === 4 ? 'bg-accent/[0.04]' : ''}`} />)}
              </div>
              <div className="pointer-events-none absolute inset-y-0 left-[232px] right-0">
                {acts.map(([id, , , , , , , , pred], i) => {
                  if (pred === null) return null;
                  const p = acts[pred];
                  return (
                    <span key={id} className="absolute w-px bg-white/30" style={{ left: x(p[3] + p[4]), top: `calc(${((pred + 0.5) / n) * 100}% + 12px)`, height: `calc(${((i - pred) / n) * 100}% - 12px)` }}>
                      <span className="absolute -bottom-[3px] -left-[3px] h-[7px] w-[7px] rounded-full border border-white/60 bg-surface" />
                    </span>
                  );
                })}
                <span className="absolute w-px bg-white/30" style={{ left: x(62), top: `calc(${(8.5 / n) * 100}% + 12px)`, height: `calc(${(2 / n) * 100}% - 12px)` }} />
              </div>
              <div className="pointer-events-none absolute inset-y-0 z-10 w-px bg-accent" style={{ left: `calc(232px + (100% - 232px) * ${today / total})` }}>
                <span className="absolute -left-[26px] -top-[9px] whitespace-nowrap rounded-full bg-accent px-2 text-[10px] font-medium leading-[18px] text-white">Oct 9</span>
              </div>
              {acts.map(([id, name, who, s, d, done, crit, float], i) => {
                const t: Tone = crit ? 'red' : 'blue';
                return (
                  <div key={id} className="relative flex flex-1 items-center border-b border-line">
                    <span className="flex w-[232px] shrink-0 items-center gap-2.5 px-3.5">
                      <span className="w-[34px] shrink-0 font-mono text-[10.5px] text-dim">{id}</span>
                      <span className="min-w-0 flex-1"><span className="block truncate text-[12.5px] font-medium text-white">{name}</span><span className="block truncate text-[10.5px] text-dim">{who}</span></span>
                    </span>
                    <span className="relative h-[24px] flex-1">
                      {i === 3 && <span className="absolute -bottom-[7px] h-[3px] rounded-full bg-white/30" style={{ left: x(22), width: x(11) }} />}
                      {float > 0 && <span className="absolute top-1/2 border-t border-dashed border-white/35" style={{ left: x(s + d), width: x(float) }} />}
                      <span className="absolute inset-y-0 overflow-hidden rounded-[7px]" style={{ left: x(s), width: x(d), backgroundColor: `${solid[t]}38`, boxShadow: crit ? `inset 0 0 0 1px ${solid[t]}` : undefined }}>
                        <span className="sc-growx absolute inset-y-0 left-0" style={{ width: `${done * 100}%`, backgroundColor: solid[t], opacity: 0.85, animationDelay: `${i * 60}ms` }} />
                        <span className="absolute inset-0 flex items-center px-2 text-[10.5px] font-medium text-white">{done === 1 ? 'Done' : done > 0 ? pct(done) : `${d} d`}</span>
                      </span>
                      {float > 0 && <span className="absolute top-1/2 -translate-y-1/2 pl-1.5 text-[10px] text-dim" style={{ left: x(s + d + float) }}>{float} d float</span>}
                    </span>
                  </div>
                );
              })}
              <div className="relative flex flex-1 items-center">
                <span className="flex w-[232px] shrink-0 items-center gap-2.5 px-3.5">
                  <span className="w-[34px] shrink-0 font-mono text-[10.5px] text-dim">M400</span>
                  <span className="min-w-0 flex-1"><span className="block truncate text-[12.5px] font-medium text-white">Building dry-in</span><span className="block truncate text-[10.5px] text-dim">Milestone · contract date Nov 12</span></span>
                </span>
                <span className="relative h-[24px] flex-1">
                  <span className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rotate-45 border-2 border-white bg-accent" style={{ left: x(62) }} />
                  <span className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-white/40" style={{ left: x(59) }} />
                  <span className="absolute top-1/2 -translate-y-1/2 pl-3 text-[10.5px] text-accent-soft" style={{ left: x(62) }}>Nov 8</span>
                </span>
              </div>
            </div>
            <div className="flex h-[34px] shrink-0 items-center gap-4 border-t border-line px-3.5 text-[11px] text-dim">
              <span className="flex items-center gap-1.5"><span className="h-2.5 w-4 rounded-[3px]" style={{ backgroundColor: solid.red }} />Critical</span>
              <span className="flex items-center gap-1.5"><span className="h-2.5 w-4 rounded-[3px]" style={{ backgroundColor: solid.blue }} />Has float</span>
              <span className="flex items-center gap-1.5"><span className="w-4 border-t border-dashed border-white/50" />Total float</span>
              <span className="flex items-center gap-1.5"><span className="h-[3px] w-4 rounded-full bg-white/30" />Baseline</span>
              <span className="flex items-center gap-1.5"><span className="h-3 w-px bg-white/40" />Finish to start link</span>
              <span className="flex-1" />
              <span>10 of 46 activities in this phase</span>
            </div>
          </div>
        </Card>
      </Main>
      <Rail>
        <RailTitle right={<Tag t="red" dot>Critical</Tag>}>A200 · Steel erection</RailTitle>
        <div className="rounded-[12px] border border-line bg-raised p-3">
          <div className="flex items-center justify-between text-[12px]"><span className="text-white">Sep 29</span><Ico n="right" s={13} className="text-dim" /><span className="text-white">Oct 13</span></div>
          <div className="mt-2.5"><Meter p={0.7} t="red" h={5} /></div>
          <div className="mt-2 flex justify-between text-[10.5px] text-dim"><span>70% · sequence 3 of 4</span><span>Baseline finish Oct 10</span></div>
          <div className="mt-3 grid grid-cols-3 gap-2 border-t border-line pt-2.5 text-[10.5px] text-dim">
            <span><b className="block text-[12.5px] font-medium text-white">14 d</b>Duration</span>
            <span><b className="block text-[12.5px] font-medium text-white">0 d</b>Total float</span>
            <span><b className="block text-[12.5px] font-medium text-white">+3 d</b>Variance</span>
          </div>
        </div>
        <RailTitle right="5 days total">Delay events</RailTitle>
        <div className="flex flex-col gap-1.5">
          {([
            ['Steel delivery, sequence 3', 'Supplier · 3 days · on critical path', 'Under review', 'amber'],
            ['High wind, crane shut down', 'Weather · 2 days · A200', 'Excusable', 'blue'],
          ] as [string, string, string, Tone][]).map(([nm, d, s, t]) => (
            <div key={nm} className="flex items-center gap-2.5 rounded-[10px] border border-line bg-raised px-2.5 py-2">
              <span className="h-8 w-[3px] shrink-0 rounded" style={{ backgroundColor: solid[t] }} />
              <span className="min-w-0 flex-1"><span className="block truncate text-[12px] text-white">{nm}</span><span className="block truncate text-[10.5px] text-dim">{d}</span></span>
              <Tag t={t}>{s}</Tag>
            </div>
          ))}
        </div>
        <RailTitle right="Live">Schedule updates</RailTitle>
        <Feed items={[
          ['red', 'Forecast changed', '1h', 'Dry-in moved from Nov 5 to Nov 8 after the steel update.', 'M400 · 4 days before contract date'],
          ['amber', 'Recovery option', '3h', 'Saturday deck crew on Oct 17 would recover 1 day.', 'A220 · needs approval'],
          ['blue', 'Progress posted', '5h', 'Masonry stair cores at 90% from the daily log.', 'A210 · 6 days float left'],
          ['green', 'Activity closed', '2d', 'Slab on grade finished on the baseline date.', 'A120 · inspection passed'],
        ]} />
      </Rail>
    </Shell>
  );
}

function LookAhead() {
  const days = ['M 12', 'T 13', 'W 14', 'T 15', 'F 16', 'M 19', 'T 20', 'W 21', 'T 22', 'F 23', 'M 26', 'T 27', 'W 28', 'T 29', 'F 30'];
  // start day index, length in days, task, tone, has open constraint
  type Blk = [number, number, string, Tone, boolean?];
  const rows: { n: string; role: string; men: string; t: Tone; b: Blk[] }[] = [
    { n: 'Tamarack concrete crew', role: 'Self-perform', men: '6', t: 'red', b: [[0, 3, 'Elevated slab, pour 1', 'red'], [3, 2, 'Cure and strip', 'red'], [5, 3, 'Elevated slab, pour 2', 'red'], [10, 2, 'Stair pan infill', 'blue']] },
    { n: 'Kestrel Steel Erectors', role: 'Structural steel', men: '8', t: 'red', b: [[0, 2, 'Steel sequence 4', 'red'], [2, 3, 'Metal deck, level 2', 'red'], [5, 4, 'Roof framing', 'red'], [9, 3, 'Roof deck', 'red']] },
    { n: 'Bramwell Masonry', role: 'Masonry', men: '5', t: 'blue', b: [[0, 4, 'Stair core 2', 'blue'], [5, 3, 'Elevator shaft', 'blue', true]] },
    { n: 'Oriole Plumbing', role: 'Plumbing', men: '4', t: 'green', b: [[3, 3, 'Level 1 rough-in, east', 'green'], [6, 4, 'Level 1 rough-in, west', 'green'], [11, 3, 'Risers', 'green']] },
    { n: 'Dunmore Electric', role: 'Electrical', men: '5', t: 'amber', b: [[4, 4, 'Level 1 conduit', 'amber'], [8, 4, 'Panels and feeders', 'amber', true], [12, 3, 'Level 2 conduit', 'amber']] },
    { n: 'Sablewood Framing', role: 'Exterior framing', men: '7', t: 'violet', b: [[7, 4, 'Exterior framing, south', 'violet'], [11, 4, 'Exterior framing, east', 'violet']] },
    { n: 'Pallister Roofing', role: 'Roofing', men: '6', t: 'blue', b: [[12, 3, 'Roof membrane', 'blue', true]] },
    { n: 'Inspections', role: 'City and third party', men: '', t: 'gray', b: [[2, 1, 'Rebar', 'gray'], [8, 1, 'Deck', 'gray'], [14, 1, 'MEP', 'gray']] },
  ];
  const x = (d: number) => `calc(${(d / 15) * 100}% + 2px)`;
  const w = (d: number) => `calc(${(d / 15) * 100}% - 4px)`;
  const cons: [string, string, string, string, Tone][] = [
    ['Submittal', 'Switchgear shop drawings not approved', 'Dunmore Electric · need by Oct 16', 'Late', 'red'],
    ['Material', 'Roof insulation delivery not confirmed', 'Pallister Roofing · need by Oct 26', 'Open', 'amber'],
    ['RFI', 'RFI 41: elevator pit embed location', 'Architect · need by Oct 15', 'Open', 'amber'],
    ['Inspection', 'Rebar inspection booked for Oct 14', 'City inspector · 7:30 AM', 'Cleared', 'green'],
    ['Access', 'Hoist relocated to the north side', 'Tamarack · done Oct 8', 'Cleared', 'green'],
  ];
  return (
    <Shell app="Scheduler" org="Tamarack Construction Group" crumb={['Harlan Street Mixed-Use, Building B', 'Look-ahead']} search="Search activities, crews, logs" action="New task" alerts={3}
      nav={schedNav('Look-ahead')} side={schedSide}>
      <Main title="Three-week look-ahead" sub="Oct 12 to Oct 30 · issued Fri, Oct 9 for the Monday coordination meeting · 7 crews"
        tools={<><Seg items={['3 weeks', '6 weeks']} /><Btn icon="filter">All trades</Btn><Btn icon="file">Print for meeting</Btn></>}>
        <div className="flex gap-3.5">
          <Kpi label="Tasks in window" value="24" delta="14 critical" sub="From 11 master schedule activities" p={0.58} icon="checkSq" />
          <Kpi label="Open constraints" value="3" delta="1 late" t="red" sub="Each one blocks a task in the window" p={0.3} icon="flag" />
          <Kpi label="Peak headcount" value="41" delta="Wk of Oct 26" t="blue" sub="7 crews on site at once" p={0.82} icon="users" />
          <Kpi label="Plan reliability" value="82%" delta="18 of 22" t="amber" sub="Tasks finished as planned last week" p={0.82} icon="line" />
        </div>
        <Card className="flex-1" pad={false}>
          <div className="flex h-full flex-col">
            <div className="flex h-[26px] shrink-0 border-b border-line text-[10.5px] uppercase tracking-[0.08em] text-dim">
              <span className="w-[196px] shrink-0" />
              {['Week 1 · Oct 12', 'Week 2 · Oct 19', 'Week 3 · Oct 26'].map((wk, i) => <span key={wk} className={`flex flex-1 items-center border-l border-line px-2 ${i === 0 ? 'text-white' : ''}`}>{wk}</span>)}
            </div>
            <div className="flex h-[28px] shrink-0 border-b border-line text-[11px] text-dim">
              <span className="flex w-[196px] shrink-0 items-center px-3.5 uppercase tracking-[0.08em]">Crew</span>
              <span className="flex flex-1">
                {days.map((d, i) => <span key={d} className={`flex flex-1 items-center justify-center border-l ${i % 5 === 0 ? 'border-line' : 'border-white/[0.04]'}`}>{d}</span>)}
              </span>
            </div>
            <div className="relative flex min-h-0 flex-1 flex-col">
              <div className="pointer-events-none absolute inset-y-0 left-[196px] right-0 flex">
                {days.map((d, i) => <span key={d} className={`flex-1 border-l ${i % 5 === 0 ? 'border-line' : 'border-white/[0.04]'}`} />)}
              </div>
              {rows.map((row, ri) => (
                <div key={row.n} className="relative flex flex-1 items-center border-b border-line last:border-b-0">
                  <span className="flex w-[196px] shrink-0 items-center gap-2.5 px-3.5">
                    <Av i={ini(row.n)} t={row.t} s={26} />
                    <span className="min-w-0 flex-1"><span className="block truncate text-[12.5px] font-medium text-white">{row.n}</span><span className="block truncate text-[10.5px] text-dim">{row.role}{row.men && ` · ${row.men} workers`}</span></span>
                  </span>
                  <span className="relative h-full flex-1">
                    {row.b.map(([s, d, label, t, con], j) => (
                      <span key={j} className="sc-pop absolute inset-y-[9px] flex items-center overflow-hidden rounded-[8px] border" style={{ left: x(s), width: w(d), backgroundColor: `${solid[t]}26`, borderColor: con ? solid.red : `${solid[t]}66`, borderStyle: con ? 'dashed' : 'solid', animationDelay: `${ri * 40 + j * 60}ms` }}>
                        <span className="h-full w-[3px] shrink-0" style={{ backgroundColor: solid[t] }} />
                        <span className={`min-w-0 flex-1 truncate text-[11px] font-medium leading-tight text-white ${d === 1 ? 'px-1 text-center' : 'px-1.5'}`}>{label}</span>
                        {con && <Ico n="flag" s={12} className="mr-1.5" style={{ color: fg.red }} />}
                      </span>
                    ))}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex h-[34px] shrink-0 items-center gap-4 border-t border-line px-3.5 text-[11px] text-dim">
              <span className="flex items-center gap-1.5"><span className="h-2.5 w-4 rounded-[3px]" style={{ backgroundColor: solid.red }} />On the critical path</span>
              <span className="flex items-center gap-1.5"><span className="h-2.5 w-4 rounded-[3px] border border-dashed" style={{ borderColor: solid.red }} />Open constraint</span>
              <span className="flex items-center gap-1.5"><span className="h-2.5 w-4 rounded-[3px]" style={{ backgroundColor: solid.gray }} />Inspection</span>
              <span className="flex-1" />
              <span>Linked to master schedule, baseline 2</span>
            </div>
          </div>
        </Card>
      </Main>
      <Rail>
        <RailTitle right="3 open">Constraints</RailTitle>
        <div className="flex flex-col gap-1.5">
          {cons.map(([type, what, who, st, t]) => (
            <div key={what} className="rounded-[10px] border border-line bg-raised px-2.5 py-2">
              <div className="flex items-center gap-2"><span className="text-[10.5px] uppercase tracking-[0.08em] text-dim">{type}</span><span className="flex-1" /><Tag t={t} dot>{st}</Tag></div>
              <div className="mt-1 truncate text-[12px] text-white">{what}</div>
              <div className="truncate text-[10.5px] text-dim">{who}</div>
            </div>
          ))}
        </div>
        <RailTitle right="4 of 22 missed">Why tasks slipped last week</RailTitle>
        <div className="flex flex-col gap-2.5 rounded-[12px] border border-line bg-raised p-3">
          {([['Material not on site', 2, 'red'], ['Weather', 1, 'blue'], ['Prior work not finished', 1, 'amber']] as [string, number, Tone][]).map(([l, v, t], i) => (
            <div key={l} className="flex items-center gap-2.5 text-[11.5px]">
              <span className="w-[128px] shrink-0 text-muted">{l}</span>
              <Meter p={v / 4} t={t} h={6} delay={i * 70} />
              <span className="w-3 text-right text-white tabular-nums">{v}</span>
            </div>
          ))}
        </div>
        <div className="mt-auto flex items-center gap-2.5 rounded-[11px] border border-accent/30 bg-accent/10 p-3 text-[11.5px] text-muted">
          <Ico n="flag" s={16} className="text-accent-soft" />
          <span>Panels and feeders cannot start Oct 22 until the switchgear submittal is approved.</span>
        </div>
      </Rail>
    </Shell>
  );
}

function DailyLog() {
  // company, trade, workers, hours each, work performed, activity
  const crews: [string, string, number, number, string, string][] = [
    ['Tamarack concrete crew', 'Concrete', 6, 8, 'Formed and set rebar for elevated slab, pour 1', 'A220'],
    ['Tamarack laborers', 'General', 7, 8, 'Site cleanup, hoist relocation, safety rails level 2', 'A220'],
    ['Kestrel Steel Erectors', 'Steel', 8, 5, 'Set 14 pieces of sequence 3. Stopped 12:30 PM for wind', 'A200'],
    ['Bramwell Masonry', 'Masonry', 5, 8, 'Stair core 1 topped out, grouted lifts 5 and 6', 'A210'],
    ['Oriole Plumbing', 'Plumbing', 4, 8, 'Sleeves and inserts ahead of deck pour', 'A330'],
    ['Dunmore Electric', 'Electrical', 5, 8, 'Temporary power to level 2, deck conduit layout', 'A330'],
    ['Halcyon Crane Service', 'Crane', 2, 5, 'Tower crane operation, shut down at 12:30 PM', 'A200'],
    ['Greeley Fireproofing', 'Fireproofing', 4, 8, 'Mobilized, masked level 1 columns', 'A205'],
  ];
  const workers = crews.reduce((a, c) => a + c[2], 0);
  const hours = crews.reduce((a, c) => a + c[2] * c[3], 0);
  const grid = 'grid grid-cols-[176px_92px_62px_56px_minmax(0,1fr)_60px] items-center';
  const dgrid = 'grid grid-cols-[62px_minmax(0,1fr)_112px_48px_92px] items-center';
  const delays: [string, string, string, string, number, string, Tone][] = [
    ['DL-014', 'Crane shut down, gusts over 30 mph', 'A200 · today, 12:30 PM', 'Weather', 0.5, 'Logged', 'blue'],
    ['DL-013', 'Steel delivery, sequence 3 late', 'A200 · Oct 5 to Oct 7', 'Supplier', 3, 'Under review', 'amber'],
    ['DL-012', 'High wind, no crane picks', 'A200 · Oct 1 to Oct 2', 'Weather', 2, 'Excusable', 'green'],
  ];
  return (
    <Shell app="Scheduler" org="Tamarack Construction Group" crumb={['Harlan Street Mixed-Use, Building B', 'Daily logs', 'Oct 9']} search="Search activities, crews, logs" action="New log entry" alerts={3}
      nav={schedNav('Daily logs')} side={schedSide}>
      <Main title="Daily log, Friday, Oct 9" sub="Harlan Street Mixed-Use, Building B · superintendent Ray Delgado · draft, not yet signed"
        tools={<><Btn icon="right">Oct 8</Btn><Btn icon="cal">Oct 9</Btn><Btn icon="file">Export PDF</Btn></>}>
        <div className="flex gap-3.5">
          <Kpi label="Workers on site" value={`${workers}`} delta="8 crews" t="blue" sub="Planned 41 in the look-ahead" p={1} icon="users" />
          <Kpi label="Hours worked" value={`${hours} h`} delta="-30 h" t="amber" sub="Steel and crane stopped at 12:30 PM" p={hours / (workers * 8)} icon="clock" />
          <Kpi label="Weather" value="58 °F" delta="Wind 32 mph" t="red" sub="Clear · gusts from 12:10 PM" p={0.64} icon="flag" />
          <Kpi label="Safety" value="0 incidents" delta="Day 142" sub="Toolbox talk: working near crane picks" p={1} icon="shield" />
        </div>
        <Card pad={false} title="Crews on site" right={<><span>{workers} workers · {hours} hours</span><Btn icon="plus">Add crew</Btn></>}>
          <div className={`${grid} ${head}`}>
            <span>Company</span><span>Trade</span><span className="text-right">Workers</span><span className="text-right">Hours</span><span className="pl-5">Work performed</span><span className="text-right">Activity</span>
          </div>
          {crews.map(([co, trade, n, h, work, act], i) => (
            <div key={co} className={`sc-pop ${grid} border-t border-line px-4 py-[7.5px] text-[12.5px]`} style={{ animationDelay: `${i * 40}ms` }}>
              <span className="truncate pr-2 font-medium text-white">{co}</span>
              <span className="text-muted">{trade}</span>
              <span className="text-right text-white tabular-nums">{n}</span>
              <span className="text-right tabular-nums" style={{ color: h < 8 ? fg.amber : '#fff' }}>{n * h}</span>
              <span className="truncate pl-5 text-muted">{work}</span>
              <span className="text-right font-mono text-[11px] text-dim">{act}</span>
            </div>
          ))}
        </Card>
        <div className="flex min-h-0 flex-1 gap-3.5">
          <Card className="flex-[1.5]" pad={false} title="Delay log" right={<Tag t="red">1 new today</Tag>}>
            <div className={`${dgrid} ${head}`}>
              <span>No.</span><span>Event</span><span>Cause</span><span className="text-right">Days</span><span className="pl-3">Status</span>
            </div>
            {delays.map(([id, what, when, cause, d, st, t]) => (
              <div key={id} className={`${dgrid} border-t border-line px-4 py-[6px] text-[12.5px]`}>
                <span className="font-mono text-[11px] text-muted">{id}</span>
                <span className="min-w-0 pr-2"><span className="block truncate font-medium leading-tight text-white">{what}</span><span className="block truncate text-[10.5px] leading-tight text-dim">{when}</span></span>
                <span className="text-muted">{cause}</span>
                <span className="text-right text-white tabular-nums">{d}</span>
                <span className="pl-3"><Tag t={t} dot>{st}</Tag></span>
              </div>
            ))}
          </Card>
          <Card className="flex-1" title="Deliveries and inspections" right="Today">
            <div className="flex flex-col gap-2 text-[12px]">
              {([
                ['truck', 'Rebar, 14 tons, for pour 1', '7:15 AM · ticket 88214', 'green'],
                ['truck', 'Metal deck bundles, level 2', '10:40 AM · 2 of 3 trucks', 'amber'],
                ['checkSq', 'Masonry grout inspection', 'Passed · third party', 'green'],
                ['cal', 'Rebar inspection, pour 1', 'Booked Wed, Oct 14', 'gray'],
              ] as [string, string, string, Tone][]).map(([ic, a, b, t]) => (
                <div key={a} className="flex items-center gap-2.5">
                  <span className="grid h-[26px] w-[26px] shrink-0 place-items-center rounded-[7px] bg-white/[0.07]" style={{ color: fg[t] }}><Ico n={ic} s={13} /></span>
                  <span className="min-w-0 flex-1"><span className="block truncate leading-tight text-white">{a}</span><span className="block truncate text-[10.5px] leading-tight text-dim">{b}</span></span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </Main>
      <Rail>
        <RailTitle right="Year to date">Delay days by cause</RailTitle>
        <div className="flex flex-col gap-2.5 rounded-[12px] border border-line bg-raised p-3">
          {([['Weather', 6.5, 'blue'], ['Supplier and material', 5, 'amber'], ['Design and RFI', 3, 'violet'], ['Owner change', 2, 'green'], ['Subcontractor labor', 1, 'red']] as [string, number, Tone][]).map(([l, v, t], i) => (
            <div key={l} className="flex items-center gap-2.5 text-[11.5px]">
              <span className="w-[118px] shrink-0 text-muted">{l}</span>
              <Meter p={v / 6.5} t={t} h={6} delay={i * 70} />
              <span className="w-7 text-right text-white tabular-nums">{v}</span>
            </div>
          ))}
          <div className="border-t border-line pt-2 text-[10.5px] text-dim">17.5 days logged · 8.5 on the critical path</div>
        </div>
        <RailTitle right="12 photos">Notes from the field</RailTitle>
        <Feed items={[
          ['red', 'Ray Delgado', '12:35 PM', 'Crane shut down for wind. Steel crew sent home, 3 hours lost.', 'DL-014 · linked to A200'],
          ['amber', 'Ray Delgado', '10:50 AM', 'Third deck truck did not arrive. Supplier says Monday 7 AM.', 'Delivery · 2 of 3 received'],
          ['green', 'Third party inspector', '9:20 AM', 'Grout inspection passed for stair core 1, lifts 5 and 6.', 'Report 31 attached'],
        ]} />
        <RailTitle right="1 of 2">Sign-off</RailTitle>
        <div className="rounded-[12px] border border-line bg-raised px-3 py-2">
          <Check done>Entries complete, 8 crews confirmed</Check>
          <Check done={false}>Superintendent signature</Check>
        </div>
      </Rail>
    </Shell>
  );
}

/* ====================================================== Equipment rental */

const rentNav = (on: string): { title: string; items: NavItem[] }[] => ([
  { title: 'Counter', items: [{ l: 'Availability', i: 'cal' }, { l: 'Reservations', i: 'inbox', b: '23' }, { l: 'Contracts', i: 'file', b: '58' }, { l: 'Check-out and check-in', i: 'swap', b: '11', bt: 'amber' }] },
  { title: 'Fleet', items: [{ l: 'Equipment', i: 'box', b: '92' }, { l: 'Utilization', i: 'chart' }, { l: 'Shop', i: 'cog', b: '9', bt: 'red' }, { l: 'Deliveries', i: 'truck' }] },
  { title: 'Office', items: [{ l: 'Customers', i: 'users' }, { l: 'Invoices', i: 'wallet', b: '14' }, { l: 'Rate book', i: 'dollar' }, { l: 'Settings', i: 'cog' }] },
] as { title: string; items: NavItem[] }[]).map((sec) => ({ ...sec, items: sec.items.map((it) => ({ ...it, on: it.l === on })) }));

const rentSide = <SidePlan label="Fleet on rent" value="64 of 92" p={64 / 92} note="19 available · 9 in the shop" />;

function Availability() {
  const days = ['Mon 12', 'Tue 13', 'Wed 14', 'Thu 15', 'Fri 16', 'Sat 17', 'Sun 18', 'Mon 19', 'Tue 20', 'Wed 21', 'Thu 22', 'Fri 23', 'Sat 24', 'Sun 25'];
  type Kind = 'rent' | 'hold' | 'shop' | 'late';
  // start day index, length in days, label, kind
  type Blk = [number, number, string, Kind];
  const units: { id: string; n: string; cls: string; b: Blk[] }[] = [
    { id: 'EX-104', n: 'Mini excavator, 3.5 ton', cls: 'Excavators', b: [[0, 5, 'Corwin Excavating', 'rent'], [5, 1, 'Service', 'shop'], [7, 5, 'Tolland Pools', 'hold']] },
    { id: 'EX-221', n: 'Excavator, 20 ton', cls: 'Excavators', b: [[0, 14, 'Brackett Civil · 4-week rate', 'rent']] },
    { id: 'SL-031', n: 'Skid steer, wheeled', cls: 'Loaders', b: [[1, 3, 'Mapleton Landscape', 'rent'], [5, 4, 'Dorsey Concrete', 'hold'], [10, 3, 'Yates Fence', 'hold']] },
    { id: 'SL-044', n: 'Compact track loader', cls: 'Loaders', b: [[0, 3, 'Hydraulic leak', 'shop'], [4, 7, 'Hensley Grading', 'hold']] },
    { id: 'BL-512', n: 'Boom lift, 60 ft', cls: 'Aerial', b: [[0, 4, 'Pike Signs · return overdue', 'late'], [4, 4, 'Alvarado Glass', 'hold']] },
    { id: 'BL-518', n: 'Boom lift, 45 ft', cls: 'Aerial', b: [[2, 6, 'Quillen Painting', 'rent'], [9, 4, 'Orr Electric', 'hold']] },
    { id: 'SC-207', n: 'Scissor lift, 26 ft', cls: 'Aerial', b: [[0, 14, 'Lakemont Mechanical · monthly', 'rent']] },
    { id: 'TH-088', n: 'Telehandler, 8,000 lb', cls: 'Material handling', b: [[3, 5, 'Brackett Civil', 'rent'], [8, 1, 'Inspect', 'shop'], [10, 4, 'Sumner Framing', 'hold']] },
    { id: 'CP-140', n: 'Roller, 47 in. drum', cls: 'Compaction', b: [[0, 2, 'Dorsey Concrete', 'rent'], [6, 3, 'Corwin Excavating', 'hold']] },
    { id: 'GN-063', n: 'Generator, 56 kW', cls: 'Power', b: [[1, 10, 'Fairground Events', 'rent']] },
  ];
  const tone: Record<Kind, Tone> = { rent: 'blue', hold: 'amber', shop: 'gray', late: 'red' };
  const x = (d: number) => `calc(${(d / 14) * 100}% + 2px)`;
  const w = (d: number) => `calc(${(d / 14) * 100}% - 4px)`;
  return (
    <Shell app="Rentals" org="Ironbend Equipment Rental" crumb={['Counter', 'Availability']} search="Search units, customers, contracts" action="New reservation" alerts={6}
      nav={rentNav('Availability')} side={rentSide}>
      <Main title="Fleet availability" sub="Riverside yard · Oct 12 to Oct 25 · 92 units, 10 shown · today is Thu, Oct 15"
        tools={<><Seg items={['2 weeks', 'Month']} /><Btn icon="filter">All classes</Btn><Btn icon="pin">Riverside yard</Btn></>}>
        <div className="flex gap-3.5">
          <Kpi label="On rent today" value="64" delta="70%" t="blue" sub="Of 92 units in the fleet" p={64 / 92} icon="truck" />
          <Kpi label="Available now" value="19" delta="6 classes" sub="Ready line, inspected and fueled" p={19 / 92} icon="check" />
          <Kpi label="In the shop" value="9" delta="2 waiting parts" t="amber" sub="5 back on the ready line by Friday" p={9 / 92} icon="cog" />
          <Kpi label="Due back today" value="7" delta="2 overdue" t="red" sub="4 checked in so far" p={4 / 7} icon="clock" />
        </div>
        <Card className="flex-1" pad={false}>
          <div className="flex h-full flex-col">
            <div className="flex h-[36px] shrink-0 border-b border-line text-[11px] text-dim">
              <span className="flex w-[212px] shrink-0 items-center px-3.5 uppercase tracking-[0.08em]">Unit</span>
              <span className="flex flex-1">
                {days.map((d, i) => <span key={d} className={`flex flex-1 items-center justify-center border-l border-line ${i === 3 ? 'font-medium text-white' : i % 7 > 4 ? 'text-dim/60' : ''}`}>{d}</span>)}
              </span>
            </div>
            <div className="relative flex min-h-0 flex-1 flex-col">
              <div className="pointer-events-none absolute inset-y-0 left-[212px] right-0 flex">
                {days.map((d, i) => <span key={d} className={`flex-1 border-l border-line ${i === 3 ? 'bg-accent/[0.06]' : i % 7 > 4 ? 'bg-white/[0.015]' : ''}`} />)}
              </div>
              {units.map((u, r) => (
                <div key={u.id} className="relative flex flex-1 items-center border-b border-line last:border-b-0">
                  <span className="flex w-[212px] shrink-0 items-center gap-2.5 px-3.5">
                    <span className="grid h-[26px] w-[26px] shrink-0 place-items-center rounded-[7px] bg-white/[0.07] text-dim"><Ico n="truck" s={13} /></span>
                    <span className="min-w-0 flex-1"><span className="block truncate text-[12.5px] font-medium text-white">{u.n}</span><span className="block truncate text-[10.5px] text-dim"><span className="font-mono">{u.id}</span> · {u.cls}</span></span>
                  </span>
                  <span className="relative h-full flex-1">
                    {u.b.map(([s, d, label, k], j) => {
                      const t = tone[k];
                      return (
                        <span key={j} className="sc-pop absolute inset-y-[10px] flex items-center overflow-hidden rounded-[8px] border" style={{ left: x(s), width: w(d), backgroundColor: k === 'shop' ? undefined : `${solid[t]}${k === 'hold' ? '1c' : '3a'}`, backgroundImage: k === 'shop' ? hatch : undefined, borderColor: k === 'shop' ? 'rgba(255,255,255,0.14)' : `${solid[t]}${k === 'hold' ? '99' : 'aa'}`, borderStyle: k === 'hold' ? 'dashed' : 'solid', animationDelay: `${r * 35 + j * 60}ms` }}>
                          {k !== 'shop' && <span className="h-full w-[3px] shrink-0" style={{ backgroundColor: solid[t] }} />}
                          <span className={`min-w-0 flex-1 truncate text-[11px] leading-tight ${k === 'shop' ? 'px-1 text-center text-dim' : 'px-1.5 font-medium text-white'}`}>{label}</span>
                        </span>
                      );
                    })}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex h-[34px] shrink-0 items-center gap-4 border-t border-line px-3.5 text-[11px] text-dim">
              <span className="flex items-center gap-1.5"><span className="h-2.5 w-4 rounded-[3px]" style={{ backgroundColor: solid.blue }} />On contract</span>
              <span className="flex items-center gap-1.5"><span className="h-2.5 w-4 rounded-[3px] border border-dashed" style={{ borderColor: solid.amber }} />Reserved</span>
              <span className="flex items-center gap-1.5"><span className="h-2.5 w-4 rounded-[3px] border border-white/20" style={{ backgroundImage: hatch }} />Shop or inspection</span>
              <span className="flex items-center gap-1.5"><span className="h-2.5 w-4 rounded-[3px]" style={{ backgroundColor: solid.red }} />Overdue return</span>
              <span className="flex-1" />
              <span>Empty cells can be booked</span>
            </div>
          </div>
        </Card>
      </Main>
      <Rail>
        <div className="flex items-center gap-3 rounded-[12px] border border-accent/30 bg-accent/10 p-3">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[9px] bg-accent text-white"><Ico n="flag" s={16} /></span>
          <span className="min-w-0 flex-1">
            <span className="block text-[12.5px] font-medium text-white">BL-512 is 2 days overdue</span>
            <span className="block text-[11px] text-accent-soft">Reserved for Alvarado Glass tomorrow</span>
          </span>
        </div>
        <RailTitle right="5 units">Going out today</RailTitle>
        <div className="flex flex-col gap-1.5">
          {([
            ['Telehandler, 8,000 lb', 'TH-088 · Brackett Civil · delivery 1:00 PM', 'Ready', 'green'],
            ['Light tower, 4 lamp', 'LT-019 · Fairground Events · pickup', 'Ready', 'green'],
            ['Trench roller', 'CP-152 · Corwin Excavating · pickup', 'Fueling', 'amber'],
          ] as [string, string, string, Tone][]).map(([n, d, s, t]) => (
            <div key={n} className="flex items-center gap-2.5 rounded-[10px] border border-line bg-raised px-2.5 py-2">
              <span className="h-8 w-[3px] shrink-0 rounded" style={{ backgroundColor: solid[t] }} />
              <span className="min-w-0 flex-1"><span className="block truncate text-[12px] text-white">{n}</span><span className="block truncate text-[10.5px] text-dim">{d}</span></span>
              <Tag t={t}>{s}</Tag>
            </div>
          ))}
        </div>
        <RailTitle right="7 units">Due back today</RailTitle>
        <div className="flex flex-col">
          {([
            ['Mini excavator, 3.5 ton', 'EX-109 · checked in 9:40 AM', 'In', 'green'],
            ['Scissor lift, 19 ft', 'SC-198 · checked in 11:05 AM', 'In', 'green'],
            ['Skid steer, wheeled', 'SL-027 · Hensley Grading · by 5 PM', 'Out', 'gray'],
            ['Plate compactor', 'CP-118 · due Oct 14', 'Overdue', 'red'],
            ['Boom lift, 60 ft', 'BL-512 · due Oct 13', 'Overdue', 'red'],
          ] as [string, string, string, Tone][]).map(([n, d, s, t]) => (
            <div key={d} className="flex items-center gap-2.5 border-t border-line py-[7px] first:border-t-0">
              <span className="min-w-0 flex-1"><span className="block truncate text-[12px] text-white">{n}</span><span className="block truncate text-[10.5px] text-dim">{d}</span></span>
              <Tag t={t} dot>{s}</Tag>
            </div>
          ))}
        </div>
        <RailTitle right="Live">Counter activity</RailTitle>
        <Feed items={[
          ['blue', 'Reservation', '20m', 'Sumner Framing reserved a telehandler for Oct 22 to 25.', 'RS-3391 · deposit paid'],
          ['amber', 'Extension', '1h', 'Quillen Painting extended BL-518 by 2 days, to Oct 19.', 'RC-20431 · week rate applies'],
        ]} />
      </Rail>
    </Shell>
  );
}

function Contract() {
  // unit, description, rate text, out date, billing basis, amount
  const lines: [string, string, string, string, string, number][] = [
    ['EX-221', 'Excavator, 20 ton', 'Day $640 · week $1,920 · 4 weeks $5,400', 'Sep 21', '4 weeks', 5400],
    ['HB-014', 'Hydraulic breaker attachment', 'Day $180 · week $540 · 4 weeks $1,450', 'Sep 21', '4 weeks', 1450],
    ['TH-088', 'Telehandler, 8,000 lb', 'Day $410 · week $1,230 · 4 weeks $3,280', 'Oct 15', '1 week', 1230],
  ];
  const rental = lines.reduce((a, l) => a + l[5], 0);
  const waiver = rental * 0.12;
  const delivery = 370;
  const sub = rental + waiver + delivery;
  const tax = Math.round(sub * 0.06 * 100) / 100;
  const grid = 'grid grid-cols-[60px_minmax(0,1fr)_56px_78px_84px] items-center';
  const cgrid = 'grid grid-cols-[58px_minmax(0,1fr)_92px_84px_92px] items-center';
  return (
    <Shell app="Rentals" org="Ironbend Equipment Rental" crumb={['Counter', 'Contracts', 'RC-20418']} search="Search units, customers, contracts" action="Add unit" alerts={6}
      nav={rentNav('Contracts')} side={rentSide}>
      <Main title="Contract RC-20418" sub="Brackett Civil, LLC · job site: Fenwick Road culvert replacement · opened Sep 21 · open-ended"
        tools={<><Tag t="blue" dot>On rent</Tag><Btn icon="file">Print contract</Btn><Btn icon="swap">Check in</Btn></>}>
        <div className="flex gap-3.5">
          <Kpi label="Current cycle" value={usd(sub + tax, 2)} delta="Cycle 1" t="blue" sub="Sep 21 to Oct 18, with waiver and tax" p={24 / 28} icon="dollar" />
          <Kpi label="Days on rent" value="24" delta="3 units" sub="2 units since Sep 21 · 1 out today" p={24 / 28} icon="cal" />
          <Kpi label="Deposit and credit" value="On account" delta="Net 30" t="amber" sub="Credit limit 60% used" p={0.6} icon="wallet" />
          <Kpi label="Next invoice" value="Oct 19" delta="In 4 days" t="red" sub="Cycle 2 opens if units are still out" p={0.86} icon="clock" />
        </div>
        <div className="flex h-[322px] gap-3.5">
          <Card className="flex-[1.7]" pad={false} title="Rental lines" right={<span>Best rate applied automatically</span>}>
            <div className="flex h-full flex-col">
              <div className={`${grid} ${head}`}>
                <span>Unit</span><span>Equipment and rates</span><span>Out</span><span>Billed as</span><span className="text-right">Amount</span>
              </div>
              {lines.map(([id, n, rates, out, basis, amt]) => (
                <div key={id} className={`${grid} border-t border-line px-4 py-[7.5px] text-[12.5px]`}>
                  <span className="font-mono text-[11.5px] text-muted">{id}</span>
                  <span className="min-w-0 pr-2"><span className="block truncate font-medium leading-tight text-white">{n}</span><span className="block truncate text-[10.5px] leading-tight text-dim">{rates}</span></span>
                  <span className="text-muted">{out}</span>
                  <span><Tag t={basis === '1 week' ? 'amber' : 'blue'}>{basis}</Tag></span>
                  <span className="text-right text-white tabular-nums">{usd(amt, 2)}</span>
                </div>
              ))}
              {([['Damage waiver, 12% of rental', usd(waiver, 2)], ['Delivery and pickup, 2 trips', usd(delivery, 2)]] as [string, string][]).map(([l, v]) => (
                <div key={l} className={`${grid} border-t border-line px-4 py-[8px] text-[12.5px]`}>
                  <span /><span className="text-muted">{l}</span><span /><span /><span className="text-right text-white tabular-nums">{v}</span>
                </div>
              ))}
              <div className="mt-auto flex items-center gap-2 border-t border-line bg-white/[0.03] px-4 py-[9px] text-[11.5px] text-muted">
                <Ico n="help" s={14} className="text-dim" />
                <span className="truncate">TH-088: 5 planned days at the day rate is $2,050, so the week rate of $1,230 applies.</span>
              </div>
            </div>
          </Card>
          <Card className="flex-1" title="Check-out inspection" right={<Tag t="green" dot>TH-088</Tag>}>
            <div className="flex h-full flex-col">
              <div className="grid grid-cols-2 gap-2 border-b border-line pb-2.5 text-[10.5px] text-dim">
                <span><b className="block text-[12.5px] font-medium text-white">1,284.6 h</b>Hour meter out</span>
                <span><b className="block text-[12.5px] font-medium text-white">Full</b>Fuel out</span>
              </div>
              <div className="mt-1.5">
                <Check done>Tires, wheels and lug nuts</Check>
                <Check done>Forks, carriage and boom</Check>
                <Check done>Hydraulic hoses, no leaks</Check>
                <Check done>Lights, horn and backup alarm</Check>
                <Check done>8 photos, all four sides</Check>
                <Check done>Operator walkthrough given</Check>
                <Check done={false}>Customer signature at delivery</Check>
              </div>
            </div>
          </Card>
        </div>
        <div className="flex min-h-0 flex-1 gap-3.5">
          <Card className="flex-[1.7]" pad={false} title="Billing cycles" right={<span>28-day cycles, billed in arrears</span>}>
            <div className={`${cgrid} ${head}`}>
              <span>Cycle</span><span>Period and basis</span><span className="text-right">Amount</span><span className="pl-3">Invoice</span><span className="pl-3">Status</span>
            </div>
            {([
              ['1', 'Sep 21 to Oct 18', '2 units at 4-week rate, 1 unit at week rate', usd(sub + tax, 2), 'Oct 19', 'Accruing', 'blue'],
              ['2', 'Oct 19 to Nov 15', 'Opens only for units still on rent', 'Not started', 'Nov 16', 'Planned', 'gray'],
            ] as [string, string, string, string, string, string, Tone][]).map(([c, per, basis, amt, inv, st, t]) => (
              <div key={c} className={`${cgrid} border-t border-line px-4 py-[7.5px] text-[12.5px]`}>
                <span className="text-white tabular-nums">{c}</span>
                <span className="min-w-0 pr-2"><span className="block truncate font-medium leading-tight text-white">{per}</span><span className="block truncate text-[10.5px] leading-tight text-dim">{basis}</span></span>
                <span className="text-right text-white tabular-nums">{amt}</span>
                <span className="pl-3 text-muted">{inv}</span>
                <span className="pl-3"><Tag t={t} dot>{st}</Tag></span>
              </div>
            ))}
          </Card>
          <Card className="flex-1" title="Return terms" right="Contract">
            <div className="flex flex-col text-[12px]">
              {([['Included hours', '8 a day · 40 a week · 160 per 4 weeks'], ['Hours over', 'Billed at the hourly overage rate'], ['Fuel', 'Returned full or refuel charge'], ['Cleaning', 'Charged if returned with mud or concrete']] as [string, string][]).map(([l, v]) => (
                <div key={l} className="flex items-baseline gap-3 border-t border-line py-[6px] first:border-t-0 first:pt-0">
                  <span className="w-[92px] shrink-0 text-dim">{l}</span>
                  <span className="min-w-0 flex-1 truncate text-white">{v}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </Main>
      <Rail>
        <RailTitle right="Cycle 1">Charges</RailTitle>
        <div className="rounded-[12px] border border-line bg-raised px-3 py-2">
          <Line l="Rental" v={usd(rental, 2)} />
          <Line l="Damage waiver" v={usd(waiver, 2)} />
          <Line l="Delivery and pickup" v={usd(delivery, 2)} />
          <Line l="Sales tax, 6%" v={usd(tax, 2)} />
          <Line l="Cycle total" v={usd(sub + tax, 2)} strong />
        </div>
        <RailTitle right="Verified">Customer</RailTitle>
        <div className="flex items-center gap-2.5 rounded-[11px] border border-line bg-raised p-3">
          <Av i="BC" t="blue" s={30} />
          <span className="min-w-0 flex-1"><span className="block truncate text-[12.5px] font-medium text-white">Brackett Civil, LLC</span><span className="block truncate text-[11px] text-dim">Insurance certificate valid to Mar 31</span></span>
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line text-muted"><Ico n="phone" s={14} /></span>
        </div>
        <RailTitle right="5 events">Contract history</RailTitle>
        <Feed items={[
          ['blue', 'Unit added', 'Today', 'Telehandler TH-088 added, delivery at 1:00 PM.', 'Check-out by Nolan Pryce'],
          ['amber', 'Service call', 'Oct 6', 'Breaker hose replaced on site. No charge, normal wear.', 'WO-5512 · 1.5 hours'],
          ['green', 'Meter reading', 'Oct 5', 'EX-221 at 2,341.0 hours, 78 hours used in 2 weeks.', 'Within included hours'],
          ['green', 'Checked out', 'Sep 21', 'EX-221 and HB-014 delivered. Customer signed on the tablet.', '14 photos · fuel full'],
        ]} />
      </Rail>
    </Shell>
  );
}

function Utilization() {
  // class, units, on rent, available, in shop, time utilization month to date, revenue month to date
  const cls: [string, number, number, number, number, number, number][] = [
    ['Excavators', 14, 11, 2, 1, 0.81, 86400],
    ['Skid steers and loaders', 16, 12, 3, 1, 0.74, 58200],
    ['Boom lifts', 12, 9, 1, 2, 0.77, 61900],
    ['Scissor lifts', 18, 13, 4, 1, 0.69, 39800],
    ['Telehandlers', 8, 6, 1, 1, 0.78, 44300],
    ['Compaction', 9, 4, 4, 1, 0.42, 12600],
    ['Generators and light towers', 10, 6, 3, 1, 0.58, 21700],
    ['Trailers and attachments', 5, 3, 1, 1, 0.55, 6100],
  ];
  const tot = cls.reduce((a, c) => ({ u: a.u + c[1], r: a.r + c[2], av: a.av + c[3], s: a.s + c[4], rev: a.rev + c[6] }), { u: 0, r: 0, av: 0, s: 0, rev: 0 });
  const grid = 'grid grid-cols-[minmax(0,1fr)_54px_64px_70px_62px_168px_96px_92px] items-center';
  const qgrid = 'grid grid-cols-[64px_minmax(0,1fr)_96px_minmax(0,1.1fr)_84px_96px] items-center';
  const queue: [string, string, string, string, string, string, Tone][] = [
    ['EX-109', 'Mini excavator, 3.5 ton', 'Today, 9:40 AM', 'Wash done, inspection in progress', 'Today 3 PM', 'Inspect', 'blue'],
    ['BL-507', 'Boom lift, 60 ft', 'Oct 13', 'Platform control box, part on order', 'Oct 19', 'Parts', 'red'],
    ['SL-044', 'Compact track loader', 'Oct 11', 'Hydraulic leak repaired, test run', 'Today 5 PM', 'Repair', 'amber'],
  ];
  return (
    <Shell app="Rentals" org="Ironbend Equipment Rental" crumb={['Fleet', 'Utilization']} search="Search units, customers, contracts" action="New work order" alerts={6}
      nav={rentNav('Utilization')} side={rentSide}>
      <Main title="Utilization and turnaround" sub="October, month to date · Riverside yard · 92 units in 8 classes"
        tools={<><Seg items={['Month', 'Quarter', 'Year']} /><Btn icon="pin">Riverside yard</Btn><Btn icon="file">Export</Btn></>}>
        <div className="flex gap-3.5">
          <Kpi label="Time utilization" value="71%" delta="+4 pt" sub="Unit-days on rent over unit-days available" p={0.71} icon="clock" />
          <Kpi label="Rental revenue" value={usd(tot.rev)} delta="15 days" t="blue" sub={`${usd(Math.round(tot.rev / tot.u))} per unit so far`} p={0.62} icon="dollar" />
          <Kpi label="Turnaround" value="1.6 days" delta="-0.4 d" t="amber" sub="Check-in to ready line, average" p={0.4} icon="swap" />
          <Kpi label="Idle over 30 days" value="6 units" delta="4 compaction" t="red" sub="Candidates to sell or move yards" p={6 / 92} icon="flag" />
        </div>
        <Card pad={false} title="By equipment class" right={<><span>Status today, utilization month to date</span></>}>
          <div className={`${grid} ${head}`}>
            <span>Class</span><span className="text-right">Units</span><span className="text-right">On rent</span><span className="text-right">Available</span><span className="text-right">Shop</span><span className="pl-6">Time utilization</span><span className="text-right">Revenue</span><span className="text-right">Per unit</span>
          </div>
          {cls.map(([n, u, r, av, s, tu, rev], i) => {
            const t: Tone = tu >= 0.7 ? 'green' : tu >= 0.55 ? 'amber' : 'red';
            return (
              <div key={n} className={`sc-pop ${grid} border-t border-line px-4 py-[7.5px] text-[12.5px]`} style={{ animationDelay: `${i * 40}ms` }}>
                <span className="truncate pr-2 font-medium text-white">{n}</span>
                <span className="text-right text-muted tabular-nums">{u}</span>
                <span className="text-right text-white tabular-nums">{r}</span>
                <span className="text-right text-muted tabular-nums">{av}</span>
                <span className="text-right tabular-nums" style={{ color: s > 1 ? fg.amber : fg.gray }}>{s}</span>
                <span className="flex items-center gap-2 pl-6"><Meter p={tu} t={t} delay={i * 40} /><span className="w-8 text-right text-[11px] text-dim tabular-nums">{pct(tu)}</span></span>
                <span className="text-right text-white tabular-nums">{usd(rev)}</span>
                <span className="text-right text-muted tabular-nums">{usd(Math.round(rev / u))}</span>
              </div>
            );
          })}
          <div className={`${grid} border-t border-line bg-white/[0.03] px-4 py-[8px] text-[12.5px] font-medium text-white`}>
            <span>Fleet</span>
            <span className="text-right tabular-nums">{tot.u}</span><span className="text-right tabular-nums">{tot.r}</span><span className="text-right tabular-nums">{tot.av}</span><span className="text-right tabular-nums">{tot.s}</span>
            <span className="flex items-center gap-2 pl-6"><Meter p={0.71} t="green" /><span className="w-8 text-right text-[11px] text-dim tabular-nums">71%</span></span>
            <span className="text-right tabular-nums">{usd(tot.rev)}</span><span className="text-right tabular-nums">{usd(Math.round(tot.rev / tot.u))}</span>
          </div>
        </Card>
        <Card className="flex-1" pad={false} title="Between rentals" right={<><Tag t="amber">9 units in the shop</Tag><span className="text-accent-soft">View all</span></>}>
          <div className={`${qgrid} ${head}`}>
            <span>Unit</span><span>Equipment</span><span>Returned</span><span>Current step</span><span>Ready by</span><span className="pl-3">Stage</span>
          </div>
          {queue.map(([id, n, ret, step, ready, st, t]) => (
            <div key={id} className={`${qgrid} border-t border-line px-4 py-[8px] text-[12.5px]`}>
              <span className="font-mono text-[11.5px] text-muted">{id}</span>
              <span className="truncate pr-2 font-medium text-white">{n}</span>
              <span className="text-muted">{ret}</span>
              <span className="truncate pr-2 text-muted">{step}</span>
              <span className="text-white">{ready}</span>
              <span className="pl-3"><Tag t={t} dot>{st}</Tag></span>
            </div>
          ))}
        </Card>
      </Main>
      <Rail>
        <RailTitle right="By hour meter">Service due</RailTitle>
        <div className="flex flex-col gap-3 rounded-[12px] border border-line bg-raised p-3">
          {([['EX-221 · 500-hour service', '2,463 of 2,500 h', 0.93, 'red'], ['TH-088 · 250-hour service', '1,285 of 1,500 h', 0.14, 'green'], ['SL-031 · 250-hour service', '1,712 of 1,750 h', 0.85, 'amber'], ['GN-063 · oil and filters', '4,180 of 4,250 h', 0.72, 'amber']] as [string, string, number, Tone][]).map(([n, v, p, t], i) => (
            <div key={n}>
              <div className="flex justify-between gap-2 text-[11.5px]"><span className="truncate text-white">{n}</span><span className="shrink-0 text-dim tabular-nums">{v}</span></div>
              <div className="mt-1.5"><Meter p={p} t={t} h={5} delay={i * 80} /></div>
            </div>
          ))}
        </div>
        <RailTitle right="6 units">Idle over 30 days</RailTitle>
        <div className="flex flex-col">
          {([['Plate compactor, reversible', 'CP-121 · last rented Aug 28', '48 d'], ['Trench roller', 'CP-149 · last rented Sep 2', '43 d'], ['Light tower, 4 lamp', 'LT-011 · last rented Sep 9', '36 d'], ['Dump trailer, 14 ft', 'TR-006 · last rented Sep 12', '33 d']] as [string, string, string][]).map(([n, d, v]) => (
            <div key={d} className="flex items-center gap-2.5 border-t border-line py-[7px] first:border-t-0">
              <span className="min-w-0 flex-1"><span className="block truncate text-[12px] text-white">{n}</span><span className="block truncate text-[10.5px] text-dim">{d}</span></span>
              <span className="text-[12px] text-white tabular-nums">{v}</span>
            </div>
          ))}
        </div>
        <RailTitle right="Live">Shop activity</RailTitle>
        <Feed items={[
          ['green', 'Ready line', '35m', 'Scissor lift SC-198 passed inspection and is available.', 'Turnaround 0.2 days'],
          ['red', 'Damage found', '2h', 'EX-109 returned with a cracked bucket tooth. Charge added.', 'RC-20402 · 3 photos'],
          ['amber', 'Service booked', '4h', 'EX-221 500-hour service to be done on site Oct 20.', 'WO-5547 · Brackett Civil'],
        ]} />
      </Rail>
    </Shell>
  );
}

export const industryScreensB: Record<string, { Screen: ComponentType; caption: string }> = {
  'construction-accounting-software': { Screen: JobCost, caption: 'Job cost for one project by cost code, with budget, committed cost, actual cost, projected cost and variance.' },
  'construction-accounting-software-wip': { Screen: Wip, caption: 'Work in progress report for nine open jobs, with earned revenue, billings and the over or under billing on each job.' },
  'construction-accounting-software-pay-application': { Screen: PayApp, caption: 'Progress billing for one period on a schedule of values, with stored materials, retainage and the current payment due.' },
  'construction-scheduling-software': { Screen: Gantt, caption: 'Master schedule as a Gantt chart with dependencies, float, the critical path and the forecast for the dry-in milestone.' },
  'construction-scheduling-software-look-ahead': { Screen: LookAhead, caption: 'Three-week look-ahead by crew and subcontractor, with the constraints that block upcoming tasks.' },
  'construction-scheduling-software-daily-log': { Screen: DailyLog, caption: 'Daily log for one day on site, with crews, hours, weather, deliveries and the delay log.' },
  'equipment-rental-software': { Screen: Availability, caption: 'Fleet availability calendar for two weeks, with contracts, reservations, shop time and overdue returns by unit.' },
  'equipment-rental-software-contract': { Screen: Contract, caption: 'Rental contract with day, week and four-week rates, the check-out inspection and billing cycles.' },
  'equipment-rental-software-utilization': { Screen: Utilization, caption: 'Utilization by equipment class, with the units between rentals and the service due by hour meter.' },
};
