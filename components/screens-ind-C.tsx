/**
 * Industry screens, set C: manufacturing ERP, quality management and EHS.
 * Three views per system. Same 1440 x 900 design size and helpers as
 * screens.tsx. All names, companies and figures are fictional sample data.
 */
import type { ComponentType, ReactNode } from 'react';
import { Shell, Main, Rail, RailTitle, Feed, SidePlan, Card, Kpi, Tag, Meter, Av, Btn, Seg, Ico, tint, solid, type Tone, type NavItem } from './screens';

const head = 'px-4 py-2 text-[11px] uppercase tracking-[0.08em] text-dim';

function Fld({ l, v, c = 'text-white' }: { l: string; v: ReactNode; c?: string }) {
  return (
    <span className="min-w-0">
      <span className="block text-[10.5px] uppercase tracking-[0.08em] text-dim">{l}</span>
      <span className={`mt-0.5 block truncate text-[12.5px] ${c}`}>{v}</span>
    </span>
  );
}

function Pair({ l, v }: { l: string; v: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3 border-t border-line py-[7px] text-[12px] first:border-t-0">
      <span className="shrink-0 text-dim">{l}</span>
      <span className="min-w-0 truncate text-right text-white">{v}</span>
    </div>
  );
}

type Nav = { title: string; items: NavItem[] }[];
const mark = (nav: Nav, on: string): Nav => nav.map((s) => ({ ...s, items: s.items.map((i) => ({ ...i, on: i.l === on })) }));

/* ------------------------------------------------------ Manufacturing ERP */

const MFG_ORG = 'Tallgrass Precision Manufacturing';
const mfgNav: Nav = [
  { title: 'Production', items: [{ l: 'Production orders', i: 'layers', b: '46' }, { l: 'Shop floor', i: 'columns' }, { l: 'Schedule', i: 'cal' }, { l: 'Work centers', i: 'cog' }] },
  { title: 'Engineering', items: [{ l: 'Items', i: 'box' }, { l: 'Bills of materials', i: 'note' }, { l: 'Routings', i: 'route' }] },
  { title: 'Materials', items: [{ l: 'Material planning', i: 'line', b: '14', bt: 'amber' }, { l: 'Inventory', i: 'inbox' }, { l: 'Purchasing', i: 'swap', b: '5', bt: 'red' }, { l: 'Suppliers', i: 'building' }] },
  { title: 'Control', items: [{ l: 'Costing', i: 'dollar' }, { l: 'Reports', i: 'chart' }] },
];
const mfgSide = <SidePlan label="Plant load, week 38" value="82%" p={0.82} note="Press brake 96% · laser 88% · weld 71%" />;

function MfgOrders() {
  const rows: [string, string, string, string, string, string, number, string, string, Tone][] = [
    ['MO-5127', 'Hinge bracket, zinc', 'HB-2210', '2,400', 'Op 30 · Press brake', 'Brake 2', 0.62, 'Sep 18', 'In progress', 'blue'],
    ['MO-5124', 'Latch plate, stamped', 'LP-3105', '6,000', 'Op 20 · Stamping', 'Press 4', 0.41, 'Sep 19', 'In progress', 'blue'],
    ['MO-5121', 'Control box enclosure', 'EN-4402', '180', 'Op 40 · Spot weld', 'Weld 1', 0.74, 'Sep 16', 'Late', 'red'],
    ['MO-5130', 'Mounting rail 1.2 m', 'MR-1200', '900', 'Op 10 · Laser cut', 'Laser 1', 0.08, 'Sep 23', 'Released', 'gray'],
    ['MO-5119', 'Door hinge leaf', 'HL-2200', '2,000', 'Op 20 · Press brake', 'Brake 1', 0.35, 'Sep 22', 'Waiting material', 'amber'],
    ['MO-5116', 'Guard panel, perforated', 'GP-0718', '320', 'Op 50 · Powder coat', 'Coat line', 0.88, 'Sep 17', 'In progress', 'blue'],
    ['MO-5113', 'Cable tray bracket', 'CT-0550', '4,500', 'Op 60 · Final inspection', 'QC bench', 0.97, 'Sep 16', 'In progress', 'blue'],
    ['MO-5132', 'Shelf support, heavy', 'SS-0940', '1,200', 'Not started', 'Laser 2', 0, 'Sep 25', 'Planned', 'gray'],
    ['MO-5110', 'Hinge bracket, plain', 'HB-2200', '3,000', 'Received to stock', 'FG-01', 1, 'Sep 15', 'Complete', 'green'],
  ];
  const grid = 'grid grid-cols-[84px_minmax(0,1fr)_64px_176px_132px_70px_128px] items-center';
  return (
    <Shell app="Manufacturing ERP" org={MFG_ORG} crumb={['Production', 'Production orders']} search="Search orders, items, lots" action="New order" alerts={5}
      nav={mark(mfgNav, 'Production orders')} side={mfgSide}>
      <Main title="Production orders" sub="46 open orders · 12 due this week · shop floor reporting updated 1 minute ago"
        tools={<><Seg items={['Open', 'Late', 'All']} /><Btn icon="filter">Work center</Btn><Btn icon="cal">Week 38</Btn></>}>
        <div className="flex gap-3.5">
          <Kpi label="Open orders" value="46" delta="12 due" sub="Due this week · 2 late" p={0.58} icon="layers" />
          <Kpi label="On-time completion" value="91%" delta="+2 pt" t="blue" sub="Last 30 days · 118 orders" p={0.91} icon="clock" />
          <Kpi label="Work in process" value="$284,600" delta="31 orders" t="violet" sub="Material, labor and overhead to date" p={0.64} icon="dollar" />
          <Kpi label="Material shortages" value="5" delta="3 orders" t="red" sub="Orders waiting on components" p={0.2} icon="flag" />
        </div>
        <Card className="flex-1" pad={false} title="Orders" right={<><Btn icon="filter">Status: Open</Btn><span>1 to 9 of 46</span></>}>
          <div className={`${grid} ${head}`}>
            <span>Order</span><span>Item</span><span className="text-right">Qty</span><span className="pl-5">Current operation</span><span>Progress</span><span className="pl-3">Due</span><span className="pl-3">Status</span>
          </div>
          {rows.map(([id, item, no, qty, op, wc, p, due, s, t], i) => (
            <div key={id} className={`sc-pop ${grid} border-t border-line px-4 py-[10px] text-[12.5px] ${i === 0 ? 'bg-accent/[0.07]' : ''}`} style={{ animationDelay: `${i * 45}ms` }}>
              <span className="font-mono text-[11.5px] text-white">{id}</span>
              <span className="min-w-0 pr-3"><span className="block truncate font-medium leading-tight text-white">{item}</span><span className="block font-mono text-[10.5px] leading-tight text-dim">{no}</span></span>
              <span className="text-right text-white tabular-nums">{qty}</span>
              <span className="min-w-0 pl-5"><span className="block truncate leading-tight text-muted">{op}</span><span className="block text-[10.5px] leading-tight text-dim">{wc}</span></span>
              <span className="flex items-center gap-2"><Meter p={p} t={t} delay={i * 45} /><span className="w-8 text-right text-[11px] text-dim tabular-nums">{Math.round(p * 100)}%</span></span>
              <span className={`pl-3 ${t === 'red' ? 'text-accent-soft' : 'text-muted'}`}>{due}</span>
              <span className="pl-3"><Tag t={t} dot>{s}</Tag></span>
            </div>
          ))}
        </Card>
      </Main>
      <Rail>
        <RailTitle right="5 components">Shortages</RailTitle>
        <div className="flex flex-col gap-1.5">
          {([['Bushing, nylon', 'Short 1,500 · holds MO-5127', 'PO-8841 due Sep 26'], ['Steel sheet CRS 1.5 mm', 'Short 40 sheets · holds MO-5119', 'PO-8836 due Sep 19'], ['Powder, gray RAL 7035', 'Short 25 kg · holds MO-5121', 'No open purchase order']] as [string, string, string][]).map(([n, d, po], i) => (
            <div key={n} className="flex items-center gap-2.5 rounded-[10px] border border-line bg-raised px-2.5 py-2">
              <span className="h-8 w-[3px] shrink-0 rounded" style={{ backgroundColor: solid[i === 2 ? 'red' : 'amber'] }} />
              <span className="min-w-0 flex-1"><span className="block truncate text-[12px] text-white">{n}</span><span className="block truncate text-[10.5px] text-dim">{d}</span><span className="block truncate text-[10.5px] text-dim">{po}</span></span>
            </div>
          ))}
        </div>
        <RailTitle right="Week 38">Work center load</RailTitle>
        <div className="flex flex-col gap-3 rounded-[12px] border border-line bg-raised p-3">
          {([['Press brakes (2)', '77 of 80 h', 0.96, 'red'], ['Lasers (2)', '70 of 80 h', 0.88, 'amber'], ['Stamping presses (4)', '122 of 160 h', 0.76, 'blue'], ['Weld cells (2)', '57 of 80 h', 0.71, 'blue'], ['Coat line', '26 of 40 h', 0.65, 'green']] as [string, string, number, Tone][]).map(([n, v, p, t], i) => (
            <div key={n}>
              <div className="flex justify-between text-[11.5px]"><span className="text-white">{n}</span><span className="text-dim tabular-nums">{v}</span></div>
              <div className="mt-1.5"><Meter p={p} t={t} h={5} delay={i * 70} /></div>
            </div>
          ))}
        </div>
        <RailTitle right="Live">Shop floor</RailTitle>
        <Feed items={[
          ['blue', 'Operation reported', '1m', 'Brake 2 reported 120 good and 1 scrap on MO-5127, operation 30.', 'Operator 114 · tablet'],
          ['green', 'Order completed', '35m', 'MO-5110 received to stock: 3,000 hinge brackets, lot 2309.', 'FG-01 · cost posted'],
          ['red', 'Order late', '2h', 'MO-5121 missed its due date. Weld 1 was down for 3 hours.', 'Customer date Sep 19'],
        ]} />
      </Rail>
    </Shell>
  );
}

function MfgOrder() {
  const ops: [string, string, string, string, string, string, string, string, Tone][] = [
    ['10', 'Laser cut blanks', 'Laser 1', '6.0', '6.4', '2,436', '14', 'Complete', 'green'],
    ['20', 'Deburr', 'Deburr cell', '4.0', '3.8', '2,430', '6', 'Complete', 'green'],
    ['30', 'Form on press brake', 'Brake 2', '12.0', '7.9', '1,510', '9', 'Running', 'blue'],
    ['40', 'Spot weld pin sleeve', 'Weld 1', '9.0', '0.0', '0', '0', 'Queued', 'gray'],
    ['50', 'Zinc plating', 'Outside · Corvin Plating', '3 days', 'Not sent', '0', '0', 'Queued', 'gray'],
    ['60', 'Final inspection and pack', 'QC bench', '5.0', '0.0', '0', '0', 'Queued', 'gray'],
  ];
  const comps: [string, string, string, string, string, string, Tone][] = [
    ['Steel sheet CRS 2.0 mm', 'SH-2000', '196 sheets', '196', '410', 'Issued', 'green'],
    ['Pivot pin 6 mm', 'PN-0600', '2,450', '2,450', '5,200', 'Issued', 'green'],
    ['Bushing, nylon', 'BU-0611', '4,900', '3,000', '400', 'Short 1,500', 'red'],
    ['Rivet 4.8 mm', 'RV-0480', '9,800', '0', '22,000', 'Reserved', 'blue'],
    ['Carton, 24 pack', 'CT-0024', '100', '0', '640', 'Reserved', 'blue'],
    ['Label, part and lot', 'LB-0102', '100', '0', '2,000', 'Reserved', 'blue'],
  ];
  const og = 'grid grid-cols-[44px_minmax(0,1fr)_176px_70px_70px_70px_56px_110px] items-center';
  const cg = 'grid grid-cols-[minmax(0,1fr)_100px_110px_90px_90px_130px] items-center';
  return (
    <Shell app="Manufacturing ERP" org={MFG_ORG} crumb={['Production', 'Production orders', 'MO-5127']} search="Search orders, items, lots" action="Report production" alerts={5}
      nav={mark(mfgNav, 'Production orders')} side={mfgSide}>
      <Main title="MO-5127 · Hinge bracket, zinc" sub="Item HB-2210 · bill of materials rev D · routing rev B · for sales order SO-3391"
        tools={<><Tag t="blue" dot>In progress</Tag><Btn icon="file">Traveler</Btn><Btn icon="note">Lot record</Btn></>}>
        <div className="grid grid-cols-6 gap-4 rounded-[14px] border border-line bg-raised px-4 py-3.5">
          <Fld l="Order quantity" v="2,400" />
          <Fld l="Started" v="2,450 blanks" />
          <Fld l="Customer" v="Dunmore Door Systems" />
          <Fld l="Due" v="Sep 18" />
          <Fld l="Lot" v="2311" />
          <span className="min-w-0">
            <span className="flex justify-between text-[10.5px] uppercase tracking-[0.08em] text-dim"><span>Progress</span><span className="text-white">62%</span></span>
            <span className="mt-2.5 block"><Meter p={0.62} t="blue" h={5} /></span>
          </span>
        </div>
        <Card pad={false} title="Routing" right={<span>6 operations · 18.1 of 36.0 standard hours reported</span>}>
          <div className={`${og} ${head}`}>
            <span>Op</span><span>Operation</span><span>Work center</span><span className="text-right">Std h</span><span className="text-right">Actual h</span><span className="text-right">Good</span><span className="text-right">Scrap</span><span className="pl-5">Status</span>
          </div>
          {ops.map(([n, op, wc, std, act, good, scrap, s, t]) => (
            <div key={n} className={`${og} border-t border-line px-4 py-[7px] text-[12.5px] ${t === 'blue' ? 'bg-accent/[0.07]' : ''}`}>
              <span className="font-mono text-[11.5px] text-dim">{n}</span>
              <span className="truncate font-medium text-white">{op}</span>
              <span className="truncate text-muted">{wc}</span>
              <span className="text-right text-dim tabular-nums">{std}</span>
              <span className="text-right text-white tabular-nums">{act}</span>
              <span className="text-right text-white tabular-nums">{good}</span>
              <span className={`text-right tabular-nums ${scrap === '0' ? 'text-dim' : 'text-accent-soft'}`}>{scrap}</span>
              <span className="pl-5"><Tag t={t} dot>{s}</Tag></span>
            </div>
          ))}
        </Card>
        <Card className="flex-1" pad={false} title="Components" right={<span>Requirements for 2,450 started · 1 shortage</span>}>
          <div className={`${cg} ${head}`}>
            <span>Component</span><span>Item</span><span className="text-right">Required</span><span className="text-right">Issued</span><span className="text-right">On hand</span><span className="pl-5">Status</span>
          </div>
          {comps.map(([n, no, req, iss, oh, s, t]) => (
            <div key={no} className={`${cg} border-t border-line px-4 py-[7px] text-[12.5px]`}>
              <span className="truncate font-medium text-white">{n}</span>
              <span className="font-mono text-[11.5px] text-dim">{no}</span>
              <span className="text-right text-white tabular-nums">{req}</span>
              <span className="text-right text-muted tabular-nums">{iss}</span>
              <span className="text-right text-muted tabular-nums">{oh}</span>
              <span className="pl-5"><Tag t={t} dot>{s}</Tag></span>
            </div>
          ))}
        </Card>
      </Main>
      <Rail>
        <RailTitle right="Standard vs actual">Order cost</RailTitle>
        <div className="rounded-[12px] border border-line bg-raised p-3">
          <div className="grid grid-cols-[1fr_76px_76px] pb-1.5 text-[10.5px] uppercase tracking-[0.08em] text-dim"><span>Element</span><span className="text-right">Standard</span><span className="text-right">To date</span></div>
          {([['Material', '$9,310', '$8,742'], ['Labor', '$2,160', '$1,086'], ['Overhead', '$1,620', '$815'], ['Outside process', '$1,470', '$0']] as [string, string, string][]).map(([l, a, b]) => (
            <div key={l} className="grid grid-cols-[1fr_76px_76px] border-t border-line py-[7px] text-[12px]"><span className="text-muted">{l}</span><span className="text-right text-dim tabular-nums">{a}</span><span className="text-right text-white tabular-nums">{b}</span></div>
          ))}
          <div className="grid grid-cols-[1fr_76px_76px] border-t border-line pt-2 text-[12.5px] font-medium"><span className="text-white">Total</span><span className="text-right text-muted tabular-nums">$14,560</span><span className="text-right text-white tabular-nums">$10,643</span></div>
          <div className="mt-2.5 flex items-center justify-between rounded-[9px] bg-white/[0.05] px-2.5 py-2 text-[11.5px]"><span className="text-dim">Standard unit cost</span><span className="text-white tabular-nums">$6.07</span></div>
        </div>
        <RailTitle right="Op 30">Labor variance</RailTitle>
        <div className="rounded-[12px] border border-line bg-raised p-3 text-[11.5px]">
          <div className="flex justify-between"><span className="text-muted">Earned at 1,519 pieces</span><span className="text-white tabular-nums">7.4 h</span></div>
          <div className="mt-1.5 flex justify-between"><span className="text-muted">Reported</span><span className="text-white tabular-nums">7.9 h</span></div>
          <div className="mt-2"><Meter p={0.94} t="amber" h={5} /></div>
          <div className="mt-2 text-[11px] text-dim">0.5 h over standard. Setup ran long on the first bend.</div>
        </div>
        <RailTitle right="Live">Activity</RailTitle>
        <Feed items={[
          ['blue', 'Brake 2', '1m', 'Reported 120 good and 1 scrap on operation 30.', 'Operator 114 · scrap code: angle'],
          ['red', 'Shortage', '3h', 'Nylon bushing short by 1,500 for operation 40.', 'PO-8841 · due Sep 26'],
          ['green', 'Deburr cell', '1d', 'Operation 20 closed with 2,430 good and 6 scrap.', '3.8 h against 4.0 h standard'],
        ]} />
      </Rail>
    </Shell>
  );
}

function MfgMrp() {
  const weeks = ['Sep 15', 'Sep 22', 'Sep 29', 'Oct 6', 'Oct 13', 'Oct 20'];
  const rows: [string, string, 'Buy' | 'Make', number, number, string, number[], string][] = [
    ['Bushing, nylon', 'BU-0611', 'Buy', 400, 1000, '14 d', [-1100, -1100, 3900, 2600, 1300, 300], 'Expedite PO-8841'],
    ['Door hinge leaf', 'HL-2200', 'Make', 1200, 500, '4 d', [900, 300, -200, 1800, 1400, 900], 'Make 2,000 · start Sep 24'],
    ['Steel sheet CRS 2.0 mm', 'SH-2000', 'Buy', 410, 150, '10 d', [372, 298, 214, 126, 540, 468], 'Buy 500 · order Sep 29'],
    ['Pivot pin 6 mm', 'PN-0600', 'Buy', 5200, 2000, '7 d', [4100, 3000, 1900, 5800, 4700, 3600], 'Buy 5,000 · order Sep 29'],
    ['Rivet 4.8 mm', 'RV-0480', 'Buy', 22000, 8000, '5 d', [19500, 17000, 14500, 12000, 9500, 7000], 'Buy 20,000 · order Oct 13'],
    ['Latch plate, stamped', 'LP-3105', 'Make', 2600, 800, '3 d', [2100, 1500, 900, 2700, 2100, 1500], 'Make 2,400 · start Sep 30'],
    ['Powder, black RAL 9005', 'PW-9005', 'Buy', 180, 60, '8 d', [162, 140, 118, 96, 74, 52], 'Buy 200 kg · order Oct 10'],
    ['Weld wire ER70S 0.9 mm', 'WW-0090', 'Buy', 34, 12, '6 d', [30, 26, 22, 18, 14, 10], 'Buy 24 · order Oct 13'],
  ];
  const grid = 'grid grid-cols-[minmax(0,1fr)_52px_58px_54px_repeat(6,56px)_150px] items-center';
  const f = (n: number) => n.toLocaleString('en-US');
  return (
    <Shell app="Manufacturing ERP" org={MFG_ORG} crumb={['Materials', 'Material planning']} search="Search items, purchase orders, suppliers" action="Run planning" alerts={5}
      nav={mark(mfgNav, 'Material planning')} side={mfgSide}>
      <Main title="Material requirements" sub="Planning run of Sep 15, 6:00 AM · 6 week horizon · demand from 46 open orders and the forecast"
        tools={<><Seg items={['Exceptions', 'All']} /><Btn icon="file">Export</Btn></>}>
        <div className="flex gap-3.5">
          <Kpi label="Planned orders" value="14" delta="9 buy · 5 make" t="blue" sub="Suggested by this run" p={0.56} icon="layers" />
          <Kpi label="Shortages in horizon" value="2" delta="1 this week" t="red" sub="Projected stock below zero" p={0.14} icon="flag" />
          <Kpi label="Below safety stock" value="4" delta="6 weeks" t="amber" sub="Items that dip under the minimum" p={0.3} icon="box" />
          <Kpi label="Purchase orders to place" value="$41,280" delta="by Oct 3" t="violet" sub="6 suppliers · 7 orders" p={0.5} icon="wallet" />
        </div>
        <Card className="flex-1" pad={false} title="Projected stock by week" right={<><span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-[3px]" style={{ backgroundColor: solid.red }} />Shortage</span><span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-[3px]" style={{ backgroundColor: solid.amber }} />Below safety stock</span></>}>
          <div className={`${grid} ${head}`}>
            <span>Item</span><span>Type</span><span className="text-right">On hand</span><span className="text-right">Safety</span>
            {weeks.map((w) => <span key={w} className="text-right">{w}</span>)}
            <span className="pl-4">Suggested action</span>
          </div>
          {rows.map(([n, no, type, oh, ss, lead, wk, act], i) => (
            <div key={no} className={`sc-pop ${grid} border-t border-line px-4 py-[9px] text-[12.5px]`} style={{ animationDelay: `${i * 45}ms` }}>
              <span className="min-w-0 pr-2"><span className="block truncate font-medium leading-tight text-white">{n}</span><span className="block truncate font-mono text-[10.5px] leading-tight text-dim">{no} · lead {lead}</span></span>
              <span><Tag t={type === 'Make' ? 'violet' : 'gray'}>{type}</Tag></span>
              <span className="text-right text-white tabular-nums">{f(oh)}</span>
              <span className="text-right text-dim tabular-nums">{f(ss)}</span>
              {wk.map((v, k) => (
                <span key={k} className="flex justify-end">
                  <span className="rounded-[6px] px-1.5 text-[12px] leading-[22px] tabular-nums" style={v < 0 ? tint('red', 0.2) : v < ss ? tint('amber', 0.16) : { color: '#A7AEC6' }}>{f(v)}</span>
                </span>
              ))}
              <span className="truncate pl-4 text-[11.5px] text-muted">{act}</span>
            </div>
          ))}
        </Card>
      </Main>
      <Rail>
        <RailTitle right="14 suggested">Planned orders</RailTitle>
        <div className="flex flex-col gap-1.5">
          {([['Expedite PO-8841', 'Bushing, nylon · Kestrel Polymers', 'Expedite', 'red'], ['Make 2,000 hinge leaves', 'Start Sep 24 · Brake 1', 'Release', 'violet'], ['Buy 500 steel sheets', 'Order Sep 29 · Lakeshore Steel', 'Create PO', 'blue'], ['Buy 5,000 pivot pins', 'Order Sep 29 · Ardent Fasteners', 'Create PO', 'blue'], ['Make 2,400 latch plates', 'Start Sep 30 · Press 4', 'Release', 'violet']] as [string, string, string, Tone][]).map(([n, d, a, t]) => (
            <div key={n} className="flex items-center gap-2.5 rounded-[10px] border border-line bg-raised px-2.5 py-2">
              <span className="h-8 w-[3px] shrink-0 rounded" style={{ backgroundColor: solid[t] }} />
              <span className="min-w-0 flex-1"><span className="block truncate text-[12px] text-white">{n}</span><span className="block truncate text-[10.5px] text-dim">{d}</span></span>
              <span className="shrink-0 rounded-full px-2.5 text-[10.5px] font-medium leading-[22px]" style={t === 'red' ? { backgroundColor: solid.red, color: '#fff' } : tint(t, 0.2)}>{a}</span>
            </div>
          ))}
        </div>
        <RailTitle right="BU-0611">How the shortage is calculated</RailTitle>
        <div className="rounded-[12px] border border-line bg-raised p-3 text-[11.5px]">
          {([['On hand', '400'], ['Required, MO-5127 op 40', '1,500'], ['Projected, week of Sep 15', '-1,100'], ['PO-8841 receipt, Sep 26', '+5,000']] as [string, string][]).map(([l, v], i) => (
            <div key={l} className="flex justify-between border-t border-line py-[6px] first:border-t-0"><span className="text-muted">{l}</span><span className={`tabular-nums ${i === 2 ? 'text-accent-soft' : 'text-white'}`}>{v}</span></div>
          ))}
          <div className="mt-1 text-[11px] text-dim">Pulling the receipt in by one week clears the shortage.</div>
        </div>
        <RailTitle right="This run">Exceptions</RailTitle>
        <Feed items={[
          ['red', 'Reschedule in', '6:00 AM', 'PO-8841 arrives after the date operation 40 needs the bushings.', 'Needed Sep 17 · due Sep 26'],
          ['amber', 'Below safety stock', '6:00 AM', 'Steel sheet 2.0 mm drops to 126 in the week of Oct 6.', 'Safety stock 150 sheets'],
        ]} />
      </Rail>
    </Shell>
  );
}

/* --------------------------------------------------- Quality management */

const QMS_ORG = 'Halvorsen Machined Parts';
const qmsNav: Nav = [
  { title: 'Quality', items: [{ l: 'Overview', i: 'grid' }, { l: 'Nonconformances', i: 'flag', b: '23', bt: 'amber' }, { l: 'CAPA', i: 'shield', b: '9', bt: 'red' }, { l: 'Inspections', i: 'checkSq' }, { l: 'Complaints', i: 'mail', b: '3' }] },
  { title: 'System', items: [{ l: 'Documents', i: 'file', b: '4' }, { l: 'Audits', i: 'cal' }, { l: 'Training', i: 'users' }, { l: 'Gauges', i: 'cog', b: '6', bt: 'amber' }] },
  { title: 'Supply', items: [{ l: 'Suppliers', i: 'building' }, { l: 'Receiving inspection', i: 'inbox' }] },
  { title: 'Insights', items: [{ l: 'Reports', i: 'chart' }] },
];
const qmsSide = <SidePlan label="CAPA closed on time" value="78%" p={0.78} note="Last 12 months · 32 of 41 closed by due date" />;

function QmsNcr() {
  const rows: [string, string, string, string, string, string, Tone, string, Tone, string, string, Tone][] = [
    ['NCR-0418', 'Bore diameter over tolerance', 'Housing HS-4410 · lot 2291', 'In process', '64', 'Rework', 'blue', 'DK', 'blue', '2 d', 'Open', 'amber'],
    ['NCR-0417', 'Surface porosity on castings', 'Casting CB-1200 · Alder Foundry', 'Incoming', '120', 'Return to supplier', 'violet', 'MS', 'green', '3 d', 'Open', 'amber'],
    ['NCR-0416', 'Thread gauge fails no-go', 'Fitting FT-0832 · lot 2284', 'Final', '18', 'Scrap', 'red', 'DK', 'blue', '5 d', 'In review', 'blue'],
    ['NCR-0415', 'Wrong label revision on cartons', 'Kit KT-2050 · order SO-7719', 'Customer', '240', 'Rework', 'blue', 'RP', 'violet', '6 d', 'CAPA opened', 'violet'],
    ['NCR-0414', 'Anodize color out of range', 'Cover CV-3301 · Brightcoat Finishing', 'Incoming', '300', 'Use as is', 'green', 'MS', 'green', '8 d', 'Closed', 'green'],
    ['NCR-0413', 'Burr on cross hole', 'Manifold MF-2207 · lot 2279', 'In process', '42', 'Rework', 'blue', 'TV', 'amber', '9 d', 'Closed', 'green'],
    ['NCR-0412', 'Hardness below specification', 'Shaft SH-1016 · heat lot H-551', 'Final', '36', 'Pending', 'gray', 'DK', 'blue', '11 d', 'On hold', 'red'],
    ['NCR-0411', 'Missing material certificate', 'Bar stock 4140 · Lakeshore Steel', 'Incoming', '1 lot', 'Pending', 'gray', 'MS', 'green', '12 d', 'Open', 'amber'],
    ['NCR-0410', 'Flatness out on sealing face', 'Plate PL-0905 · lot 2266', 'In process', '25', 'Scrap', 'red', 'TV', 'amber', '14 d', 'Closed', 'green'],
  ];
  const grid = 'grid grid-cols-[84px_minmax(0,1fr)_92px_56px_140px_52px_48px_116px] items-center';
  return (
    <Shell app="Quality" org={QMS_ORG} crumb={['Quality', 'Nonconformances']} search="Search records, parts, lots, suppliers" action="New nonconformance" alerts={6}
      nav={mark(qmsNav, 'Nonconformances')} side={qmsSide}>
      <Main title="Nonconformances" sub="23 open · 6 raised this week · 2 lots on hold in the quarantine cage"
        tools={<><Seg items={['Open', 'On hold', 'All']} /><Btn icon="filter">Source: All</Btn><Btn icon="cal">September</Btn></>}>
        <div className="flex gap-3.5">
          <Kpi label="Open nonconformances" value="23" delta="6 new" t="amber" sub="Raised this week · 4 older than 10 days" p={0.46} icon="flag" />
          <Kpi label="Open CAPAs" value="9" delta="2 overdue" t="red" sub="5 in root cause · 4 in action" p={0.3} icon="shield" />
          <Kpi label="First pass yield" value="95.0%" delta="+0.6 pt" sub="11,780 of 12,400 units, September" p={0.95} icon="line" />
          <Kpi label="Supplier rejects" value="750 ppm" delta="36 parts" t="blue" sub="Of 48,000 parts received" p={0.38} icon="inbox" />
        </div>
        <Card className="flex-1" pad={false} title="Register" right={<><Btn icon="filter">Disposition</Btn><span>1 to 9 of 418</span></>}>
          <div className={`${grid} ${head}`}>
            <span>Record</span><span>Nonconformance</span><span>Found at</span><span className="text-right">Qty</span><span className="pl-5">Disposition</span><span>Owner</span><span>Age</span><span>Status</span>
          </div>
          {rows.map(([id, title, part, src, qty, disp, dt, who, wt, age, s, t], i) => (
            <div key={id} className={`sc-pop ${grid} border-t border-line px-4 py-[10px] text-[12.5px] ${i === 3 ? 'bg-accent/[0.07]' : ''}`} style={{ animationDelay: `${i * 45}ms` }}>
              <span className="font-mono text-[11.5px] text-white">{id}</span>
              <span className="min-w-0 pr-3"><span className="block truncate font-medium leading-tight text-white">{title}</span><span className="block truncate text-[10.5px] leading-tight text-dim">{part}</span></span>
              <span className="text-muted">{src}</span>
              <span className="text-right text-white tabular-nums">{qty}</span>
              <span className="pl-5"><Tag t={dt}>{disp}</Tag></span>
              <span><Av i={who} t={wt} s={22} /></span>
              <span className="text-dim tabular-nums">{age}</span>
              <span><Tag t={t} dot>{s}</Tag></span>
            </div>
          ))}
        </Card>
      </Main>
      <Rail>
        <RailTitle right="86 this quarter">By defect type</RailTitle>
        <div className="flex flex-col gap-2.5 rounded-[12px] border border-line bg-raised p-3">
          {([['Dimensional', 38, 'red'], ['Surface finish', 21, 'amber'], ['Labeling and packing', 12, 'violet'], ['Material', 9, 'blue'], ['Other', 6, 'gray']] as [string, number, Tone][]).map(([l, v, t], i) => (
            <div key={l} className="flex items-center gap-2.5 text-[11.5px]">
              <span className="w-[112px] shrink-0 truncate text-muted">{l}</span>
              <Meter p={v / 38} t={t} h={6} delay={i * 70} />
              <span className="w-6 text-right text-white tabular-nums">{v}</span>
            </div>
          ))}
          <div className="border-t border-line pt-2 text-[11px] text-dim">Dimensional and surface finish account for 59 of 86.</div>
        </div>
        <RailTitle right="2 lots">On hold</RailTitle>
        <div className="flex flex-col gap-1.5">
          {([['Shaft SH-1016 · 36 pieces', 'Hardness retest at outside lab, result due Sep 18'], ['Bar stock 4140 · 1 lot', 'Waiting on the mill certificate from the supplier']] as [string, string][]).map(([n, d]) => (
            <div key={n} className="flex items-center gap-2.5 rounded-[10px] border border-line bg-raised px-2.5 py-2">
              <span className="h-8 w-[3px] shrink-0 rounded bg-accent" />
              <span className="min-w-0 flex-1"><span className="block truncate text-[12px] text-white">{n}</span><span className="block truncate text-[10.5px] text-dim">{d}</span></span>
            </div>
          ))}
        </div>
        <RailTitle right="Live">Activity</RailTitle>
        <Feed items={[
          ['amber', 'Raised', '25m', 'Cell 3 raised NCR-0418: 64 housings with the bore over tolerance.', 'Found at in-process check, op 40'],
          ['violet', 'CAPA opened', '2h', 'NCR-0415 escalated to CAPA-0092 after the customer complaint.', 'Owner: Rohan Patel'],
          ['green', 'Closed', '1d', 'NCR-0414 closed. Customer concession attached to the record.', 'Use as is · 300 covers'],
        ]} />
      </Rail>
    </Shell>
  );
}

function QmsCapa() {
  const stages: [string, string, 'done' | 'now' | 'todo'][] = [
    ['Containment', 'Sep 10', 'done'], ['Root cause', 'Sep 15', 'done'], ['Corrective action', 'Due Oct 3', 'now'], ['Verification', 'Due Nov 3', 'todo'], ['Closed', '', 'todo'],
  ];
  const whys = [
    'The packing cell printed revision B labels from a file saved on the local workstation.',
    'The released label template could not be opened from the packing cell printer.',
    'Label templates are kept in a shared folder outside document control.',
    'The document control procedure covers drawings and work instructions, not labels.',
    'Labels became a customer requirement after the procedure was written, and it was not revised.',
  ];
  const actions: [string, string, string, Tone, string, string, string, Tone][] = [
    ['A-1', 'Move label templates into document control with revision approval', 'Corrective', 'red', 'RP', 'Sep 26', 'Done', 'green'],
    ['A-2', 'Packing cell prints only the released revision, pulled by order', 'Corrective', 'red', 'TV', 'Oct 3', 'In progress', 'blue'],
    ['A-3', 'Revise procedure QP-04 to include labels and packaging artwork', 'Preventive', 'violet', 'MS', 'Oct 3', 'In progress', 'blue'],
    ['A-4', 'Train packing operators on the revised procedure', 'Preventive', 'violet', 'DK', 'Oct 10', 'Planned', 'gray'],
    ['A-5', 'Check the label revision on 30 consecutive shipments', 'Verification', 'amber', 'RP', 'Nov 3', 'Planned', 'gray'],
  ];
  const ag = 'grid grid-cols-[44px_minmax(0,1fr)_104px_56px_70px_112px] items-center';
  return (
    <Shell app="Quality" org={QMS_ORG} crumb={['Quality', 'CAPA', 'CAPA-0092']} search="Search records, parts, lots, suppliers" action="Add action" alerts={6}
      nav={mark(qmsNav, 'CAPA')} side={qmsSide}>
      <Main title="CAPA-0092 · Wrong label revision shipped" sub="Kit KT-2050 · opened Sep 10 from NCR-0415 and a customer complaint · owner Rohan Patel"
        tools={<><Tag t="blue" dot>Corrective action</Tag><Btn icon="file">8D report</Btn><Btn icon="note">History</Btn></>}>
        <div className="flex items-center rounded-[14px] border border-line bg-raised px-5 py-3.5">
          {stages.map(([n, d, st], i) => (
            <span key={n} className={`flex items-center ${i < stages.length - 1 ? 'flex-1' : ''}`}>
              <span className={`grid h-[26px] w-[26px] shrink-0 place-items-center rounded-full text-[11.5px] font-medium ${st === 'done' ? 'bg-accent text-white' : st === 'now' ? 'border-2 border-accent text-white' : 'border border-line text-dim'}`}>{st === 'done' ? <Ico n="check" s={13} /> : i + 1}</span>
              <span className="ml-2.5 shrink-0"><span className={`block text-[12.5px] font-medium leading-tight ${st === 'todo' ? 'text-muted' : 'text-white'}`}>{n}</span><span className="block text-[10.5px] leading-tight text-dim">{d || 'After verification'}</span></span>
              {i < stages.length - 1 && <span className={`mx-4 h-px flex-1 ${st === 'done' ? 'bg-accent/60' : 'bg-line'}`} />}
            </span>
          ))}
        </div>
        <div className="flex h-[326px] gap-3.5">
          <Card className="flex-1" title="Problem and containment" right="Step 1">
            <div className="flex h-full flex-col gap-3 text-[12px] leading-[1.45]">
              <div>
                <div className="text-[10.5px] uppercase tracking-[0.08em] text-dim">Problem statement</div>
                <div className="mt-1 text-white">Meridian Pump Works received 240 kits KT-2050 on order SO-7719 with carton labels at revision B. The released revision is C, which changed the torque warning.</div>
              </div>
              <div>
                <div className="text-[10.5px] uppercase tracking-[0.08em] text-dim">Containment</div>
                <div className="mt-1 text-muted">1,150 kits in finished goods placed on hold and checked. 240 kits relabeled at the customer on Sep 11. Every carton label is verified against the order until this CAPA is closed.</div>
              </div>
              <div className="mt-auto grid grid-cols-3 gap-3 border-t border-line pt-3">
                <Fld l="Shipped affected" v="240 kits" />
                <Fld l="Held and checked" v="1,150 kits" />
                <Fld l="Found in stock" v="96 kits" c="text-accent-soft" />
              </div>
            </div>
          </Card>
          <Card className="flex-1" title="Root cause: 5 whys" right="Step 2">
            <div className="flex h-full flex-col gap-[9px]">
              {whys.map((w, i) => (
                <div key={i} className="flex gap-2.5">
                  <span className="mt-px grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full text-[10px] font-medium" style={tint(i === 4 ? 'red' : 'gray', 0.22)}>{i + 1}</span>
                  <span className="text-[12px] leading-[1.4] text-muted">{w}</span>
                </div>
              ))}
              <div className="mt-auto rounded-[9px] border border-accent/30 bg-accent/10 px-3 py-2 text-[12px] text-white">Root cause: label artwork is not a controlled document.</div>
            </div>
          </Card>
        </div>
        <Card className="flex-1" pad={false} title="Actions" right={<span>1 of 5 done · next due Oct 3</span>}>
          <div className={`${ag} ${head}`}>
            <span>No.</span><span>Action</span><span>Type</span><span>Owner</span><span>Due</span><span>Status</span>
          </div>
          {actions.map(([n, a, ty, tt, who, due, s, t]) => (
            <div key={n} className={`${ag} border-t border-line px-4 py-[8px] text-[12.5px]`}>
              <span className="font-mono text-[11.5px] text-dim">{n}</span>
              <span className="truncate pr-3 text-white">{a}</span>
              <span><Tag t={tt}>{ty}</Tag></span>
              <span><Av i={who} t="blue" s={22} /></span>
              <span className="text-muted">{due}</span>
              <span><Tag t={t} dot>{s}</Tag></span>
            </div>
          ))}
        </Card>
      </Main>
      <Rail>
        <RailTitle right={<Tag t="red">Major</Tag>}>Details</RailTitle>
        <div className="rounded-[12px] border border-line bg-raised px-3 py-1">
          <Pair l="Source" v="Customer complaint" />
          <Pair l="Customer" v="Meridian Pump Works" />
          <Pair l="Part" v="Kit KT-2050" />
          <Pair l="Process" v="Packing and labeling" />
          <Pair l="Owner" v="Rohan Patel" />
          <Pair l="Target close" v="Nov 3" />
        </div>
        <RailTitle right="4 records">Linked records</RailTitle>
        <div className="flex flex-col gap-1.5">
          {([['NCR-0415', 'Wrong label revision on cartons', 'flag'], ['CMP-0031', 'Complaint from Meridian Pump Works', 'mail'], ['QP-04 rev F', 'Document control procedure, in revision', 'file'], ['AUD-2026-05', 'Internal audit: document control', 'cal']] as [string, string, string][]).map(([id, d, ic]) => (
            <div key={id} className="flex items-center gap-2.5 rounded-[10px] border border-line bg-raised px-2.5 py-2">
              <span className="grid h-[26px] w-[26px] shrink-0 place-items-center rounded-[7px] bg-white/[0.07] text-dim"><Ico n={ic} s={13} /></span>
              <span className="min-w-0 flex-1"><span className="block font-mono text-[11px] text-white">{id}</span><span className="block truncate text-[10.5px] text-dim">{d}</span></span>
              <Ico n="right" s={13} className="text-dim" />
            </div>
          ))}
        </div>
        <RailTitle right="2 of 3">Approvals</RailTitle>
        <div className="flex flex-col">
          {([['Root cause accepted', 'Maria Sandoval, quality manager', 'Sep 15', 'green'], ['Action plan approved', 'Glenn Abbott, plant manager', 'Sep 16', 'green'], ['Effectiveness verified', 'Maria Sandoval, quality manager', 'Pending', 'gray']] as [string, string, string, Tone][]).map(([n, w, d, t]) => (
            <div key={n} className="flex items-center gap-2.5 border-t border-line py-2 first:border-t-0">
              <span className="grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full" style={tint(t, 0.25)}>{t === 'green' && <Ico n="check" s={11} />}</span>
              <span className="min-w-0 flex-1"><span className="block truncate text-[12px] text-white">{n}</span><span className="block truncate text-[10.5px] text-dim">{w}</span></span>
              <span className="text-[11px] text-dim">{d}</span>
            </div>
          ))}
        </div>
      </Rail>
    </Shell>
  );
}

function QmsAudits() {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const audits: [string, string, Tone, string, number, string, string][] = [
    ['Purchasing and receiving', 'Internal', 'blue', 'DK', 1, 'Closed', '1 minor'],
    ['Machining cells 1 to 4', 'Internal', 'blue', 'TV', 2, 'Closed', '2 minor'],
    ['Alder Foundry', 'Supplier', 'violet', 'MS', 3, 'Closed', '1 major'],
    ['Calibration and gauges', 'Internal', 'blue', 'RP', 4, 'Closed', 'No findings'],
    ['Document control', 'Internal', 'blue', 'DK', 6, 'Findings open', '1 major, 1 minor'],
    ['Meridian Pump Works audit', 'Customer', 'amber', 'MS', 7, 'Report issued', '2 minor'],
    ['Brightcoat Finishing', 'Supplier', 'violet', 'MS', 8, 'In progress', 'On site Sep 17'],
    ['Shipping and packing', 'Internal', 'blue', 'TV', 9, 'Planned', 'Oct 14'],
    ['Management review inputs', 'Internal', 'blue', 'RP', 10, 'Planned', 'Nov 12'],
  ];
  const findings: [string, string, string, string, Tone, string, string, string, Tone][] = [
    ['F-0061', 'Label templates stored outside document control', 'Document control', 'Major', 'red', 'RP', 'Oct 3', 'CAPA-0092', 'violet'],
    ['F-0060', 'Two work instructions at the cell were one revision behind', 'Document control', 'Minor', 'amber', 'DK', 'Sep 30', 'Open', 'amber'],
    ['F-0058', 'Receiving inspection records missing for one lot', 'Meridian Pump Works audit', 'Minor', 'amber', 'MS', 'Sep 26', 'Open', 'amber'],
    ['F-0057', 'Gauge found in use two days past calibration due date', 'Meridian Pump Works audit', 'Minor', 'amber', 'RP', 'Sep 19', 'Overdue', 'red'],
    ['F-0052', 'Foundry did not record pour temperature on three heats', 'Alder Foundry', 'Major', 'red', 'MS', 'Aug 29', 'Closed', 'green'],
  ];
  const fg2 = 'grid grid-cols-[70px_minmax(0,1fr)_190px_76px_52px_64px_112px] items-center';
  const stTone = (s: string): Tone => (s === 'Closed' ? 'green' : s === 'Planned' ? 'gray' : s === 'In progress' ? 'blue' : 'amber');
  return (
    <Shell app="Quality" org={QMS_ORG} crumb={['System', 'Audits']} search="Search audits, findings, documents" action="Plan audit" alerts={6}
      nav={mark(qmsNav, 'Audits')} side={qmsSide}>
      <Main title="Audit program 2026" sub="9 audits planned · 6 completed · 4 findings open, 1 overdue"
        tools={<><Seg items={['Year', 'Quarter']} /><Btn icon="filter">All types</Btn><Btn icon="file">Export plan</Btn></>}>
        <Card className="flex-1" pad={false}>
          <div className="flex h-full flex-col">
            <div className="flex h-[36px] shrink-0 border-b border-line text-[11px] text-dim">
              <span className="flex w-[268px] shrink-0 items-center px-4 uppercase tracking-[0.08em]">Audit</span>
              <span className="flex flex-1">
                {months.map((m, i) => <span key={m} className={`flex flex-1 items-center justify-center border-l border-line ${i === 8 ? 'font-medium text-white' : ''}`}>{m}</span>)}
              </span>
            </div>
            <div className="relative flex min-h-0 flex-1 flex-col">
              <div className="pointer-events-none absolute inset-y-0 left-[268px] right-0 flex">
                {months.map((m, i) => <span key={m} className={`flex-1 border-l border-line ${i === 8 ? 'bg-accent/[0.05]' : ''}`} />)}
              </div>
              {audits.map(([n, type, tt, who, m, st, note], i) => (
                <div key={n} className="relative flex flex-1 items-center border-b border-line last:border-b-0">
                  <span className="flex w-[268px] shrink-0 items-center gap-2.5 px-4">
                    <Av i={who} t={tt} s={24} />
                    <span className="min-w-0 flex-1"><span className="block truncate text-[12.5px] font-medium leading-tight text-white">{n}</span><span className="block text-[10.5px] leading-tight text-dim">{type}</span></span>
                  </span>
                  <span className="relative h-[26px] flex-1">
                    <span className="sc-pop absolute inset-y-0 flex items-center gap-1.5 whitespace-nowrap rounded-[7px] border px-2 text-[11px] font-medium text-white" style={{ left: `calc(${(m / 12) * 100}% + 3px)`, backgroundColor: `${solid[stTone(st)]}33`, borderColor: `${solid[stTone(st)]}88`, animationDelay: `${i * 50}ms`, ...(m > 8 ? { left: 'auto', right: `calc(${((11 - m) / 12) * 100}% + 3px)` } : {}) }}>
                      <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: solid[stTone(st)] }} />
                      {st}
                      <span className="font-normal text-muted">· {note}</span>
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Card>
        <Card pad={false} title="Findings" right={<><Btn icon="filter">Open and recent</Btn><span>5 of 61</span></>}>
          <div className={`${fg2} ${head}`}>
            <span>Finding</span><span>Description</span><span>Audit</span><span>Grade</span><span>Owner</span><span>Due</span><span>Status</span>
          </div>
          {findings.map(([id, d, a, g, gt, who, due, s, t]) => (
            <div key={id} className={`${fg2} border-t border-line px-4 py-[8px] text-[12.5px]`}>
              <span className="font-mono text-[11.5px] text-dim">{id}</span>
              <span className="truncate pr-3 text-white">{d}</span>
              <span className="truncate pr-2 text-muted">{a}</span>
              <span><Tag t={gt}>{g}</Tag></span>
              <span><Av i={who} t="blue" s={22} /></span>
              <span className={t === 'red' ? 'text-accent-soft' : 'text-muted'}>{due}</span>
              <span><Tag t={t} dot>{s}</Tag></span>
            </div>
          ))}
        </Card>
      </Main>
      <Rail>
        <RailTitle right="4 due">Documents for review</RailTitle>
        <div className="flex flex-col gap-1.5">
          {([['QP-04 Document control', 'Rev F in approval · 2 of 3 signed', 'amber'], ['WI-112 Bore inspection, cell 3', 'Periodic review due Sep 30', 'gray'], ['QP-11 Control of nonconforming product', 'Periodic review due Oct 15', 'gray'], ['FM-27 Receiving inspection form', 'Rev C released Sep 12', 'green']] as [string, string, Tone][]).map(([n, d, t]) => (
            <div key={n} className="flex items-center gap-2.5 rounded-[10px] border border-line bg-raised px-2.5 py-2">
              <span className="h-8 w-[3px] shrink-0 rounded" style={{ backgroundColor: solid[t] }} />
              <span className="min-w-0 flex-1"><span className="block truncate text-[12px] text-white">{n}</span><span className="block truncate text-[10.5px] text-dim">{d}</span></span>
            </div>
          ))}
        </div>
        <RailTitle right="Last 12 months">Supplier scorecard</RailTitle>
        <div className="flex flex-col gap-3 rounded-[12px] border border-line bg-raised p-3">
          {([['Lakeshore Steel', '96', 0.96, 'green', '120 ppm · 98% on time'], ['Brightcoat Finishing', '88', 0.88, 'blue', '640 ppm · 93% on time'], ['Kestrel Polymers', '84', 0.84, 'blue', '410 ppm · 89% on time'], ['Alder Foundry', '71', 0.71, 'amber', '2,900 ppm · 91% on time']] as [string, string, number, Tone, string][]).map(([n, v, p, t, d], i) => (
            <div key={n}>
              <div className="flex justify-between text-[11.5px]"><span className="text-white">{n}</span><span className="text-white tabular-nums">{v}</span></div>
              <div className="mt-1.5"><Meter p={p} t={t} h={5} delay={i * 70} /></div>
              <div className="mt-1 text-[10.5px] text-dim">{d}</div>
            </div>
          ))}
        </div>
        <div className="mt-auto flex items-center gap-2.5 rounded-[11px] border border-accent/30 bg-accent/10 p-3 text-[11.5px] text-muted">
          <Ico n="cog" s={16} className="text-accent-soft" />
          <span>6 gauges are due for calibration in the next 14 days.</span>
        </div>
      </Rail>
    </Shell>
  );
}

/* ------------------------------------------------------------------ EHS */

const EHS_ORG = 'Garrison Building Products';
const ehsNav: Nav = [
  { title: 'Safety', items: [{ l: 'Overview', i: 'grid' }, { l: 'Incidents', i: 'flag', b: '7', bt: 'red' }, { l: 'Near misses', i: 'bell', b: '14' }, { l: 'Corrective actions', i: 'checkSq', b: '19', bt: 'amber' }] },
  { title: 'Prevention', items: [{ l: 'Inspections', i: 'search' }, { l: 'Audits', i: 'cal' }, { l: 'Training', i: 'users', b: '13', bt: 'red' }, { l: 'Risk assessments', i: 'shield' }] },
  { title: 'Records', items: [{ l: 'Safety data sheets', i: 'file' }, { l: 'Injury log', i: 'note' }, { l: 'Permits', i: 'layers' }] },
  { title: 'Insights', items: [{ l: 'Reports', i: 'chart' }] },
];
const ehsSide = <SidePlan label="Actions closed on time" value="16 of 19" p={0.84} note="3 overdue · oldest 9 days past due" />;

function EhsIncidents() {
  const rows: [string, string, string, string, Tone, string, string, Tone, string, Tone][] = [
    ['INC-0231', 'Forklift contact with racking upright', 'Tulsa plant · Warehouse aisle 7', 'Near miss', 'blue', 'Sep 16', 'Medium', 'amber', 'Investigating', 'amber'],
    ['INC-0230', 'Laceration to left hand at trim saw', 'Dayton plant · Line 2', 'Recordable', 'red', 'Sep 15', 'High', 'red', 'Investigating', 'amber'],
    ['INC-0229', 'Hydraulic oil spill, about 5 gallons', 'Dayton plant · Press bay', 'Environmental', 'green', 'Sep 12', 'Medium', 'amber', 'Actions open', 'blue'],
    ['INC-0228', 'Slip on wet floor, no injury', 'Reno distribution center · Dock 2', 'Near miss', 'blue', 'Sep 11', 'Low', 'gray', 'Closed', 'green'],
    ['INC-0227', 'Foreign body in eye, flushed on site', 'Tulsa plant · Grinding', 'First aid', 'amber', 'Sep 9', 'Low', 'gray', 'Actions open', 'blue'],
    ['INC-0226', 'Pallet fell from second rack level', 'Reno distribution center · Bay 12', 'Near miss', 'blue', 'Sep 8', 'High', 'red', 'Actions open', 'blue'],
    ['INC-0225', 'Lower back strain lifting a bundle', 'Dayton plant · Shipping', 'Recordable', 'red', 'Sep 4', 'Medium', 'amber', 'In review', 'violet'],
    ['INC-0224', 'Damaged guard found on conveyor 3', 'Tulsa plant · Line 1', 'Hazard report', 'violet', 'Sep 3', 'Medium', 'amber', 'Closed', 'green'],
    ['INC-0223', 'Dock door struck by a backing trailer', 'Reno distribution center · Dock 4', 'Property damage', 'gray', 'Sep 2', 'Low', 'gray', 'Closed', 'green'],
  ];
  const grid = 'grid grid-cols-[82px_minmax(0,1fr)_128px_70px_84px_122px] items-center';
  return (
    <Shell app="EHS" org={EHS_ORG} crumb={['Safety', 'Incidents']} search="Search incidents, actions, people, sites" action="Report incident" alerts={4}
      nav={mark(ehsNav, 'Incidents')} side={ehsSide}>
      <Main title="Incidents and near misses" sub="3 sites · 7 open · last recordable injury 1 day ago at the Dayton plant"
        tools={<><Seg items={['Open', 'This month', 'All']} active={1} /><Btn icon="filter">All sites</Btn><Btn icon="file">Injury log</Btn></>}>
        <div className="flex gap-3.5">
          <Kpi label="Open incidents" value="7" delta="2 investigating" t="amber" sub="5 waiting on corrective actions" p={0.35} icon="flag" />
          <Kpi label="Near misses reported" value="14" delta="+5" sub="This month · 9 in all of August" p={0.7} icon="bell" />
          <Kpi label="Recordable rate" value="2.58" delta="4 cases" t="blue" sub="Year to date · 310,000 hours worked" p={0.52} icon="line" />
          <Kpi label="Actions overdue" value="3" delta="of 19 open" t="red" sub="Oldest is 9 days past due" p={0.16} icon="clock" />
        </div>
        <Card className="flex-1" pad={false} title="Register" right={<><Btn icon="filter">Type: All</Btn><span>1 to 9 of 231</span></>}>
          <div className={`${grid} ${head}`}>
            <span>Record</span><span>What happened</span><span>Type</span><span>Date</span><span>Severity</span><span>Status</span>
          </div>
          {rows.map(([id, title, where, type, tt, date, sev, st, s, t], i) => (
            <div key={id} className={`sc-pop ${grid} border-t border-line px-4 py-[10px] text-[12.5px] ${i === 1 ? 'bg-accent/[0.07]' : ''}`} style={{ animationDelay: `${i * 45}ms` }}>
              <span className="font-mono text-[11.5px] text-white">{id}</span>
              <span className="min-w-0 pr-3"><span className="block truncate font-medium leading-tight text-white">{title}</span><span className="block truncate text-[10.5px] leading-tight text-dim">{where}</span></span>
              <span><Tag t={tt}>{type}</Tag></span>
              <span className="text-muted">{date}</span>
              <span className="flex items-center gap-1.5 text-muted"><span className="h-2 w-2 rounded-full" style={{ backgroundColor: solid[st] }} />{sev}</span>
              <span><Tag t={t} dot>{s}</Tag></span>
            </div>
          ))}
        </Card>
      </Main>
      <Rail>
        <RailTitle right="Year to date">Reports by type</RailTitle>
        <div className="flex flex-col gap-2.5 rounded-[12px] border border-line bg-raised p-3">
          {([['Near miss', 96, 'blue'], ['Hazard report', 61, 'violet'], ['First aid', 22, 'amber'], ['Property damage', 9, 'gray'], ['Environmental', 5, 'green'], ['Recordable', 4, 'red']] as [string, number, Tone][]).map(([l, v, t], i) => (
            <div key={l} className="flex items-center gap-2.5 text-[11.5px]">
              <span className="w-[104px] shrink-0 truncate text-muted">{l}</span>
              <Meter p={v / 96} t={t} h={6} delay={i * 70} />
              <span className="w-6 text-right text-white tabular-nums">{v}</span>
            </div>
          ))}
        </div>
        <RailTitle right="3 sites">Open by site</RailTitle>
        <div className="flex flex-col">
          {([['Dayton plant', '3 open · 1 recordable under investigation', '3'], ['Tulsa plant', '2 open · 1 near miss under investigation', '2'], ['Reno distribution center', '2 open · racking actions in progress', '2']] as [string, string, string][]).map(([n, d, v]) => (
            <div key={n} className="flex items-center gap-2.5 border-t border-line py-2 first:border-t-0">
              <Ico n="building" s={15} className="text-dim" />
              <span className="min-w-0 flex-1"><span className="block truncate text-[12px] text-white">{n}</span><span className="block truncate text-[10.5px] text-dim">{d}</span></span>
              <span className="text-[13px] text-white tabular-nums">{v}</span>
            </div>
          ))}
        </div>
        <RailTitle right="Live">Activity</RailTitle>
        <Feed items={[
          ['blue', 'Near miss reported', '40m', 'An operator reported forklift contact with a rack upright from a phone.', 'INC-0231 · 2 photos attached'],
          ['red', 'Investigation started', '1d', 'Nadia Farouk assigned as lead for the trim saw laceration.', 'INC-0230 · due Sep 22'],
          ['green', 'Action closed', '2d', 'Spill kit restocked and added to the weekly press bay inspection.', 'INC-0229 · action 2 of 3'],
        ]} />
      </Rail>
    </Shell>
  );
}

function EhsInvestigation() {
  const events: [string, string][] = [
    ['2:31 PM', 'Trim saw on line 2 jammed on an offcut. The operator stopped the feed conveyor.'],
    ['2:38 PM', 'The operator opened the side guard to clear the offcut. The blade was coasting down.'],
    ['2:40 PM', 'Left hand contacted the blade. A coworker pressed the emergency stop.'],
    ['2:52 PM', 'First aid given on site. Supervisor filed the report and drove the employee to the clinic.'],
  ];
  const causes: [string, string, Tone][] = [
    ['Equipment', 'The side guard has no interlock and opens while the blade is still turning.', 'red'],
    ['Procedure', 'The jam clearing instruction does not state a wait time or an energy isolation step.', 'amber'],
    ['Training', 'Two of five line 2 operators have an expired lockout/tagout refresher.', 'violet'],
  ];
  const actions: [string, string, string, string, string, Tone][] = [
    ['CA-0412', 'Fit an interlocked guard with a blade brake on the line 2 trim saw', 'Maintenance', 'Oct 10', 'In progress', 'blue'],
    ['CA-0413', 'Rewrite the jam clearing instruction with isolation steps', 'Production', 'Sep 26', 'In progress', 'blue'],
    ['CA-0414', 'Complete the lockout/tagout refresher for all line 2 operators', 'Training', 'Sep 30', 'Planned', 'gray'],
    ['CA-0415', 'Inspect guards on the trim saws at Tulsa for the same condition', 'EHS', 'Sep 19', 'Done', 'green'],
  ];
  const ag = 'grid grid-cols-[76px_minmax(0,1fr)_110px_70px_112px] items-center';
  return (
    <Shell app="EHS" org={EHS_ORG} crumb={['Safety', 'Incidents', 'INC-0230']} search="Search incidents, actions, people, sites" action="Add action" alerts={4}
      nav={mark(ehsNav, 'Incidents')} side={ehsSide}>
      <Main title="INC-0230 · Laceration at trim saw" sub="Dayton plant · Line 2 · occurred Sep 15, 2:40 PM · reported 12 minutes later by the shift supervisor"
        tools={<><Tag t="amber" dot>Investigating</Tag><Btn icon="file">Report</Btn><Btn icon="note">History</Btn></>}>
        <div className="grid grid-cols-5 gap-4 rounded-[14px] border border-line bg-raised px-4 py-3.5">
          <Fld l="Type" v="Injury, recordable" />
          <Fld l="Severity" v="High" c="text-accent-soft" />
          <Fld l="Lead investigator" v="Nadia Farouk" />
          <Fld l="Investigation due" v="Sep 22" />
          <Fld l="Task at the time" v="Clearing a jam" />
        </div>
        <div className="flex h-[322px] gap-3.5">
          <Card className="flex-[1.1]" title="Sequence of events" right="From 3 statements">
            <div className="flex h-full flex-col">
              {events.map(([t, d], i) => (
                <div key={t} className="flex gap-3">
                  <span className="w-[54px] shrink-0 pt-px text-right font-mono text-[11px] text-dim">{t}</span>
                  <span className="mt-[5px] flex flex-col items-center gap-1">
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: solid[i === 2 ? 'red' : 'gray'] }} />
                    {i < events.length - 1 && <span className="w-px flex-1 bg-white/10" />}
                  </span>
                  <span className={`flex-1 pb-3 text-[12px] leading-[1.4] ${i === 2 ? 'text-white' : 'text-muted'}`}>{d}</span>
                </div>
              ))}
              <div className="mt-auto flex items-center gap-2 border-t border-line pt-3 text-[11.5px] text-dim">
                <Ico n="file" s={14} /><span>6 photos</span><span>·</span><span>3 witness statements</span><span>·</span><span>1 clinic note, restricted access</span>
              </div>
            </div>
          </Card>
          <Card className="flex-1" title="Causes" right="Root cause analysis">
            <div className="flex h-full flex-col gap-2.5">
              {causes.map(([k, d, t]) => (
                <div key={k} className="flex items-start gap-2.5">
                  <span className="w-[82px] shrink-0"><Tag t={t}>{k}</Tag></span>
                  <span className="text-[12px] leading-[1.4] text-muted">{d}</span>
                </div>
              ))}
              <div className="mt-auto rounded-[9px] border border-accent/30 bg-accent/10 px-3 py-2 text-[12px] leading-[1.4] text-white">Root cause: the guard design lets an operator reach the blade before it has stopped.</div>
            </div>
          </Card>
        </div>
        <Card className="flex-1" pad={false} title="Corrective actions" right={<span>1 of 4 done · next due Sep 26</span>}>
          <div className={`${ag} ${head}`}>
            <span>Action</span><span>Description</span><span>Owner</span><span>Due</span><span>Status</span>
          </div>
          {actions.map(([id, d, o, due, s, t]) => (
            <div key={id} className={`${ag} border-t border-line px-4 py-[9px] text-[12.5px]`}>
              <span className="font-mono text-[11.5px] text-dim">{id}</span>
              <span className="truncate pr-3 text-white">{d}</span>
              <span className="text-muted">{o}</span>
              <span className="text-muted">{due}</span>
              <span><Tag t={t} dot>{s}</Tag></span>
            </div>
          ))}
        </Card>
      </Main>
      <Rail>
        <RailTitle right={<Tag t="red">Recordable</Tag>}>Classification</RailTitle>
        <div className="rounded-[12px] border border-line bg-raised px-3 py-1">
          <Pair l="Outcome" v="Medical treatment" />
          <Pair l="Injury" v="Laceration, left hand" />
          <Pair l="Days away from work" v="0" />
          <Pair l="Days on restricted work" v="3" />
          <Pair l="Injury log entry" v={<Tag t="amber">Draft, case 04</Tag>} />
          <Pair l="Reviewed by" v="EHS manager, pending" />
        </div>
        <RailTitle right="4 people">People</RailTitle>
        <div className="flex flex-col gap-1.5">
          {([['Employee 4471', 'Injured person · saw operator, 3 years', 'E', 'red'], ['Luis Herrera', 'Witness · line 2 operator', 'LH', 'blue'], ['Carol Whitlock', 'Shift supervisor · reported', 'CW', 'amber'], ['Nadia Farouk', 'Lead investigator · EHS', 'NF', 'green']] as [string, string, string, Tone][]).map(([n, d, i, t]) => (
            <div key={n} className="flex items-center gap-2.5 rounded-[10px] border border-line bg-raised px-2.5 py-[7px]">
              <Av i={i} t={t} s={24} />
              <span className="min-w-0 flex-1"><span className="block truncate text-[12px] text-white">{n}</span><span className="block truncate text-[10.5px] text-dim">{d}</span></span>
            </div>
          ))}
        </div>
        <RailTitle right="Access">Privacy</RailTitle>
        <div className="flex items-start gap-2.5 rounded-[11px] border border-line bg-raised p-3 text-[11.5px] leading-[1.4] text-muted">
          <Ico n="shield" s={16} className="mt-px text-accent-soft" />
          <span>Medical notes and the name of the injured person are visible to EHS and HR only. Other roles see the employee number.</span>
        </div>
        <div className="mt-auto flex items-center gap-2.5 rounded-[11px] border border-accent/30 bg-accent/10 p-3 text-[11.5px] text-muted">
          <Ico n="clock" s={16} className="text-accent-soft" />
          <span>Investigation due in 6 days. 2 sections still to complete.</span>
        </div>
      </Rail>
    </Shell>
  );
}

type Cell = [string, 'ok' | 'soon' | 'exp' | 'na'];

function EhsTraining() {
  const courses = ['Forklift', 'Lockout/tagout', 'Hazard comm.', 'Hearing', 'First aid', 'Fire ext.', 'Fall protect.'];
  const ok = (d: string): Cell => [d, 'ok'];
  const soon = (d: string): Cell => [d, 'soon'];
  const exp: Cell = ['Expired', 'exp'];
  const na: Cell = ['', 'na'];
  const people: [string, string, string, Tone, Cell[]][] = [
    ['Luis Herrera', 'Saw operator · Line 2', 'LH', 'blue', [na, exp, ok('Mar 2027'), ok('Jun 2027'), na, ok('Jan 2027'), na]],
    ['Dana Whitaker', 'Saw operator · Line 2', 'DW', 'violet', [na, exp, ok('Mar 2027'), ok('Jun 2027'), ok('Nov 2027'), ok('Jan 2027'), na]],
    ['Marcus Bell', 'Forklift operator · Shipping', 'MB', 'amber', [soon('Oct 4'), na, ok('Mar 2027'), ok('Jun 2027'), na, ok('Jan 2027'), na]],
    ['Priya Raman', 'Maintenance technician', 'PR', 'green', [ok('Feb 2028'), ok('May 2027'), ok('Mar 2027'), ok('Jun 2027'), soon('Oct 12'), ok('Jan 2027'), ok('Aug 2027')]],
    ['Tom Kowalski', 'Press operator · Press bay', 'TK', 'red', [na, ok('May 2027'), soon('Sep 30'), ok('Jun 2027'), na, ok('Jan 2027'), na]],
    ['Angela Ruiz', 'Line lead · Line 2', 'AR', 'blue', [ok('Jul 2028'), ok('Apr 2027'), ok('Mar 2027'), ok('Jun 2027'), ok('Nov 2027'), ok('Jan 2027'), na]],
    ['Ben Okafor', 'Maintenance technician', 'BO', 'violet', [ok('Feb 2028'), ok('May 2027'), ok('Mar 2027'), exp, na, ok('Jan 2027'), soon('Oct 9')]],
    ['Carol Whitlock', 'Shift supervisor', 'CW', 'amber', [na, ok('Apr 2027'), ok('Mar 2027'), ok('Jun 2027'), ok('Nov 2027'), ok('Jan 2027'), na]],
    ['Jared Stone', 'Shipping clerk', 'JS', 'green', [ok('Dec 2027'), na, ok('Mar 2027'), na, na, soon('Oct 1'), na]],
  ];
  const grid = 'grid grid-cols-[minmax(0,1fr)_repeat(7,88px)] items-center';
  const tone: Record<string, Tone> = { ok: 'green', soon: 'amber', exp: 'red' };
  return (
    <Shell app="EHS" org={EHS_ORG} crumb={['Prevention', 'Training']} search="Search people, courses, inspections" action="Assign training" alerts={4}
      nav={mark(ehsNav, 'Training')} side={ehsSide}>
      <Main title="Training matrix" sub="Dayton plant · 62 people · 443 required assignments by job role"
        tools={<><Seg items={['Dayton', 'Tulsa', 'Reno']} /><Btn icon="filter">Role: All</Btn><Btn icon="file">Export</Btn></>}>
        <div className="flex gap-3.5">
          <Kpi label="Training current" value="97%" delta="430 of 443" sub="Required assignments that are valid" p={0.97} icon="users" />
          <Kpi label="Expiring in 30 days" value="18" delta="5 this week" t="amber" sub="Sessions booked for 11" p={0.4} icon="clock" />
          <Kpi label="Expired" value="13" delta="2 on line 2" t="red" sub="Supervisors notified weekly" p={0.2} icon="flag" />
          <Kpi label="Inspections this month" value="22 of 28" delta="79%" t="blue" sub="6 still scheduled · none missed" p={0.79} icon="search" />
        </div>
        <Card className="flex-1" pad={false} title="Required training by person" right={<>{([['Current', 'green'], ['Expiring', 'amber'], ['Expired', 'red']] as [string, Tone][]).map(([l, t]) => <span key={l} className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-[3px]" style={{ backgroundColor: solid[t] }} />{l}</span>)}<span>1 to 9 of 62</span></>}>
          <div className={`${grid} ${head}`}>
            <span>Person</span>
            {courses.map((c) => <span key={c} className="text-center normal-case tracking-normal">{c}</span>)}
          </div>
          {people.map(([n, role, ini, t, cells], i) => (
            <div key={n} className={`sc-pop ${grid} border-t border-line px-4 py-[9px] text-[12.5px]`} style={{ animationDelay: `${i * 45}ms` }}>
              <span className="flex min-w-0 items-center gap-2.5 pr-2"><Av i={ini} t={t} s={26} /><span className="min-w-0"><span className="block truncate font-medium leading-tight text-white">{n}</span><span className="block truncate text-[10.5px] leading-tight text-dim">{role}</span></span></span>
              {cells.map(([d, st], k) => (
                <span key={k} className="flex justify-center">
                  {st === 'na'
                    ? <span className="h-[3px] w-3 rounded bg-white/10" />
                    : <span className="w-[76px] rounded-[6px] text-center text-[11px] font-medium leading-[22px]" style={tint(tone[st], st === 'ok' ? 0.1 : 0.2)}>{d}</span>}
                </span>
              ))}
            </div>
          ))}
        </Card>
      </Main>
      <Rail>
        <RailTitle right="Week 38">Inspections this week</RailTitle>
        <div className="flex flex-col gap-1.5">
          {([['Press bay weekly walk', 'Mon · 24 of 24 items · 1 finding', 'Done', 'green'], ['Forklift pre-shift checks', 'Daily · 18 of 20 trucks checked today', 'Today', 'blue'], ['Fire extinguishers, monthly', 'Wed · 46 units · Dayton plant', 'Due', 'amber'], ['Eyewash stations', 'Thu · 9 stations · weekly flush', 'Due', 'amber'], ['Racking inspection, Reno', 'Fri · follows INC-0226', 'Planned', 'gray']] as [string, string, string, Tone][]).map(([n, d, s, t]) => (
            <div key={n} className="flex items-center gap-2.5 rounded-[10px] border border-line bg-raised px-2.5 py-2">
              <span className="h-8 w-[3px] shrink-0 rounded" style={{ backgroundColor: solid[t] }} />
              <span className="min-w-0 flex-1"><span className="block truncate text-[12px] text-white">{n}</span><span className="block truncate text-[10.5px] text-dim">{d}</span></span>
              <Tag t={t}>{s}</Tag>
            </div>
          ))}
        </div>
        <RailTitle right="312 on file">Safety data sheets</RailTitle>
        <div className="flex flex-col">
          {([['Zinc primer ZP-40', 'New revision received Sep 9', 'Review', 'amber'], ['Hydraulic oil ISO 46', 'Current · press bay binder and tablet', 'Current', 'green'], ['Cutting fluid CF-12', 'Requested from supplier Sep 2', 'Missing', 'red']] as [string, string, string, Tone][]).map(([n, d, s, t]) => (
            <div key={n} className="flex items-center gap-2.5 border-t border-line py-2 first:border-t-0">
              <Ico n="file" s={15} className="text-dim" />
              <span className="min-w-0 flex-1"><span className="block truncate text-[12px] text-white">{n}</span><span className="block truncate text-[10.5px] text-dim">{d}</span></span>
              <Tag t={t}>{s}</Tag>
            </div>
          ))}
        </div>
        <RailTitle right="Next 14 days">Sessions booked</RailTitle>
        <div className="flex flex-col gap-1.5">
          {([['Lockout/tagout refresher', 'Sep 24, 7:00 AM · 8 seats · line 2 first'], ['Forklift recertification', 'Oct 2, 1:00 PM · 5 seats · practical test']] as [string, string][]).map(([n, d]) => (
            <div key={n} className="flex items-center gap-2.5 rounded-[10px] border border-line bg-raised px-2.5 py-2">
              <span className="grid h-[26px] w-[26px] shrink-0 place-items-center rounded-[7px] bg-white/[0.07] text-dim"><Ico n="cal" s={13} /></span>
              <span className="min-w-0 flex-1"><span className="block truncate text-[12px] text-white">{n}</span><span className="block truncate text-[10.5px] text-dim">{d}</span></span>
            </div>
          ))}
        </div>
      </Rail>
    </Shell>
  );
}

export const industryScreensC: Record<string, { Screen: ComponentType; caption: string }> = {
  'manufacturing-erp': { Screen: MfgOrders, caption: 'The production order list, with the current operation, progress, due date and status of each order, next to material shortages and work center load.' },
  'manufacturing-erp-order': { Screen: MfgOrder, caption: 'One production order, with its routing operations, component requirements and the standard and actual cost to date.' },
  'manufacturing-erp-planning': { Screen: MfgMrp, caption: 'The material requirements view, with projected stock by week for each item and the purchase and production orders the planning run suggests.' },
  'quality-management-software': { Screen: QmsNcr, caption: 'The nonconformance register, with where each problem was found, the quantity affected, the disposition and the status.' },
  'quality-management-software-capa': { Screen: QmsCapa, caption: 'A corrective and preventive action record, with its stages, the problem and containment, the root cause analysis and the action list.' },
  'quality-management-software-audits': { Screen: QmsAudits, caption: 'The audit program for the year, with the findings from each audit, documents due for review and a supplier scorecard.' },
  'ehs-software': { Screen: EhsIncidents, caption: 'The incident and near-miss register across three sites, with type, severity and status, and the count of reports by type.' },
  'ehs-software-investigation': { Screen: EhsInvestigation, caption: 'An incident investigation, with the sequence of events, the causes, the corrective actions and the classification of the case.' },
  'ehs-software-training': { Screen: EhsTraining, caption: 'The training matrix for one plant, showing which required courses are current, expiring or expired for each person, next to the inspections due this week.' },
};
