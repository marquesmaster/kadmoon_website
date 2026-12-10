/**
 * Operations screens: field service dispatch, maintenance work orders,
 * estimating and quoting, and order management. Same 1440 x 900 design size
 * and helpers as screens.tsx. All names, companies and figures are fictional
 * sample data.
 */
import { Shell, Main, Rail, RailTitle, Feed, SidePlan, Card, Kpi, Tag, Meter, Av, Btn, Seg, Ico, tint, fg, solid, type Tone } from './screens';

const usd = (n: number, d = 2) => `$${n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d })}`;

function Check({ done, children }: { done: boolean; children: string }) {
  return (
    <div className="flex h-[24px] items-center gap-2.5">
      <span className={`grid h-[15px] w-[15px] shrink-0 place-items-center rounded-[5px] border ${done ? 'border-transparent bg-accent text-white' : 'border-white/25'}`}>{done && <Ico n="check" s={10} />}</span>
      <span className={`min-w-0 flex-1 truncate text-[12px] ${done ? 'text-dim line-through' : 'text-white'}`}>{children}</span>
    </div>
  );
}

/* -------------------------------------------------------- Field service */

type Job = [number, number, string, string, Tone, 'done' | 'live' | 'next'];

export function FieldService() {
  const now = 11 + 40 / 60;
  const x = (h: number) => `${((h - 7) / 11) * 100}%`;
  const w = (d: number) => `calc(${(d / 11) * 100}% - 3px)`;
  const hours = ['7 AM', '8 AM', '9 AM', '10 AM', '11 AM', '12 PM', '1 PM', '2 PM', '3 PM', '4 PM', '5 PM'];
  const techs: { n: string; i: string; t: Tone; role: string; st: Tone; jobs: Job[]; brk?: number; ghost?: boolean }[] = [
    { n: 'Dylan Brooks', i: 'DB', t: 'red', role: 'HVAC · Van 03', st: 'green', jobs: [[7.5, 1.5, 'T. Boyd', 'AC tune-up', 'blue', 'done'], [9.5, 1.5, 'Kim Dental', 'Thermostat', 'red', 'done'], [11.25, 2, 'Larkspur Hotel', 'Rooftop repair', 'red', 'live'], [14, 1.5, 'L. Chen', 'Filter change', 'blue', 'next']] },
    { n: 'Renee Castillo', i: 'RC', t: 'blue', role: 'Plumbing · Van 07', st: 'green', jobs: [[8, 2, 'Oakfield Foods', 'Grease trap PM', 'blue', 'done'], [10.5, 2, 'Harper & Lane', 'Water heater swap', 'green', 'live'], [13.5, 2, 'Cedar Ridge HOA', 'Backflow test', 'amber', 'next']] },
    { n: 'Tyler Nguyen', i: 'TN', t: 'amber', role: 'Electrical · Van 11', st: 'green', jobs: [[7.5, 1.5, 'S. Patel', 'Outlet repair', 'red', 'done'], [9.25, 1.5, 'Elm Cafe', 'GFCI install', 'green', 'done'], [11, 1.5, 'R. Okoye', 'Panel check', 'amber', 'live'], [13.5, 2.5, 'Ridgeview Fitness', 'Lighting retrofit', 'green', 'next']] },
    { n: 'Hannah Price', i: 'HP', t: 'green', role: 'HVAC · Van 05', st: 'green', jobs: [[8, 2.5, 'Pinecrest Clinic', 'Air handler PM', 'blue', 'done'], [11, 2, 'Summit Roofing', 'Furnace install', 'green', 'live'], [14, 2, 'Brightline', 'No heat, urgent', 'violet', 'next']] },
    { n: 'Carlos Mendez', i: 'CM', t: 'violet', role: 'Plumbing · Van 09', st: 'amber', ghost: true, jobs: [[7.5, 2, 'Alder Bakery', 'Drain clearing', 'red', 'done'], [10, 1.5, 'D. Marsh', 'Leak repair', 'red', 'done'], [12, 2, 'Bluewater Dock', 'Pump replacement', 'green', 'next']] },
    { n: 'Owen Fletcher', i: 'OF', t: 'blue', role: 'Appliance · Van 02', st: 'green', jobs: [[8.5, 1.5, 'N. Flores', 'Dryer repair', 'red', 'done'], [10.5, 2, 'Northgate Depot', 'Ice machine PM', 'blue', 'live'], [13.5, 1.5, 'M. Grant', 'Oven igniter', 'red', 'next'], [15.5, 1.5, 'P. Russo', 'Dishwasher', 'green', 'next']] },
    { n: 'Jasmine Reed', i: 'JR', t: 'red', role: 'HVAC · Van 14', st: 'green', jobs: [[8, 1.5, 'K. Howell', 'AC tune-up', 'blue', 'done'], [10, 2.5, 'Cedar Ridge Homes', 'Heat pump install', 'green', 'live'], [13.5, 2, 'Lakeview School', 'Duct inspection', 'amber', 'next']] },
    { n: 'Brett Sullivan', i: 'BS', t: 'amber', role: 'Electrical · Van 08', st: 'gray', brk: 11, jobs: [[9, 2, 'Hillside Church', 'Panel upgrade', 'green', 'done'], [12.25, 2, 'Oak Lane Office', 'Safety inspection', 'amber', 'next'], [14.75, 1.5, 'J. Navarro', 'EV charger', 'green', 'next']] },
  ];
  const queue: [string, string, string, string, string, Tone][] = [
    ['JOB-7731', 'Maple Court Apts', 'No cooling, unit 4B', 'Today 2 to 4 PM', 'Urgent', 'red'],
    ['JOB-7734', 'Alder Street Bakery', 'Walk-in cooler leak', 'Today 3 to 5 PM', 'High', 'amber'],
    ['JOB-7738', 'R. Okafor', 'Garage outlet install', 'Tomorrow 8 to 10', 'Normal', 'gray'],
    ['JOB-7740', 'Cedar Ridge HOA', 'Sump pump check', 'Tomorrow 10 to 12', 'Normal', 'gray'],
  ];
  return (
    <Shell app="Field Service" org="Brightway Home Services" crumb={['Dispatch', 'Board']} search="Search jobs, customers, technicians" action="New job" alerts={4}
      nav={[
        { title: 'Dispatch', items: [{ l: 'Dispatch board', i: 'columns', on: true, b: '31' }, { l: 'Live map', i: 'pin' }, { l: 'Schedule', i: 'cal' }, { l: 'Unassigned', i: 'inbox', b: '4', bt: 'red' }] },
        { title: 'Work', items: [{ l: 'Jobs', i: 'checkSq', b: '212' }, { l: 'Estimates', i: 'file', b: '7' }, { l: 'Invoices', i: 'wallet', b: '12', bt: 'amber' }, { l: 'Service plans', i: 'shield' }] },
        { title: 'Customers', items: [{ l: 'Customers', i: 'users' }, { l: 'Properties', i: 'building' }, { l: 'Equipment', i: 'cog' }] },
        { title: 'Team', items: [{ l: 'Technicians', i: 'phone' }, { l: 'Vans and stock', i: 'truck' }, { l: 'Reports', i: 'chart' }] },
      ]}
      side={<SidePlan label="Capacity today" value="86% booked" p={0.86} note="8 technicians · 9.5 open hours left" />}>
      <Main title="Dispatch board" sub="Today, Aug 14 · 8 technicians · 31 jobs · updated 20 seconds ago"
        tools={<><Seg items={['Day', 'Week', 'Map']} /><Btn icon="filter">All trades</Btn><Btn icon="cal">Aug 14</Btn></>}>
        <div className="flex gap-3.5">
          <Kpi label="Jobs today" value="31" delta="11 done" sub="6 on site · 10 still to start" p={0.35} icon="checkSq" />
          <Kpi label="On site now" value="6" delta="of 8 techs" t="blue" sub="1 traveling · 1 on break" p={0.75} icon="pin" />
          <Kpi label="First-time fix rate" value="87%" delta="+3 pt" t="amber" sub="Last 30 days · 642 jobs" p={0.87} icon="line" />
          <Kpi label="Unassigned" value="4" delta="1 urgent" t="red" sub="Oldest waiting 52 minutes" p={0.13} icon="inbox" />
        </div>
        <Card className="flex-1" pad={false}>
          <div className="flex h-full flex-col">
            <div className="flex h-[36px] shrink-0 border-b border-line text-[11px] text-dim">
              <span className="flex w-[190px] shrink-0 items-center px-3.5 uppercase tracking-[0.08em]">Technician</span>
              <span className="flex flex-1">
                {hours.map((h, i) => <span key={h} className={`flex flex-1 items-center border-l border-line px-2 ${i === 4 ? 'text-white' : ''}`}>{h}</span>)}
              </span>
            </div>
            <div className="relative flex min-h-0 flex-1 flex-col">
              <div className="pointer-events-none absolute inset-y-0 left-[190px] right-0 flex">
                {hours.map((h, i) => <span key={h} className={`flex-1 border-l border-line ${i === 4 ? 'bg-accent/[0.04]' : ''}`} />)}
              </div>
              <div className="pointer-events-none absolute inset-y-0 z-10 w-px bg-accent" style={{ left: `calc(190px + (100% - 190px) * ${(now - 7) / 11})` }}>
                <span className="absolute -left-[30px] -top-[9px] whitespace-nowrap rounded-full bg-accent px-2 text-[10px] font-medium leading-[18px] text-white">11:40 AM</span>
              </div>
              {techs.map((tech, r) => (
                <div key={tech.n} className="relative flex flex-1 items-center border-b border-line last:border-b-0">
                  <span className="flex w-[190px] shrink-0 items-center gap-2.5 px-3.5">
                    <Av i={tech.i} t={tech.t} s={26} />
                    <span className="min-w-0 flex-1"><span className="block truncate text-[12.5px] font-medium text-white">{tech.n}</span><span className="block truncate text-[10.5px] text-dim">{tech.role}</span></span>
                    <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: solid[tech.st] }} />
                  </span>
                  <span className="relative h-full flex-1">
                    {tech.brk !== undefined && (
                      <span className="absolute inset-y-[9px] grid place-items-center rounded-[8px] border border-line text-[10.5px] text-dim" style={{ left: x(tech.brk), width: w(1), backgroundImage: 'repeating-linear-gradient(135deg, rgba(255,255,255,0.06) 0 6px, transparent 6px 12px)' }}>Lunch</span>
                    )}
                    {tech.ghost && (
                      <span className="absolute inset-y-[9px] flex flex-col justify-center rounded-[8px] border border-dashed border-accent/70 bg-accent/[0.08] px-2.5" style={{ left: x(14.25), width: w(1.75) }}>
                        <span className="truncate text-[11.5px] font-medium text-white">Maple Court Apts</span>
                        <span className="truncate text-[10.5px] text-accent-soft">Suggested slot</span>
                      </span>
                    )}
                    {tech.jobs.map(([s, d, cust, type, t, state], j) => (
                      <span key={j} className="sc-pop absolute inset-y-[9px] flex overflow-hidden rounded-[8px] border" style={{ left: x(s), width: w(d), backgroundColor: `${solid[t]}${state === 'live' ? '45' : '22'}`, borderColor: state === 'live' ? solid[t] : `${solid[t]}55`, opacity: state === 'done' ? 0.55 : 1, boxShadow: r === 0 && state === 'live' ? '0 0 0 2px rgba(255,255,255,0.8)' : undefined, animationDelay: `${r * 40 + j * 60}ms` }}>
                        <span className="w-[3px] shrink-0" style={{ backgroundColor: solid[t] }} />
                        <span className="flex min-w-0 flex-1 flex-col justify-center px-1.5">
                          <span className="truncate text-[11.5px] font-medium leading-tight text-white">{cust}</span>
                          <span className="mt-0.5 truncate text-[10.5px] leading-tight" style={{ color: fg[t] }}>{type}</span>
                        </span>
                        {state === 'live' && <span className="absolute bottom-0 left-0 h-[3px]" style={{ width: `${((now - s) / d) * 100}%`, backgroundColor: solid[t] }} />}
                      </span>
                    ))}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex h-[34px] shrink-0 items-center gap-4 border-t border-line px-3.5 text-[11px] text-dim">
              {([['Repair', 'red'], ['Maintenance', 'blue'], ['Install', 'green'], ['Inspection', 'amber'], ['Emergency', 'violet']] as [string, Tone][]).map(([l, t]) => (
                <span key={l} className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-[3px]" style={{ backgroundColor: solid[t] }} />{l}</span>
              ))}
              <span className="flex-1" />
              <span className="flex items-center gap-1.5"><span className="h-2.5 w-4 rounded-[3px] bg-white/15" />Completed</span>
              <span className="flex items-center gap-1.5"><span className="h-2.5 w-4 rounded-[3px] border border-white/60 bg-white/25" />On site</span>
              <span className="flex items-center gap-1.5"><span className="h-2.5 w-4 rounded-[3px] border border-dashed border-accent/70" />Suggested</span>
            </div>
          </div>
        </Card>
      </Main>
      <Rail>
        <RailTitle right="4 jobs">Unassigned</RailTitle>
        <div className="flex flex-col gap-1.5">
          {queue.map(([id, cust, what, win, pr, t], i) => (
            <div key={id} className={`flex items-center gap-2.5 rounded-[10px] border px-2.5 py-2 ${i === 0 ? 'border-accent/40 bg-accent/10' : 'border-line bg-raised'}`}>
              <span className="h-8 w-[3px] shrink-0 rounded" style={{ backgroundColor: solid[t] }} />
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2"><span className="min-w-0 flex-1 truncate text-[12px] font-medium text-white">{cust}</span><Tag t={t}>{pr}</Tag></span>
                <span className="mt-0.5 flex gap-2 text-[10.5px] text-dim"><span className="min-w-0 flex-1 truncate">{id} · {what}</span><span className="shrink-0 whitespace-nowrap">{win}</span></span>
              </span>
            </div>
          ))}
        </div>
        <RailTitle right={<Tag t="green" dot>On site</Tag>}>Job detail</RailTitle>
        <div className="rounded-[12px] border border-line bg-raised p-3">
          <div className="flex items-center justify-between"><span className="font-mono text-[11px] text-dim">JOB-7714</span><Tag t="red">Repair</Tag></div>
          <div className="mt-1.5 text-[13px] font-medium text-white">Rooftop unit repair</div>
          <div className="truncate text-[11px] text-dim">Larkspur Hotel · 410 Harbor St, roof R2</div>
          <div className="mt-3 grid grid-cols-3 gap-2 border-t border-line pt-2.5 text-[10.5px] text-dim">
            <span><b className="block text-[12.5px] font-medium text-white">11:12 AM</b>Arrived</span>
            <span><b className="block text-[12.5px] font-medium text-white">28 min</b>On site</span>
            <span><b className="block text-[12.5px] font-medium text-white">Met</b>4 h SLA</span>
          </div>
          <div className="mt-2.5 flex items-center gap-2.5 border-t border-line pt-2.5">
            <Av i="DB" t="red" s={26} />
            <span className="min-w-0 flex-1"><span className="block text-[12px] font-medium text-white">Dylan Brooks</span><span className="block text-[10.5px] text-dim">HVAC level II · Van 03</span></span>
            <span className="grid h-7 w-7 place-items-center rounded-full border border-line text-muted"><Ico n="phone" s={13} /></span>
          </div>
        </div>
        <RailTitle right="2 of 4">Checklist</RailTitle>
        <div className="flex flex-col">
          <Check done>Lockout and safety check</Check>
          <Check done>Diagnose compressor fault</Check>
          <Check done={false}>Replace contactor and capacitor</Check>
          <Check done={false}>Customer sign-off and photos</Check>
        </div>
        <RailTitle right="$184.50">Parts from van</RailTitle>
        <div className="flex flex-col">
          {[['Contactor 40 A, 2 pole', '1 ea', '$38.50'], ['Run capacitor 45/5 uF', '1 ea', '$46.00'], ['Refrigerant R-410A', '4 lb', '$100.00']].map(([n, q, v]) => (
            <div key={n} className="flex items-center gap-2 border-t border-line py-[6px] text-[12px] first:border-t-0">
              <span className="min-w-0 flex-1 truncate text-white">{n}</span>
              <span className="text-[11px] text-dim">{q}</span>
              <span className="w-[54px] text-right text-white tabular-nums">{v}</span>
            </div>
          ))}
        </div>
      </Rail>
    </Shell>
  );
}

/* ---------------------------------------------------------- Work orders */

export function WorkOrders() {
  const rows: [string, string, string, string, Tone, string, string, string, Tone, string, string, Tone][] = [
    ['WO-3312', 'Replace drive belt', 'Conveyor C2 · Line 1', 'Critical', 'red', 'Corrective', 'Marcus Hale', 'MH', 'red', 'Today 2:00 PM', 'In progress', 'blue'],
    ['WO-3309', 'Quarterly PM: lubrication', 'Die cutter DC-04 · Line 2', 'Medium', 'blue', 'Preventive', 'Ana Ribeiro', 'AR', 'green', 'Today 5:00 PM', 'In progress', 'blue'],
    ['WO-3305', 'Hydraulic leak at press ram', 'Baler press BP-01 · Dock', 'High', 'amber', 'Corrective', 'Tom Keller', 'TK', 'amber', 'Aug 12', 'Overdue', 'red'],
    ['WO-3311', 'Glue nozzle clogging', 'Folder gluer FG-07 · Line 2', 'High', 'amber', 'Corrective', 'Omar Haddad', 'OH', 'violet', 'Aug 15', 'Waiting parts', 'amber'],
    ['WO-3314', 'Monthly PM: filter change', 'Air compressor AC-2 · Utilities', 'Low', 'gray', 'Preventive', 'Grace Lin', 'GL', 'blue', 'Aug 15', 'Scheduled', 'gray'],
    ['WO-3316', 'Annual PM: load test', 'Forklift FL-12 · Warehouse', 'Medium', 'blue', 'Preventive', 'Maya Brooks', 'MB', 'red', 'Aug 18', 'Scheduled', 'gray'],
    ['WO-3318', 'Semiannual PM: inspection', 'Boiler B-1 · Utilities', 'High', 'amber', 'Preventive', 'Tom Keller', 'TK', 'amber', 'Aug 20', 'Scheduled', 'gray'],
    ['WO-3302', 'Calibrate print registration', 'Flexo printer FP-03 · Line 1', 'Medium', 'blue', 'Corrective', 'Ana Ribeiro', 'AR', 'green', 'Aug 13', 'Completed', 'green'],
  ];
  const grid = 'grid grid-cols-[78px_minmax(0,1fr)_82px_92px_124px_92px_112px] items-center';
  const pm: [string, Record<number, Tone>][] = [
    ['Line 1', { 1: 'green', 5: 'blue', 10: 'blue' }],
    ['Line 2', { 0: 'green', 3: 'amber', 8: 'blue', 13: 'blue' }],
    ['Utilities', { 1: 'green', 4: 'blue', 9: 'blue' }],
    ['Fleet', { 2: 'red', 7: 'blue', 12: 'blue' }],
  ];
  return (
    <Shell app="Maintenance" org="Redwood Packaging Co." crumb={['Maintenance', 'Work orders']} search="Search work orders, assets, parts" action="New work order" alerts={6}
      nav={[
        { title: 'Maintenance', items: [{ l: 'Overview', i: 'grid' }, { l: 'Work orders', i: 'checkSq', on: true, b: '46' }, { l: 'Requests', i: 'inbox', b: '8', bt: 'red' }, { l: 'PM schedule', i: 'cal' }] },
        { title: 'Assets', items: [{ l: 'Asset register', i: 'box', b: '318' }, { l: 'Locations', i: 'pin' }, { l: 'Meter readings', i: 'line' }] },
        { title: 'Stores', items: [{ l: 'Spare parts', i: 'layers', b: '5', bt: 'amber' }, { l: 'Purchase orders', i: 'file' }, { l: 'Vendors', i: 'building' }] },
        { title: 'Insights', items: [{ l: 'Downtime', i: 'clock' }, { l: 'Reports', i: 'chart' }, { l: 'Compliance', i: 'shield' }, { l: 'Settings', i: 'cog' }] },
      ]}
      side={<SidePlan label="PM compliance" value="92%" p={0.92} note="Target 95% · 3 PMs missed in July" />}>
      <Main title="Work orders" sub="46 open · 5 overdue · 12 due this week · Austin plant"
        tools={<><Seg items={['List', 'Board', 'Calendar']} /><Btn icon="filter">Status: Open</Btn><Btn icon="users">All crews</Btn></>}>
        <div className="flex gap-3.5">
          <Kpi label="Open work orders" value="46" delta="+6" t="blue" sub="18 preventive · 28 corrective" p={0.61} icon="checkSq" />
          <Kpi label="Overdue" value="5" delta="2 critical" t="red" sub="Oldest 2 days past due" p={0.11} icon="flag" />
          <Kpi label="PM compliance" value="92%" delta="-1 pt" t="amber" sub="34 of 37 completed on time" p={0.92} icon="shield" />
          <Kpi label="Mean time to repair" value="3.4 h" delta="-0.5 h" sub="Last 30 days · 61 repairs" p={0.57} icon="clock" />
        </div>
        <Card className="flex-1" pad={false} title="Open and recent" right={<><Btn icon="filter">Priority: All</Btn><span>1 to 8 of 46</span></>}>
          <div className={`${grid} px-4 py-2 text-[11px] uppercase tracking-[0.08em] text-dim`}>
            <span>Order</span><span>Work and asset</span><span>Priority</span><span>Type</span><span>Assignee</span><span>Due</span><span>Status</span>
          </div>
          {rows.map(([id, title, asset, pr, pt, type, who, ini, at, due, s, st], i) => (
            <div key={id} className={`sc-pop ${grid} border-t border-line px-4 py-[6px] text-[12.5px] ${i === 0 ? 'bg-accent/[0.07]' : ''}`} style={{ animationDelay: `${i * 45}ms` }}>
              <span className="font-mono text-[11.5px] text-muted">{id}</span>
              <span className="min-w-0 pr-3"><span className="block truncate font-medium leading-tight text-white">{title}</span><span className="block truncate text-[10.5px] leading-tight text-dim">{asset}</span></span>
              <span><Tag t={pt} dot>{pr}</Tag></span>
              <span><Tag t={type === 'Preventive' ? 'blue' : 'violet'}>{type}</Tag></span>
              <span className="flex min-w-0 items-center gap-2 text-muted"><Av i={ini} t={at} s={20} /><span className="truncate">{who}</span></span>
              <span className={`whitespace-nowrap ${st === 'red' ? 'text-accent-soft' : 'text-muted'}`}>{due}</span>
              <span><Tag t={st} dot>{s}</Tag></span>
            </div>
          ))}
        </Card>
        <div className="flex h-[172px] shrink-0 gap-3.5">
          <Card className="flex-1" pad={false} title="Asset health" right={<span className="text-accent-soft">View all 318</span>}>
            <div className="flex h-full flex-col justify-between px-4 py-3">
              {([['Conveyor C2', 0.54, 'red', '2 open orders'], ['Baler press BP-01', 0.61, 'amber', 'Leak reported'], ['Folder gluer FG-07', 0.72, 'amber', 'Parts on order'], ['Die cutter DC-04', 0.88, 'green', 'PM today'], ['Air compressor AC-2', 0.93, 'green', 'PM tomorrow']] as [string, number, Tone, string][]).map(([n, p, t, next], i) => (
                <div key={n} className="flex items-center gap-2.5 text-[12px] leading-[18px]">
                  <span className="w-[124px] shrink-0 truncate text-white">{n}</span>
                  <Meter p={p} t={t} h={6} delay={i * 60} />
                  <span className="w-8 shrink-0 text-right text-white tabular-nums">{Math.round(p * 100)}%</span>
                  <span className="w-[86px] shrink-0 truncate text-right text-[11px] text-dim">{next}</span>
                </div>
              ))}
            </div>
          </Card>
          <Card className="w-[394px] shrink-0" pad={false} title="Preventive schedule" right={<>{([['Done', 'green'], ['Due', 'amber'], ['Planned', 'blue'], ['Missed', 'red']] as [string, Tone][]).map(([l, t]) => <span key={l} className="flex items-center gap-1"><span className="h-2 w-2 rounded-[3px]" style={{ backgroundColor: solid[t] }} />{l}</span>)}</>}>
            <div className="flex h-full flex-col justify-between px-4 py-3">
              <div className="flex items-center text-[10px] leading-[14px] text-dim">
                <span className="w-[58px] shrink-0">Aug</span>
                <span className="grid flex-1 grid-cols-[repeat(14,minmax(0,1fr))] gap-1 text-center">
                  {Array.from({ length: 14 }).map((_, d) => <span key={d} className={d === 3 ? 'font-medium text-white' : ''}>{11 + d}</span>)}
                </span>
              </div>
              {pm.map(([area, days]) => (
                <div key={area} className="flex items-center text-[11px]">
                  <span className="w-[58px] shrink-0 text-muted">{area}</span>
                  <span className="grid flex-1 grid-cols-[repeat(14,minmax(0,1fr))] gap-1">
                    {Array.from({ length: 14 }).map((_, d) => (
                      <span key={d} className="h-[14px] rounded-[4px]" style={{ backgroundColor: days[d] ? solid[days[d]] : d === 3 ? 'rgba(255,255,255,0.11)' : 'rgba(255,255,255,0.05)' }} />
                    ))}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </Main>
      <Rail>
        <RailTitle right={<Tag t="blue" dot>In progress</Tag>}>WO-3312</RailTitle>
        <div className="rounded-[12px] border border-line bg-raised p-3">
          <div className="flex items-center justify-between gap-2"><span className="truncate text-[13px] font-medium text-white">Replace drive belt</span><Tag t="red" dot>Critical</Tag></div>
          <div className="mt-0.5 truncate text-[11px] text-dim">Conveyor C2 · Line 1 · Bay 4 · Corrective</div>
          <div className="mt-3 grid grid-cols-3 gap-2 border-t border-line pt-2.5 text-[10.5px] text-dim">
            <span><b className="block text-[12.5px] font-medium text-white">2:00 PM</b>Due today</span>
            <span><b className="block text-[12.5px] font-medium text-white">1 h 40 m</b>Line down</span>
            <span><b className="block text-[12.5px] font-medium text-white">54%</b>Asset health</span>
          </div>
          <div className="mt-2.5 flex items-center gap-2.5 border-t border-line pt-2.5">
            <Av i="MH" t="red" s={26} />
            <span className="min-w-0 flex-1"><span className="block text-[12px] font-medium text-white">Marcus Hale</span><span className="block text-[10.5px] text-dim">Mechanic II · started 10:05 AM</span></span>
            <Ico n="dots" s={15} className="text-dim" />
          </div>
        </div>
        <RailTitle right="4 of 6">Checklist</RailTitle>
        <div>
          <div className="mb-1.5"><Meter p={4 / 6} t="red" h={4} /></div>
          <Check done>Lock out, tag out at panel P-14</Check>
          <Check done>Remove guard and old belt</Check>
          <Check done>Inspect pulleys and bearings</Check>
          <Check done>Install belt B-68, set tension</Check>
          <Check done={false}>Test run 15 min under load</Check>
          <Check done={false}>Remove locks, release to production</Check>
        </div>
        <RailTitle right="$212.40">Parts used</RailTitle>
        <div className="flex flex-col">
          {[['V-belt B-68', '2 x $28.50', '$57.00'], ['Idler bearing 6205', '1 x $41.40', '$41.40'], ['Tension spring kit', '1 x $114.00', '$114.00']].map(([n, q, v]) => (
            <div key={n} className="flex items-center gap-2 border-t border-line py-[6px] text-[12px] first:border-t-0">
              <Ico n="box" s={13} className="text-dim" />
              <span className="min-w-0 flex-1 truncate text-white">{n}</span>
              <span className="text-[10.5px] text-dim tabular-nums">{q}</span>
              <span className="w-[54px] text-right text-white tabular-nums">{v}</span>
            </div>
          ))}
        </div>
        <RailTitle right="3 h 05 m">Time logged</RailTitle>
        <div className="flex flex-col">
          {([['MH', 'red', 'Diagnosis', '10:05 AM', '0 h 45 m'], ['MH', 'red', 'Belt replacement', '10:50 AM', '1 h 40 m'], ['TK', 'amber', 'Assist with guard', '11:00 AM', '0 h 40 m']] as [string, Tone, string, string, string][]).map(([ini, t, what, at, dur]) => (
            <div key={what} className="flex items-center gap-2 border-t border-line py-[5px] text-[12px] first:border-t-0">
              <Av i={ini} t={t} s={20} />
              <span className="min-w-0 flex-1 truncate text-white">{what}</span>
              <span className="text-[10.5px] text-dim">{at}</span>
              <span className="w-[54px] text-right text-white tabular-nums">{dur}</span>
            </div>
          ))}
        </div>
        <span className="mt-auto flex h-[36px] items-center justify-center gap-1.5 rounded-[10px] bg-accent text-[12.5px] font-medium text-white"><Ico n="check" s={14} />Complete work order</span>
      </Rail>
    </Shell>
  );
}

/* ---------------------------------------------------------------- Quote */

export function Quote() {
  const sections: { name: string; icon: string; t: Tone; taxed?: boolean; lines: [string, number, string, number, number][] }[] = [
    { name: 'Materials', icon: 'box', t: 'blue', taxed: true, lines: [
      ['TPO membrane 60 mil, white', 18400, 'sq ft', 1.28, 0.22],
      ['Polyiso insulation 2.6 in', 18400, 'sq ft', 1.05, 0.22],
      ['Cover board 1/2 in', 18400, 'sq ft', 0.62, 0.2],
      ['Edge metal and coping', 640, 'ln ft', 9.4, 0.25],
      ['Fasteners and plates', 46, 'box', 84, 0.2],
      ['Drains and flashing kits', 12, 'ea', 310, 0.25],
    ] },
    { name: 'Labor', icon: 'users', t: 'amber', lines: [
      ['Tear-off and disposal crew', 320, 'hr', 46, 0.35],
      ['Membrane install crew', 540, 'hr', 52, 0.35],
      ['Sheet metal installer', 96, 'hr', 58, 0.35],
      ['Site supervisor', 120, 'hr', 68, 0.3],
    ] },
    { name: 'Equipment', icon: 'truck', t: 'green', lines: [
      ['Crane, 40 ton with operator', 3, 'day', 1850, 0.15],
      ['Dumpsters, 30 yd', 8, 'ea', 540, 0.15],
      ['Safety rail and tie-offs', 1, 'lot', 2400, 0.15],
    ] },
  ];
  const sell = sections.map((s) => s.lines.reduce((a, [, q, , c, m]) => a + q * c * (1 + m), 0));
  const cost = sections.reduce((a, s) => a + s.lines.reduce((b, [, q, , c]) => b + q * c, 0), 0);
  const subtotal = sell.reduce((a, b) => a + b, 0);
  const margin = subtotal - cost;
  const tax = sell[0] * 0.0825;
  const total = subtotal + tax;
  const grid = 'grid grid-cols-[minmax(0,1fr)_56px_46px_78px_60px_92px] items-center';
  return (
    <Shell app="Estimating" org="Summit Roofing & Sheet Metal" crumb={['Quotes', 'Q-2318', 'Builder']} search="Search quotes, customers, cost items" action="New quote" alerts={2}
      nav={[
        { title: 'Estimating', items: [{ l: 'Dashboard', i: 'grid' }, { l: 'Quotes', i: 'file', on: true, b: '23' }, { l: 'Takeoffs', i: 'layers' }, { l: 'Templates', i: 'note' }] },
        { title: 'Cost data', items: [{ l: 'Cost book', i: 'dollar' }, { l: 'Assemblies', i: 'box' }, { l: 'Labor rates', i: 'clock' }, { l: 'Suppliers', i: 'building' }] },
        { title: 'Sales', items: [{ l: 'Customers', i: 'users' }, { l: 'Approvals', i: 'checkSq', b: '2', bt: 'red' }, { l: 'Won jobs', i: 'flag' }] },
        { title: 'Insights', items: [{ l: 'Win rate', i: 'line' }, { l: 'Reports', i: 'chart' }, { l: 'Settings', i: 'cog' }] },
      ]}
      side={<SidePlan label="Quoted this month" value="$1.42M / $1.8M" p={0.79} note="23 open quotes · win rate 38%" />}>
      <Main title="Quote Q-2318" sub="Pinecrest Clinics · version 3 · saved 1 minute ago"
        tools={<><Seg items={['Builder', 'Preview', 'Takeoff']} /><Btn icon="file">Export PDF</Btn><Btn icon="mail">Send</Btn></>}>
        <div className="flex min-h-0 flex-1 gap-3.5">
          <div className="flex min-w-0 flex-1 flex-col gap-3.5">
            <div className="grid shrink-0 grid-cols-[1.25fr_1.35fr_0.9fr_0.9fr] gap-4 rounded-[14px] border border-line bg-raised p-4">
              {[['Customer', 'Pinecrest Clinics', 'Karen Lowell, Facilities'], ['Job', 'Building B reroof', '2140 Mesa Dr, Austin, TX'], ['Quote', 'Q-2318 · v3', 'Valid to Sep 12'], ['Estimator', 'Daniel Ortiz', 'Bid due Aug 18']].map(([l, v, s]) => (
                <div key={l} className="min-w-0">
                  <div className="text-[10.5px] font-medium uppercase tracking-[0.1em] text-dim">{l}</div>
                  <div className="mt-1 truncate text-[13px] font-medium text-white">{v}</div>
                  <div className="truncate text-[11px] text-dim">{s}</div>
                </div>
              ))}
            </div>
            <Card className="flex-1" pad={false} title="Line items" right={<><Btn icon="plus">Section</Btn><Btn icon="layers">Assembly</Btn></>}>
              <div className="flex h-full flex-col">
                <div className={`${grid} px-4 py-2 text-[11px] uppercase tracking-[0.08em] text-dim`}>
                  <span>Item</span><span className="text-right">Qty</span><span className="pl-2">Unit</span><span className="text-right">Unit cost</span><span className="text-right">Markup</span><span className="text-right">Total</span>
                </div>
                {sections.map((s, si) => (
                  <div key={s.name}>
                    <div className="flex h-[32px] items-center gap-2 border-t border-line bg-white/[0.035] px-4 text-[12px]">
                      <Ico n={s.icon} s={14} style={{ color: fg[s.t] }} />
                      <span className="font-medium text-white">{s.name}</span>
                      <span className="rounded-full bg-white/[0.08] px-1.5 text-[10.5px] leading-[17px] text-muted">{s.lines.length}</span>
                      {s.taxed && <span className="text-[10.5px] text-dim">Taxable</span>}
                      <span className="flex-1" />
                      <span className="text-[11px] text-dim">Section total</span>
                      <span className="w-[92px] text-right font-medium text-white tabular-nums">{usd(sell[si])}</span>
                    </div>
                    {s.lines.map(([n, q, u, c, m], i) => (
                      <div key={n} className={`sc-pop ${grid} border-t border-line px-4 py-[6.5px] text-[12.5px]`} style={{ animationDelay: `${si * 120 + i * 40}ms` }}>
                        <span className="flex min-w-0 items-center gap-2.5 pr-3"><span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: solid[s.t] }} /><span className="truncate text-white">{n}</span></span>
                        <span className="text-right text-white tabular-nums">{q.toLocaleString('en-US')}</span>
                        <span className="pl-2 text-dim">{u}</span>
                        <span className="text-right text-muted tabular-nums">{usd(c)}</span>
                        <span className="text-right tabular-nums" style={{ color: fg[s.t] }}>{Math.round(m * 100)}%</span>
                        <span className="text-right font-medium text-white tabular-nums">{usd(q * c * (1 + m))}</span>
                      </div>
                    ))}
                  </div>
                ))}
                <div className="mt-auto flex h-[32px] shrink-0 items-center gap-2 border-t border-line px-4 text-[11px] text-dim">
                  <Ico n="plus" s={13} /><span>Add line item</span><span className="flex-1" /><span>13 items · 3 sections · cost book updated Aug 1</span>
                </div>
              </div>
            </Card>
          </div>
          <div className="flex w-[252px] shrink-0 flex-col gap-3.5">
            <Card title="Totals" right={<Tag t="amber" dot>Draft v3</Tag>}>
              <div className="flex flex-col gap-[7px] text-[12px]">
                {sections.map((s, si) => (
                  <div key={s.name} className="flex items-center gap-2"><span className="h-2 w-2 rounded-full" style={{ backgroundColor: solid[s.t] }} /><span className="flex-1 text-muted">{s.name}</span><span className="text-white tabular-nums">{usd(sell[si])}</span></div>
                ))}
                <span className="flex h-[6px] gap-[2px] overflow-hidden rounded-full">
                  {sections.map((s, si) => <span key={s.name} className="sc-growx h-full" style={{ width: `${(sell[si] / subtotal) * 100}%`, backgroundColor: solid[s.t] }} />)}
                </span>
                <div className="mt-1 flex justify-between border-t border-line pt-2"><span className="text-muted">Subtotal</span><span className="font-medium text-white tabular-nums">{usd(subtotal)}</span></div>
                <div className="flex justify-between"><span className="text-muted">Tax 8.25%, materials</span><span className="text-white tabular-nums">{usd(tax)}</span></div>
                <div className="mt-1 rounded-[10px] border border-accent/30 bg-accent/10 px-3 py-2.5">
                  <div className="text-[10.5px] font-medium uppercase tracking-[0.1em] text-accent-soft">Quote total</div>
                  <div className="mt-0.5 text-[24px] font-light leading-tight tracking-tight text-white tabular-nums">{usd(total)}</div>
                  <div className="text-[10.5px] text-dim">{usd(total / 18400)} per sq ft · 18,400 sq ft</div>
                </div>
                <div className="mt-1 flex justify-between"><span className="text-muted">Direct cost</span><span className="text-white tabular-nums">{usd(cost)}</span></div>
                <div className="flex items-center justify-between"><span className="text-muted">Gross margin</span><span className="flex items-center gap-1.5"><span className="text-white tabular-nums">{usd(margin)}</span><Tag t="green">{((margin / subtotal) * 100).toFixed(1)}%</Tag></span></div>
                <div className="relative mt-0.5">
                  <Meter p={margin / subtotal / 0.4} t="green" h={6} />
                  <span className="absolute -top-[3px] left-1/2 h-3 w-px bg-white" />
                </div>
                <div className="flex justify-between text-[10.5px] text-dim"><span>0%</span><span>Target 20%</span><span>40%</span></div>
              </div>
            </Card>
            <Card className="flex-1" pad={false} title="Approval" right={<Tag t="amber" dot>Step 3 of 4</Tag>}>
              <div className="flex h-full flex-col justify-between px-4 py-3">
                {([['Estimate prepared', 'Daniel Ortiz · Aug 12', 'green', 'Done'], ['Sales manager', 'Emily Carter · Aug 13', 'green', 'Approved'], ['Finance review', 'Priya Nair · over $150k', 'amber', 'Pending'], ['Send to customer', 'Unlocks after approval', 'gray', 'Locked']] as [string, string, Tone, string][]).map(([n, d, t, s], i) => (
                  <div key={n} className="flex items-center gap-2.5">
                    <span className="grid h-[22px] w-[22px] shrink-0 place-items-center rounded-full text-[10.5px] font-medium" style={tint(t, 0.22)}>{t === 'green' ? <Ico n="check" s={11} /> : i + 1}</span>
                    <span className="min-w-0 flex-1"><span className="block truncate text-[12px] font-medium text-white">{n}</span><span className="block truncate text-[10.5px] text-dim">{d}</span></span>
                    <span className="text-[10.5px] font-medium" style={{ color: fg[t] }}>{s}</span>
                  </div>
                ))}
                <span className="flex h-[34px] items-center justify-center gap-1.5 rounded-[10px] bg-accent text-[12.5px] font-medium text-white"><Ico n="bell" s={13} />Remind Finance</span>
              </div>
            </Card>
          </div>
        </div>
      </Main>
      <Rail>
        <RailTitle right="3 versions">Versions</RailTitle>
        <div className="flex flex-col gap-1.5">
          {([['v3', 'Cover board added, edge metal revised', 'Today, 10:42 AM · current', usd(total), true], ['v2', 'Insulation changed to 2.6 in polyiso', 'Aug 12 · Daniel Ortiz', '$182,304.18', false], ['v1', 'Initial takeoff from drawings', 'Aug 8 · Daniel Ortiz', '$186,910.00', false]] as [string, string, string, string, boolean][]).map(([v, n, d, amt, on]) => (
            <div key={v} className={`flex items-center gap-2.5 rounded-[10px] border px-2.5 py-2 ${on ? 'border-accent/40 bg-accent/10' : 'border-line bg-raised'}`}>
              <span className={`grid h-[26px] w-[26px] shrink-0 place-items-center rounded-[7px] text-[10.5px] font-medium ${on ? 'bg-accent text-white' : 'bg-white/[0.08] text-muted'}`}>{v}</span>
              <span className="min-w-0 flex-1"><span className="block truncate text-[12px] text-white">{n}</span><span className="block truncate text-[10.5px] text-dim">{d}</span></span>
              <span className="text-[11.5px] text-white tabular-nums">{amt}</span>
            </div>
          ))}
        </div>
        <RailTitle right="TPO reroofs">Similar past jobs</RailTitle>
        <div className="flex flex-col">
          {([['Oakfield Foods, warehouse', '21,000 sq ft · Mar 2026', '$201,480', 'Won · 19.4%', 'green'], ['Northgate Freight, depot B', '16,200 sq ft · Nov 2025', '$158,930', 'Won · 21.8%', 'green'], ['Larkspur Hotels, annex', '17,800 sq ft · Jan 2026', '$189,200', 'Lost on price', 'red']] as [string, string, string, string, Tone][]).map(([n, d, amt, res, t]) => (
            <div key={n} className="flex items-center gap-2.5 border-t border-line py-2 first:border-t-0">
              <span className="h-7 w-[3px] shrink-0 rounded" style={{ backgroundColor: solid[t] }} />
              <span className="min-w-0 flex-1"><span className="block truncate text-[12px] text-white">{n}</span><span className="block truncate text-[10.5px] text-dim">{d}</span></span>
              <span className="text-right"><span className="block text-[12px] text-white tabular-nums">{amt}</span><span className="block text-[10.5px]" style={{ color: fg[t] }}>{res}</span></span>
            </div>
          ))}
        </div>
        <RailTitle right="Live">Activity</RailTitle>
        <Feed items={[
          ['amber', 'Approval requested', '18m', 'Sent to Priya Nair for finance review, total above $150,000.', 'Rule · finance threshold'],
          ['green', 'Approved', '2h', 'Emily Carter approved margin and scope for version 3.', 'Sales manager · step 2'],
          ['blue', 'Price updated', '3h', 'TPO membrane cost refreshed from Delmar Roofing Supply.', '$1.31 to $1.28 per sq ft'],
          ['violet', 'Customer note', '1d', 'Karen Lowell asked for work to stay outside clinic hours.', 'Call · 14 min'],
        ]} />
      </Rail>
    </Shell>
  );
}

/* --------------------------------------------------------------- Orders */

export function Orders() {
  const ch: [string, number, Tone][] = [['Web store', 186, 'blue'], ['Marketplace', 121, 'violet'], ['Wholesale', 64, 'green'], ['Phone and EDI', 41, 'amber']];
  const tone: Record<string, Tone> = { 'Web store': 'blue', Marketplace: 'violet', Wholesale: 'green', 'Phone and EDI': 'amber', New: 'gray', Allocated: 'blue', Picking: 'amber', Packed: 'violet', Shipped: 'green' };
  const stages: [string, number, string, number[]][] = [
    ['New', 38, 'Oldest 42 min', [0.5, 0.32, 0.1, 0.08]],
    ['Allocated', 64, '9 waiting on stock', [0.42, 0.3, 0.18, 0.1]],
    ['Picking', 41, 'Waves 14 and 15', [0.4, 0.24, 0.26, 0.1]],
    ['Packed', 27, 'Pickup at 4:30 PM', [0.48, 0.3, 0.12, 0.1]],
    ['Shipped', 242, '97.1% on time', [0.46, 0.29, 0.15, 0.1]],
  ];
  const rows: [string, string, string, string, number, string, Tone, string, string][] = [
    ['SO-48213', 'Wholesale', 'Larkspur Hotels', '6 SKUs · 240 pcs', 0.75, '180 of 240', 'amber', 'Today 4:00 PM', 'Picking'],
    ['SO-48219', 'Web store', 'Megan Doyle', '2 SKUs · 3 pcs', 1, 'Full', 'green', 'Today 5:00 PM', 'Packed'],
    ['SO-48221', 'Marketplace', 'Victor Salas', '1 SKU · 1 pc', 1, 'Full', 'green', 'Today 5:00 PM', 'Allocated'],
    ['SO-48224', 'Web store', 'Hannah Whitlock', '4 SKUs · 7 pcs', 0, 'Address hold', 'red', 'Aug 15', 'New'],
    ['SO-48226', 'Phone and EDI', 'Oakfield Foods', '12 SKUs · 96 pcs', 1, 'Full', 'green', 'Aug 15', 'Allocated'],
    ['SO-48230', 'Marketplace', 'Priya Raman', '3 SKUs · 4 pcs', 0.5, '2 of 4', 'amber', 'Aug 15', 'New'],
    ['SO-48233', 'Web store', 'Daniel Kessler', '1 SKU · 2 pcs', 1, 'Full', 'green', 'Aug 16', 'New'],
    ['SO-48207', 'Wholesale', 'Ridgeview Fitness', '8 SKUs · 60 pcs', 1, 'Full', 'green', 'Today 2:00 PM', 'Shipped'],
    ['SO-48198', 'Phone and EDI', 'Brightline Dental', '5 SKUs · 18 pcs', 1, 'Full', 'green', 'Today 12:00 PM', 'Shipped'],
  ];
  const grid = 'grid grid-cols-[84px_118px_minmax(0,1fr)_112px_140px_110px_98px] items-center';
  return (
    <Shell app="Order Hub" org="Fernhill Supply Co." crumb={['Orders', 'All orders']} search="Search orders, customers, SKUs" action="New order" alerts={9}
      nav={[
        { title: 'Orders', items: [{ l: 'Overview', i: 'grid' }, { l: 'All orders', i: 'inbox', on: true, b: '412' }, { l: 'Exceptions', i: 'flag', b: '9', bt: 'red' }, { l: 'Returns', i: 'swap', b: '6' }] },
        { title: 'Fulfilment', items: [{ l: 'Pick waves', i: 'layers', b: '3', bt: 'amber' }, { l: 'Packing', i: 'box' }, { l: 'Shipments', i: 'truck' }, { l: 'Carriers', i: 'route' }] },
        { title: 'Catalog', items: [{ l: 'Products', i: 'note' }, { l: 'Stock', i: 'columns' }, { l: 'Channels', i: 'building' }] },
        { title: 'Insights', items: [{ l: 'Customers', i: 'users' }, { l: 'Reports', i: 'chart' }, { l: 'Settings', i: 'cog' }] },
      ]}
      side={<SidePlan label="Carrier cutoff" value="4:30 PM" p={0.72} note="132 orders still due out today" />}>
      <Main title="Orders" sub="412 orders today · 4 channels · synced 30 seconds ago"
        tools={<><Seg items={['All', 'Open', 'Exceptions']} /><Btn icon="filter">All channels</Btn><Btn icon="cal">Today</Btn></>}>
        <div className="flex gap-3.5">
          <Kpi label="Orders today" value="412" delta="+9%" sub="vs 378 last Thursday" p={0.82} icon="inbox" />
          <Kpi label="Shipped on time" value="97.1%" delta="+0.8 pt" t="blue" sub="Last 7 days · 2,640 orders" p={0.97} icon="truck" />
          <Kpi label="Order to ship" value="1.3 days" delta="-0.2 d" t="amber" sub="Median, all channels" p={0.56} icon="clock" />
          <Kpi label="Exceptions" value="9" delta="5 backorder" t="red" sub="3 address holds · 1 payment" p={0.18} icon="flag" />
        </div>
        <div className="flex h-[150px] shrink-0 flex-col rounded-[14px] border border-line bg-raised px-3.5 py-3">
          <div className="flex items-center gap-4 text-[11.5px]">
            <span className="text-[14px] font-medium text-white">Fulfilment pipeline</span>
            <span className="flex-1" />
            {ch.map(([n, c, t]) => (
              <span key={n} className="flex items-center gap-1.5 text-muted"><span className="h-2 w-2 rounded-full" style={{ backgroundColor: solid[t] }} />{n}<b className="font-medium text-white tabular-nums">{c}</b></span>
            ))}
          </div>
          <div className="mt-2.5 flex min-h-0 flex-1 items-stretch gap-1">
            {stages.map(([n, c, s, mix], i) => (
              <div key={n} className="flex min-w-0 flex-1 items-center gap-1">
                <div className="sc-pop flex h-full min-w-0 flex-1 flex-col justify-between rounded-[11px] border border-line bg-base/60 px-3 py-2.5" style={{ animationDelay: `${i * 70}ms` }}>
                  <div className="flex items-baseline justify-between">
                    <span className="flex items-center gap-1.5 text-[12px] text-muted"><span className="h-2 w-2 rounded-full" style={{ backgroundColor: solid[tone[n]] }} />{n}</span>
                    <span className="text-[22px] font-light leading-none text-white tabular-nums">{c}</span>
                  </div>
                  <span className="flex h-[6px] gap-[2px] overflow-hidden rounded-full">
                    {mix.map((p, k) => <span key={k} className="h-full" style={{ width: `${p * 100}%`, backgroundColor: solid[ch[k][2]] }} />)}
                  </span>
                  <span className="truncate text-[10.5px] text-dim">{s}</span>
                </div>
                {i < stages.length - 1 && <Ico n="right" s={14} className="text-dim" />}
              </div>
            ))}
          </div>
        </div>
        <Card className="flex-1" pad={false} title="Orders" right={<><Btn icon="filter">Stage: All</Btn><span>1 to 9 of 412</span></>}>
          <div className={`${grid} px-4 py-2 text-[11px] uppercase tracking-[0.08em] text-dim`}>
            <span>Order</span><span>Channel</span><span>Customer</span><span>Items</span><span>Stock allocation</span><span className="pl-3">Ship by</span><span>Stage</span>
          </div>
          {rows.map(([id, c, cust, items, p, al, at, ship, st], i) => (
            <div key={id} className={`sc-pop ${grid} border-t border-line px-4 py-[8px] text-[12.5px] ${i === 0 ? 'bg-accent/[0.07]' : ''}`} style={{ animationDelay: `${i * 45}ms` }}>
              <span className="font-medium text-white">{id}</span>
              <span className="flex items-center gap-2 whitespace-nowrap text-muted"><span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: solid[tone[c]] }} />{c}</span>
              <span className="flex min-w-0 items-center gap-2 pr-3"><span className="grid h-[20px] w-[20px] shrink-0 place-items-center rounded-[6px] bg-white/[0.08] text-[10px] text-white">{cust[0]}</span><span className="truncate text-white">{cust}</span></span>
              <span className="whitespace-nowrap text-muted">{items}</span>
              <span className="flex items-center gap-2 pr-2"><Meter p={p} t={at} delay={i * 45} /><span className="w-[72px] shrink-0 whitespace-nowrap text-right text-[11px]" style={{ color: at === 'green' ? undefined : fg[at] }}>{al}</span></span>
              <span className="whitespace-nowrap pl-3 text-muted">{ship}</span>
              <span><Tag t={tone[st]} dot>{st}</Tag></span>
            </div>
          ))}
        </Card>
      </Main>
      <Rail>
        <RailTitle right={<Tag t="amber" dot>Picking</Tag>}>SO-48213</RailTitle>
        <div className="rounded-[12px] border border-line bg-raised p-3">
          <div className="text-[13px] font-medium text-white">Larkspur Hotels</div>
          <div className="truncate text-[11px] text-dim">Wholesale portal · PO 77120 · Net 30</div>
          <div className="mt-2.5"><Meter p={0.75} t="amber" h={5} /></div>
          <div className="mt-1.5 flex justify-between text-[10.5px] text-dim"><span>180 of 240 allocated</span><span className="text-accent-soft">60 backordered</span></div>
          <div className="mt-2.5 grid grid-cols-3 gap-2 border-t border-line pt-2.5 text-[10.5px] text-dim">
            <span><b className="block text-[12.5px] font-medium text-white">$6,912.00</b>Order total</span>
            <span><b className="block text-[12.5px] font-medium text-white">6 SKUs</b>240 pieces</span>
            <span><b className="block text-[12.5px] font-medium text-white">4:00 PM</b>Ship by</span>
          </div>
        </div>
        <RailTitle right="4 steps">Timeline</RailTitle>
        <Feed items={[
          ['green', 'Order received', '9:14 AM', 'Imported from the wholesale portal with PO 77120.', '6 SKUs · $6,912.00'],
          ['green', 'Allocated', '9:15 AM', '180 of 240 units reserved at the Reno warehouse.', '60 short on TWL-220'],
          ['amber', 'Picking', 'now', 'Wave 14 in progress, 4 of 6 lines picked by Omar Haddad.', 'Zone B · cart 07'],
          ['gray', 'Ship', '4:00 PM', 'Freight pickup booked for 2 pallets, split shipment allowed.', 'Carrier cutoff 4:30 PM'],
        ]} />
        <RailTitle right="9 open">Exceptions</RailTitle>
        <div className="flex flex-col gap-1.5">
          {([['Backorder · SO-48213', 'TWL-220 bath towel, 60 short · Aug 19', 'Split', 'red'], ['Address hold · SO-48224', 'ZIP does not match city · emailed', 'Fix', 'amber'], ['Backorder · SO-48230', 'MUG-114 stoneware mug, 2 short', 'Split', 'amber']] as [string, string, string, Tone][]).map(([n, d, a, t]) => (
            <div key={n} className="flex items-center gap-2.5 rounded-[10px] border border-line bg-raised px-2.5 py-2">
              <span className="h-8 w-[3px] shrink-0 rounded" style={{ backgroundColor: solid[t] }} />
              <span className="min-w-0 flex-1"><span className="block truncate text-[12px] text-white">{n}</span><span className="block truncate text-[10.5px] text-dim">{d}</span></span>
              <span className="rounded-full px-2.5 text-[10.5px] font-medium leading-[22px]" style={tint(t, 0.2)}>{a}</span>
            </div>
          ))}
        </div>
      </Rail>
    </Shell>
  );
}
