/**
 * Product screens for the solution pages: client portal, workflow
 * automation, integration monitor and an operations assistant. Same fixed
 * 1440 x 900 design size and helpers as components/screens.tsx. All names,
 * companies and figures are fictional sample data.
 */
import { Shell, Main, Rail, RailTitle, Feed, SidePlan, Card, Kpi, Tag, Meter, Av, Btn, Seg, Ico, tint, fg, solid, type Tone } from './screens';

function IcoBox({ n, t = 'gray', s = 26 }: { n: string; t?: Tone; s?: number }) {
  return (
    <span className="grid shrink-0 place-items-center rounded-[8px]" style={{ ...tint(t, 0.16), width: s, height: s }}>
      <Ico n={n} s={Math.round(s * 0.56)} />
    </span>
  );
}

function Spark({ s = 14 }: { s?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={s} height={s} fill="currentColor" className="shrink-0" aria-hidden>
      <path d="M11 2l2 6.5L19.5 11 13 13l-2 6.5L9 13l-6.5-2L9 8.5zM19 15l.9 2.6 2.6.9-2.6.9L19 22l-.9-2.6-2.6-.9 2.6-.9z" />
    </svg>
  );
}

/* --------------------------------------------------------------- Portal */

export function Portal() {
  const steps = ['Placed', 'Confirmed', 'Packed', 'Shipped', 'Delivered'];
  const orders: [string, string, string, string, number, string, string, Tone, string][] = [
    ['SO-48236', 'Aug 11', 'Bread flour, 50 lb × 40', '3 more items · PO 7748', 1, '$2,184.60', 'Confirmed', 'blue', 'Arrives Thu, Aug 14'],
    ['SO-48229', 'Aug 08', 'Pastry boxes, 10 in × 600', '2 more items · PO 7745', 3, '$1,326.00', 'On the truck', 'amber', 'Today by 2:00 PM'],
    ['SO-48211', 'Aug 05', 'Unsalted butter, 36 lb × 12', '5 more items · PO 7741', 4, '$3,048.25', 'Delivered short', 'red', 'Aug 07 · 4 cases short'],
    ['SO-48190', 'Jul 29', 'Cane sugar, 50 lb × 20', '4 more items · PO 7736', 4, '$1,853.75', 'Delivered', 'green', 'Aug 01 · signed'],
  ];
  const invoices: [string, string, string, string, string, Tone][] = [
    ['INV-20958', 'SO-48236', 'Sep 10', '$2,184.60', 'Open', 'amber'],
    ['INV-20944', 'SO-48229', 'Sep 07', '$1,326.00', 'Open', 'amber'],
    ['INV-20931', 'SO-48211', 'Sep 04', '$3,048.25', 'Disputed', 'red'],
    ['INV-20902', 'SO-48190', 'Aug 28', '$1,853.75', 'Open', 'amber'],
    ['INV-20877', 'SO-48162', 'Aug 21', '$2,406.10', 'Paid', 'green'],
    ['INV-20851', 'SO-48137', 'Aug 14', '$1,977.40', 'Paid', 'green'],
  ];
  const docs: [string, string, string, Tone][] = [
    ['Price list, Q3 2026', 'PDF · 412 KB · updated Aug 01', 'Pricing', 'blue'],
    ['Supply agreement 2026', 'PDF · signed Jan 12', 'Contract', 'violet'],
    ['Delivery receipt, SO-48211', 'PDF · signed by R. Alvarez', 'Delivery', 'amber'],
    ['Allergen statements', '14 files · updated Jul 22', 'Compliance', 'green'],
    ['Product spec sheets', '38 files · updated Aug 06', 'Catalog', 'blue'],
    ['Statement of account, July', 'PDF · 96 KB · Aug 01', 'Statement', 'gray'],
  ];
  const chat: [boolean, string, string][] = [
    [false, '9:14 AM', 'Morning Laura. The 4 butter cases missing from SO-48211 ship on today\'s truck with SO-48229.'],
    [true, '9:20 AM', 'Thanks. Will the invoice be corrected or credited?'],
    [false, '9:26 AM', 'A credit memo for $508.00 is in review. It will show on INV-20931 by tomorrow.'],
    [true, '9:31 AM', 'Great. Please add 10 sleeves of pastry boxes to Thursday\'s order.'],
  ];
  return (
    <Shell app="Customer portal" org="Harlow Supply Co." crumb={['Alder Street Bakery', 'Overview']} search="Search orders, invoices, documents" action="New order" alerts={2}
      nav={[
        { title: 'My account', items: [{ l: 'Overview', i: 'grid', on: true }, { l: 'Orders', i: 'box', b: '3' }, { l: 'Invoices', i: 'file', b: '4', bt: 'amber' }, { l: 'Documents', i: 'layers', b: '62' }] },
        { title: 'Help and settings', items: [{ l: 'Support', i: 'help', b: '1', bt: 'red' }, { l: 'Account', i: 'cog' }] },
      ]}
      side={<SidePlan label="Credit used" value="$8,412 / $20,000" p={0.42} note="Net 30 terms · $11,587 available" />}>
      <Main title="Good morning, Laura" sub="Alder Street Bakery · account HF-20418 · 2 delivery locations"
        tools={<><Btn icon="swap">Reorder last order</Btn><Btn icon="cal">Last 90 days</Btn><Btn icon="file">Statement</Btn></>}>
        <div className="flex gap-3.5">
          <div className="flex-1 rounded-[14px] border border-line bg-raised px-4 py-3.5">
            <div className="flex items-center justify-between text-[12.5px] text-muted">Open orders<Ico n="box" s={15} className="text-dim" /></div>
            <div className="mt-1.5 flex items-baseline gap-2">
              <span className="text-[26px] font-light leading-none tracking-tight text-white tabular-nums">3</span>
              <Tag t="red">1 needs attention</Tag>
            </div>
            <div className="mt-3 flex gap-1.5">
              {([['Confirmed', 'blue'], ['On the truck', 'amber'], ['Short', 'red']] as [string, Tone][]).map(([l, t]) => <Tag key={l} t={t} dot>{l}</Tag>)}
            </div>
            <div className="mt-2 text-[11.5px] text-dim">$6,558.85 in open orders · 14 lines</div>
          </div>
          <div className="flex-1 rounded-[14px] border border-line bg-raised px-4 py-3.5">
            <div className="flex items-center justify-between text-[12.5px] text-muted">Balance due<Ico n="wallet" s={15} className="text-dim" /></div>
            <div className="mt-1.5 flex items-baseline gap-2">
              <span className="text-[26px] font-light leading-none tracking-tight text-white tabular-nums">$8,412.60</span>
              <Tag t="amber">4 invoices</Tag>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <span className="flex h-[26px] items-center gap-1.5 rounded-full bg-accent px-3 text-[11.5px] font-medium text-white"><Ico n="dollar" s={12} />Pay balance</span>
              <span className="flex h-[26px] items-center rounded-full border border-line px-3 text-[11.5px] text-muted">Bank account · 4471</span>
            </div>
            <div className="mt-2 text-[11.5px] text-dim">Next due Aug 28 · nothing overdue</div>
          </div>
          <div className="flex-1 rounded-[14px] border border-line bg-raised px-4 py-3.5">
            <div className="flex items-center justify-between text-[12.5px] text-muted">Next delivery<Ico n="truck" s={15} className="text-dim" /></div>
            <div className="mt-1.5 flex items-baseline gap-2">
              <span className="whitespace-nowrap text-[26px] font-light leading-none tracking-tight text-white">Today, 2:00 PM</span>
              <Tag t="green">On time</Tag>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <Meter p={0.72} t="amber" h={5} />
              <span className="whitespace-nowrap text-[11px] text-muted">3 stops away</span>
            </div>
            <div className="mt-2 text-[11.5px] text-dim">SO-48229 · Truck 12 · 118 Alder St dock</div>
          </div>
        </div>
        <Card className="h-[284px] shrink-0" pad={false} title="Recent orders" right={<><Btn icon="filter">Status: All</Btn><span className="text-accent-soft">View all 46</span></>}>
          <div className="flex h-full flex-col">
            {orders.map(([id, date, item, more, cur, total, status, t, eta], i) => (
              <div key={id} className="sc-pop grid min-h-0 flex-1 grid-cols-[92px_minmax(0,1fr)_270px_84px_136px] items-center gap-3 border-t border-line px-4 first:border-t-0" style={{ animationDelay: `${i * 60}ms` }}>
                <span>
                  <span className="block text-[12.5px] font-medium text-white">{id}</span>
                  <span className="block text-[11px] text-dim">Placed {date}</span>
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-[12.5px] text-white">{item}</span>
                  <span className="block truncate text-[11px] text-dim">{more}</span>
                </span>
                <span className="flex">
                  {steps.map((s, k) => {
                    const done = k <= cur;
                    return (
                      <span key={s} className="relative flex flex-1 flex-col items-center">
                        {k > 0 && <span className="absolute right-1/2 top-[5px] h-[2px] w-full" style={{ backgroundColor: done ? solid[t] : 'rgba(255,255,255,0.1)' }} />}
                        <span className="relative h-3 w-3 rounded-full border-2" style={{ backgroundColor: done ? solid[t] : '#10152A', borderColor: done ? solid[t] : 'rgba(255,255,255,0.22)', boxShadow: k === cur ? `0 0 0 3px ${solid[t]}40` : undefined }} />
                        <span className={`mt-1.5 whitespace-nowrap text-[10px] ${k === cur ? 'font-medium text-white' : done ? 'text-muted' : 'text-dim'}`}>{s}</span>
                      </span>
                    );
                  })}
                </span>
                <span className="text-right text-[12.5px] text-white tabular-nums">{total}</span>
                <span className="min-w-0 pl-2">
                  <Tag t={t} dot>{status}</Tag>
                  <span className="mt-1 block truncate text-[10.5px] text-dim">{eta}</span>
                </span>
              </div>
            ))}
          </div>
        </Card>
        <div className="flex min-h-0 flex-1 gap-3.5">
          <Card className="flex-[1.3]" pad={false} title="Invoices" right={<><span>4 open · $8,412.60</span><span className="text-accent-soft">View all</span></>}>
            <div className="flex h-full flex-col">
              <div className="grid h-[30px] shrink-0 grid-cols-[86px_minmax(0,1fr)_62px_90px_100px_38px] items-center px-4 text-[11px] uppercase tracking-[0.08em] text-dim">
                <span>Invoice</span><span>Order</span><span>Due</span><span className="text-right">Amount</span><span className="pl-4">Status</span><span />
              </div>
              {invoices.map(([n, o, d, amt, s, t]) => (
                <div key={n} className="grid min-h-0 flex-1 grid-cols-[86px_minmax(0,1fr)_62px_90px_100px_38px] items-center border-t border-line px-4 text-[12.5px]">
                  <span className="font-medium text-white">{n}</span>
                  <span className="truncate text-muted">{o}</span>
                  <span className="text-dim">{d}</span>
                  <span className="text-right text-white tabular-nums">{amt}</span>
                  <span className="pl-4"><Tag t={t} dot>{s}</Tag></span>
                  <span className={`text-right text-[11.5px] ${t === 'amber' ? 'font-medium text-accent-soft' : 'text-dim'}`}>{t === 'amber' ? 'Pay' : 'PDF'}</span>
                </div>
              ))}
            </div>
          </Card>
          <Card className="flex-1" pad={false} title="Shared documents" right={<span className="text-accent-soft">All 62</span>}>
            <div className="flex h-full flex-col">
              {docs.map(([n, m, k, t]) => (
                <div key={n} className="flex min-h-0 flex-1 items-center gap-2.5 border-t border-line px-4 first:border-t-0">
                  <IcoBox n="file" t={t} s={26} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[12.5px] text-white">{n}</span>
                    <span className="block truncate text-[10.5px] text-dim">{m}</span>
                  </span>
                  <Tag t={t}>{k}</Tag>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </Main>
      <Rail>
        <div className="flex items-center gap-2.5 rounded-[12px] border border-line bg-raised p-3">
          <span className="relative">
            <Av i="DO" t="amber" s={34} />
            <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#10152A] bg-[#34D399]" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[12.5px] font-medium text-white">Daniel Ortiz</span>
            <span className="block truncate text-[11px] text-dim">Your account manager</span>
          </span>
          <span className="grid h-[28px] w-[28px] place-items-center rounded-full border border-line text-muted"><Ico n="phone" s={13} /></span>
          <span className="grid h-[28px] w-[28px] place-items-center rounded-full border border-line text-muted"><Ico n="mail" s={13} /></span>
        </div>
        <RailTitle right="Replies in about 10 min">Messages</RailTitle>
        <div className="flex flex-col gap-2.5">
          {chat.map(([me, when, text], i) => (
            <div key={when} className={`sc-pop flex flex-col ${me ? 'items-end' : 'items-start'}`} style={{ animationDelay: `${200 + i * 80}ms` }}>
              <span className={`max-w-[232px] rounded-[12px] px-3 py-2 text-[12px] leading-[1.45] ${me ? 'rounded-br-[4px] bg-accent/20 text-white' : 'rounded-bl-[4px] border border-line bg-raised text-muted'}`}>{text}</span>
              <span className="mt-1 text-[10.5px] text-dim">{me ? 'You' : 'Daniel'} · {when}</span>
            </div>
          ))}
        </div>
        <div className="flex h-[36px] shrink-0 items-center gap-2 rounded-full border border-line bg-base/70 pl-3.5 pr-1 text-[12px] text-dim">
          <span className="flex-1">Write a message</span>
          <span className="grid h-[28px] w-[28px] place-items-center rounded-full bg-accent text-white"><Ico n="up" s={14} /></span>
        </div>
        <RailTitle right="1 open">Support request</RailTitle>
        <div className="rounded-[12px] border border-line bg-raised p-3">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] text-dim">SR-2291</span>
            <Tag t="amber" dot>In review</Tag>
          </div>
          <div className="mt-1 text-[12.5px] font-medium text-white">Short shipment on SO-48211</div>
          <div className="text-[11px] text-dim">Opened Aug 07 · 4 cases of butter missing</div>
          <div className="mt-2.5 flex flex-col border-t border-line pt-2.5">
            {([['Reported by you', 'Aug 07, 8:42 AM', 'green'], ['Warehouse confirmed', 'Aug 08, 10:05 AM', 'green'], ['Credit memo in review', 'Today · $508.00', 'amber'], ['Resolved', 'Expected Aug 13', 'gray']] as [string, string, Tone][]).map(([l, d, t], i, a) => (
              <div key={l} className="flex gap-2.5">
                <span className="flex flex-col items-center pt-[3px]">
                  <span className="grid h-[13px] w-[13px] place-items-center rounded-full text-[#070A16]" style={{ backgroundColor: t === 'gray' ? 'rgba(255,255,255,0.12)' : solid[t] }}>{t === 'green' && <Ico n="check" s={9} />}</span>
                  {i < a.length - 1 && <span className="w-px flex-1 bg-white/10" />}
                </span>
                <span className={`flex min-w-0 flex-1 items-baseline justify-between gap-2 ${i < a.length - 1 ? 'pb-2' : ''}`}>
                  <span className={`truncate text-[12px] ${t === 'gray' ? 'text-dim' : 'text-white'}`}>{l}</span>
                  <span className="whitespace-nowrap text-[10.5px] text-dim">{d}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-auto flex items-center gap-2.5 rounded-[11px] border border-line bg-raised/70 p-3 text-[11.5px] text-muted">
          <Ico n="clock" s={15} className="text-dim" />
          <span>Order by 3:00 PM for next-day delivery.</span>
        </div>
      </Rail>
    </Shell>
  );
}

/* ------------------------------------------------------------- Workflow */

type FlowNode = { x: number; y: number; kind: string; title: string; sub: string; icon: string; t: Tone; count: string; stat: string; on?: boolean };

function FlowBox({ n, i }: { n: FlowNode; i: number }) {
  return (
    <div className={`sc-pop absolute flex h-[104px] w-[168px] flex-col rounded-[12px] border p-2.5 ${n.on ? 'border-accent bg-[#1A1430] shadow-[0_0_0_4px_rgba(225,29,72,0.16)]' : 'border-line bg-raised'}`} style={{ left: n.x, top: n.y, animationDelay: `${i * 70}ms` }}>
      <div className="flex items-center gap-2">
        <IcoBox n={n.icon} t={n.t} s={22} />
        <span className="flex-1 text-[9.5px] font-medium uppercase tracking-[0.12em]" style={{ color: fg[n.t] }}>{n.kind}</span>
        {n.on ? <span className="rounded-full bg-accent px-1.5 text-[9.5px] font-medium leading-[15px] text-white">Selected</span> : <span className="h-1.5 w-1.5 rounded-full bg-[#34D399]" />}
      </div>
      <div className="mt-[5px] truncate text-[12px] font-medium leading-[16px] text-white">{n.title}</div>
      <div className="truncate text-[10.5px] leading-[14px] text-dim">{n.sub}</div>
      <div className="mt-auto flex items-center justify-between">
        <span className="rounded-full px-1.5 text-[10px] font-medium leading-[18px]" style={tint(n.t)}>{n.count}</span>
        <span className="text-[10px] text-dim tabular-nums">{n.stat}</span>
      </div>
    </div>
  );
}

export function Workflow() {
  const nodes: FlowNode[] = [
    { x: 16, y: 50, kind: 'Trigger', title: 'Request form', sub: 'Web form · 9 fields', icon: 'file', t: 'gray', count: '412 started', stat: '30 days' },
    { x: 236, y: 50, kind: 'Approval', title: 'Manager approval', sub: 'Manager of the requester', icon: 'users', t: 'amber', count: '9 waiting', stat: 'avg 2.1 h' },
    { x: 456, y: 50, kind: 'Rule', title: 'Amount rule', sub: 'If amount is over $2,500', icon: 'swap', t: 'violet', count: '2 branches', stat: '42% / 58%' },
    { x: 676, y: 50, kind: 'Approval', title: 'Finance approval', sub: 'Finance team · any 1 of 3', icon: 'wallet', t: 'blue', count: '5 waiting', stat: 'avg 3.2 h', on: true },
    { x: 236, y: 214, kind: 'End', title: 'Rejected', sub: 'Requester is notified', icon: 'flag', t: 'red', count: '18 ended', stat: '4.4%' },
    { x: 456, y: 214, kind: 'Action', title: 'Purchase order created', sub: 'ERP · PO number issued', icon: 'box', t: 'green', count: '371 created', stat: 'avg 4 s' },
    { x: 676, y: 214, kind: 'Action', title: 'Notification', sub: 'Email and in-app message', icon: 'bell', t: 'green', count: '742 sent', stat: '0 failed' },
  ];
  const runs: [string, string, string, string, string, Tone, string, string, Tone, number, string, Tone][] = [
    ['PR-1187', 'Pipe threading machine', 'Marcus Hale · Service', '$4,200.00', 'Finance approval', 'blue', 'Priya Nair', 'PN', 'violet', 0.82, '1h 25m left', 'amber'],
    ['PR-1186', 'Laptop docks, 6 units', 'Emily Carter · Sales', '$1,140.00', 'Manager approval', 'amber', 'Daniel Ortiz', 'DO', 'amber', 0.35, '5h 10m left', 'green'],
    ['PR-1184', 'Forklift battery', 'Tom Keller · Warehouse', '$6,870.00', 'Finance approval', 'blue', 'Grace Lin', 'GL', 'green', 1, 'Overdue 40m', 'red'],
    ['PR-1183', 'Safety harness kits, 8', 'Ana Ribeiro · Service', '$2,960.00', 'Finance approval', 'blue', 'Priya Nair', 'PN', 'violet', 0.5, '4h 00m left', 'green'],
    ['PR-1181', 'Office chairs, 12 units', 'Maya Brooks · Facilities', '$2,280.00', 'Manager approval', 'amber', 'James Whitfield', 'JW', 'red', 0.6, '3h 15m left', 'green'],
    ['PR-1179', 'Label printer ribbons', 'Omar Haddad · Warehouse', '$318.40', 'Manager approval', 'amber', 'Daniel Ortiz', 'DO', 'amber', 0.15, '6h 45m left', 'green'],
  ];
  const wire = 'rgba(255,255,255,0.3)';
  const lbl = 'absolute whitespace-nowrap text-[9.5px]';
  return (
    <Shell app="Automation" org="Northfield Mechanical, Inc." crumb={['Workflows', 'Purchasing', 'Purchase request']} search="Search workflows, instances, people" action="New workflow" alerts={3}
      nav={[
        { title: 'Build', items: [{ l: 'Workflows', i: 'route', on: true, b: '14' }, { l: 'Forms', i: 'file' }, { l: 'Rules', i: 'filter', b: '31' }, { l: 'Templates', i: 'layers' }] },
        { title: 'Run', items: [{ l: 'Instances', i: 'inbox', b: '14' }, { l: 'My approvals', i: 'checkSq', b: '3', bt: 'red' }, { l: 'Schedules', i: 'cal' }, { l: 'Failed runs', i: 'flag', b: '1', bt: 'amber' }] },
        { title: 'Admin', items: [{ l: 'Connections', i: 'swap' }, { l: 'Audit trail', i: 'shield' }, { l: 'Settings', i: 'cog' }] },
      ]}
      side={<SidePlan label="Runs this month" value="1,842 / 5,000" p={0.37} note="14 workflows live · 2 in draft" />}>
      <Main title="Purchase request approval" sub="Version 7 · published Aug 04 by Priya Nair · 14 instances running"
        tools={<><Seg items={['Flow', 'Instances', 'History']} /><Btn icon="clock">Test run</Btn><Btn icon="layers">Version 7</Btn></>}>
        <Card className="shrink-0" pad={false} title="Flow"
          right={<>{([['Trigger', 'gray'], ['Approval', 'amber'], ['Rule', 'violet'], ['Action', 'green']] as [string, Tone][]).map(([l, t]) => <span key={l} className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full" style={{ backgroundColor: solid[t] }} />{l}</span>)}<Btn icon="search">100%</Btn><Btn icon="note">Edit flow</Btn></>}>
          <div className="relative h-[336px] overflow-hidden rounded-b-[14px] bg-base/60">
            <svg width={858} height={336} viewBox="0 0 858 336" className="absolute left-0 top-0" aria-hidden>
              <defs>
                <pattern id="sc-wf-dots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="1" fill="rgba(255,255,255,0.07)" /></pattern>
                <marker id="sc-wf-a" viewBox="0 0 8 8" markerWidth="7" markerHeight="7" refX="7" refY="4" orient="auto"><path d="M0 0.5L7.5 4L0 7.5Z" fill="#8A91AD" /></marker>
                <marker id="sc-wf-b" viewBox="0 0 8 8" markerWidth="7" markerHeight="7" refX="7" refY="4" orient="auto"><path d="M0 0.5L7.5 4L0 7.5Z" fill="#FF5C7A" /></marker>
                <marker id="sc-wf-c" viewBox="0 0 8 8" markerWidth="7" markerHeight="7" refX="7" refY="4" orient="auto"><path d="M0 0.5L7.5 4L0 7.5Z" fill="#E11D48" /></marker>
              </defs>
              <rect width="858" height="336" fill="url(#sc-wf-dots)" />
              <path d="M184 102H235" fill="none" stroke={wire} strokeWidth="1.6" markerEnd="url(#sc-wf-a)" />
              <path d="M404 102H455" fill="none" stroke={wire} strokeWidth="1.6" markerEnd="url(#sc-wf-a)" />
              <path d="M624 102H675" fill="none" stroke="#FF5C7A" strokeWidth="1.8" markerEnd="url(#sc-wf-b)" />
              <path d="M516 154V213" fill="none" stroke={wire} strokeWidth="1.6" markerEnd="url(#sc-wf-a)" />
              <path d="M760 154V176Q760 184 752 184H588Q580 184 580 192V213" fill="none" stroke={wire} strokeWidth="1.6" markerEnd="url(#sc-wf-a)" />
              <path d="M624 266H675" fill="none" stroke={wire} strokeWidth="1.6" markerEnd="url(#sc-wf-a)" />
              <path d="M320 154V213" fill="none" stroke="#E11D48" strokeOpacity="0.8" strokeWidth="1.6" strokeDasharray="4 4" markerEnd="url(#sc-wf-c)" />
            </svg>
            <span className={`${lbl} text-dim`} style={{ left: 184, top: 84, width: 52, textAlign: 'center' }}>Submitted</span>
            <span className={`${lbl} text-dim`} style={{ left: 404, top: 84, width: 52, textAlign: 'center' }}>Approved</span>
            <span className={`${lbl} font-medium text-accent-soft`} style={{ left: 624, top: 84, width: 52, textAlign: 'center' }}>Over</span>
            <span className={`${lbl} text-accent-soft`} style={{ left: 328, top: 176 }}>Rejected · 18</span>
            <span className={`${lbl} text-right text-dim`} style={{ left: 408, top: 176, width: 100 }}>$2,500 or less · 58%</span>
            <span className={`${lbl} text-dim`} style={{ left: 628, top: 166 }}>Approved · 42% of requests</span>
            {nodes.map((n, i) => <FlowBox key={n.title} n={n} i={i} />)}
            <div className="absolute left-[16px] top-[214px] flex h-[104px] w-[204px] flex-col rounded-[12px] border border-dashed border-white/15 p-2.5">
              <div className="flex items-center justify-between text-[10.5px] text-dim"><span className="font-medium uppercase tracking-[0.12em]">Last 30 days</span><Tag t="green">96% in SLA</Tag></div>
              <div className="mt-auto grid grid-cols-3 gap-2 text-[10.5px] text-dim">
                <span><b className="block text-[17px] font-light leading-tight text-white tabular-nums">412</b>Started</span>
                <span><b className="block text-[17px] font-light leading-tight text-white tabular-nums">371</b>Completed</span>
                <span><b className="block text-[17px] font-light leading-tight text-white tabular-nums">1.6 d</b>Median</span>
              </div>
            </div>
          </div>
        </Card>
        <Card className="flex-1" pad={false} title="Running instances" right={<><Tag t="red" dot>1 overdue</Tag><Btn icon="filter">Step: All</Btn><span className="text-accent-soft">View all 14</span></>}>
          <div className="flex h-full flex-col">
            <div className="grid h-[30px] shrink-0 grid-cols-[78px_minmax(0,1fr)_84px_150px_142px_140px] items-center gap-3 px-4 text-[11px] uppercase tracking-[0.08em] text-dim">
              <span>Instance</span><span>Request</span><span className="text-right">Amount</span><span>Current step</span><span>Owner</span><span>SLA timer</span>
            </div>
            {runs.map(([id, what, who, amt, step, st, owner, oi, ot, p, left, lt], i) => (
              <div key={id} className="sc-pop grid min-h-0 flex-1 grid-cols-[78px_minmax(0,1fr)_84px_150px_142px_140px] items-center gap-3 border-t border-line px-4 text-[12.5px]" style={{ animationDelay: `${i * 50}ms` }}>
                <span className="font-medium text-white">{id}</span>
                <span className="min-w-0">
                  <span className="block truncate text-white">{what}</span>
                  <span className="block truncate text-[11px] text-dim">{who}</span>
                </span>
                <span className="text-right text-white tabular-nums">{amt}</span>
                <span><Tag t={st} dot>{step}</Tag></span>
                <span className="flex min-w-0 items-center gap-2"><Av i={oi} t={ot} s={22} /><span className="truncate text-muted">{owner}</span></span>
                <span className="flex items-center gap-2">
                  <Meter p={p} t={lt} delay={i * 60} />
                  <span className="w-[78px] shrink-0 whitespace-nowrap text-right text-[11px] tabular-nums" style={{ color: lt === 'green' ? undefined : fg[lt] }}>{left}</span>
                </span>
              </div>
            ))}
          </div>
        </Card>
      </Main>
      <Rail>
        <RailTitle right="Step 4 of 6">Step configuration</RailTitle>
        <div className="rounded-[12px] border border-line bg-raised">
          <div className="flex items-center gap-2.5 border-b border-line p-3">
            <IcoBox n="wallet" t="blue" s={30} />
            <span className="min-w-0 flex-1">
              <span className="block text-[12.5px] font-medium text-white">Finance approval</span>
              <span className="block text-[11px] text-dim">Approval step · edited Aug 04</span>
            </span>
            <Tag t="green" dot>Live</Tag>
          </div>
          {([['Runs when', 'Amount is over $2,500'], ['Approvers', 'Finance team'], ['Needs', 'Any 1 of 3'], ['SLA', '8 business hours'], ['Escalates to', 'Priya Nair, after 8 h'], ['If rejected', 'Back to requester']] as [string, string][]).map(([k, v]) => (
            <div key={k} className="flex h-[30px] items-center justify-between gap-2 border-b border-line px-3 text-[12px]">
              <span className="whitespace-nowrap text-dim">{k}</span>
              <span className="flex min-w-0 items-center gap-1.5 truncate text-white">
                {k === 'Approvers' && <span className="flex -space-x-1.5"><Av i="PN" t="violet" s={18} /><Av i="GL" t="green" s={18} /><Av i="RA" t="blue" s={18} /></span>}
                {v}
              </span>
            </div>
          ))}
          {([['Allow delegation', true], ['Comment required on reject', true], ['Skip on weekends', false]] as [string, boolean][]).map(([k, on]) => (
            <div key={k} className="flex h-[30px] items-center justify-between border-b border-line px-3 text-[12px] last:border-b-0">
              <span className="text-muted">{k}</span>
              <span className={`flex h-[16px] w-[28px] items-center rounded-full p-[2px] ${on ? 'justify-end bg-accent' : 'bg-white/15'}`}><span className="h-3 w-3 rounded-full bg-white" /></span>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-2">
          {([['5', 'Waiting now'], ['3.2 h', 'Avg decision'], ['94%', 'Approved']] as [string, string][]).map(([v, l]) => (
            <div key={l} className="rounded-[10px] border border-line bg-raised px-2.5 py-2">
              <div className="text-[16px] font-light leading-tight text-white tabular-nums">{v}</div>
              <div className="whitespace-nowrap text-[10.5px] text-dim">{l}</div>
            </div>
          ))}
        </div>
        <RailTitle right="Today">Recent runs</RailTitle>
        <Feed items={[
          ['green', 'Completed', '6m', 'PR-1178 approved by Finance. Purchase order PO-3392 created.', 'Shelving units · $3,640.00 · 5.4 h'],
          ['amber', 'Reminder sent', '25m', 'Second reminder to Grace Lin for the forklift battery.', 'PR-1184 · Finance approval'],
          ['blue', 'Auto-routed', '1h', 'PR-1179 skipped Finance because it is under $2,500.', 'Amount rule · $318.40'],
          ['red', 'Rejected', '2h', 'PR-1175 rejected by Daniel Ortiz: duplicate of PR-1169.', 'Manager approval · 12 min'],
        ]} />
      </Rail>
    </Shell>
  );
}

/* --------------------------------------------------------- Integrations */

export function Integrations() {
  const hours = [310, 284, 262, 231, 198, 164, 120, 86, 62, 44, 38, 1158, 52, 41, 58, 96, 188, 286, 352, 398, 421, 376, 402, 388];
  const errs = [0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 3, 2, 3, 1];
  const ticks = ['3 PM', '6 PM', '9 PM', '12 AM', '3 AM', '6 AM', '9 AM', '12 PM'];
  const conns: [string, string, string, string, Tone, string, string, string, string, number, string, Tone, boolean][] = [
    ['Web store', 'Accounting', 'Orders, customers, refunds · every 5 min', 'box', 'blue', 'One-way', '2 min ago', '1,284', '0.2%', 0.05, 'Healthy', 'green', false],
    ['Warehouse', 'Web store', 'Stock levels, shipments · every 2 min', 'truck', 'amber', 'Two-way', '1 min ago', '2,793', '0.0%', 0, 'Healthy', 'green', true],
    ['CRM', 'Accounting', 'Accounts, contacts, credit terms · 15 min', 'users', 'violet', 'Two-way', '6 min ago', '418', '0.5%', 0.12, 'Healthy', 'green', true],
    ['Bank feed', 'Accounting', 'Transactions, 3 accounts · hourly', 'building', 'green', 'One-way', '42 min ago', '236', '0.0%', 0, 'Healthy', 'green', false],
    ['EDI partner', 'Warehouse', 'Inbound purchase orders · every 10 min', 'swap', 'red', 'One-way', '8 min ago', '164', '4.3%', 0.86, 'Degraded', 'amber', false],
    ['Accounting', 'Web store', 'Price lists, tax rates · nightly at 2:00 AM', 'wallet', 'gray', 'One-way', '2:00 AM', '1,120', '0.0%', 0, 'Scheduled', 'gray', false],
  ];
  const queue: [string, string, string, string, Tone, string][] = [
    ['E-7741', 'Unknown SKU HX-2291-B on line 3', 'EDI partner → Warehouse · PO 60518', 'Needs mapping', 'red', 'Manual fix'],
    ['E-7740', 'Ship-to address failed validation', 'EDI partner → Warehouse · PO 60517', 'Retry 2 of 5', 'amber', 'Next in 4 min'],
    ['E-7738', 'Duplicate customer email', 'CRM → Accounting · C-10482', 'Retry 1 of 5', 'amber', 'Next in 9 min'],
    ['E-7735', 'Tax code missing on refund', 'Web store → Accounting · R-3391', 'Resolved', 'green', '12 min ago'],
  ];
  const map: [string, string, string, boolean][] = [
    ['po_number', 'order.reference', 'Text', true],
    ['buyer_id', 'customer.account', 'Lookup', true],
    ['ship_to.zip', 'address.postal', 'Trim', true],
    ['line.sku', 'item.sku', 'No match', false],
    ['line.qty', 'item.quantity', 'Integer', true],
    ['line.price', 'item.unit_price', 'Decimal', true],
    ['req_date', 'order.due_date', 'Date', true],
  ];
  const cols = 'grid-cols-[minmax(0,1fr)_86px_92px_76px_124px_104px]';
  return (
    <Shell app="Integration hub" org="Larkspur Outfitters, Inc." crumb={['Monitor', 'Overview']} search="Search connections, runs, record IDs" action="New connection" alerts={7}
      nav={[
        { title: 'Monitor', items: [{ l: 'Overview', i: 'grid', on: true }, { l: 'Connections', i: 'swap', b: '6' }, { l: 'Sync runs', i: 'clock' }, { l: 'Error queue', i: 'flag', b: '7', bt: 'red' }] },
        { title: 'Build', items: [{ l: 'Field mappings', i: 'layers' }, { l: 'Schedules', i: 'cal' }, { l: 'Webhooks', i: 'route', b: '9' }, { l: 'API keys', i: 'shield' }] },
        { title: 'Admin', items: [{ l: 'Alerts', i: 'bell', b: '2', bt: 'amber' }, { l: 'Audit trail', i: 'note' }, { l: 'Settings', i: 'cog' }] },
      ]}
      side={<SidePlan label="Uptime, 30 days" value="99.96%" p={0.99} note="1 incident · 17 minutes degraded" />}>
      <Main title="Integration monitor" sub="6 connections · 5 healthy, 1 degraded · last sync 1 minute ago"
        tools={<><Seg items={['24 hours', '7 days', '30 days']} /><Btn icon="filter">All systems</Btn><Btn icon="swap">Sync now</Btn></>}>
        <div className="flex gap-3.5">
          <Kpi label="Records synced today" value="6,015" delta="+9%" sub="vs 5,520 yesterday" p={0.74} icon="swap" />
          <Kpi label="Success rate" value="99.8%" delta="-0.1 pt" t="blue" sub="12 failed of 6,015 records" p={0.998} icon="check" />
          <Kpi label="Average latency" value="1.8 s" delta="-0.4 s" t="amber" sub="p95 at 6.2 s · source to target" p={0.3} icon="clock" />
          <Kpi label="Open errors" value="7" delta="1 manual" t="red" sub="6 retrying · oldest 38 minutes" p={0.28} icon="flag" />
        </div>
        <Card className="flex-1" pad={false} title="Connections" right={<><Tag t="amber" dot>1 degraded</Tag><span className="text-accent-soft">Manage</span></>}>
          <div className="flex h-full flex-col">
            <div className={`grid h-[30px] shrink-0 ${cols} items-center gap-3 px-4 text-[11px] uppercase tracking-[0.08em] text-dim`}>
              <span>Connection</span><span>Direction</span><span>Last sync</span><span className="text-right">Records</span><span>Error rate</span><span>Status</span>
            </div>
            {conns.map(([a, b, what, icon, it, dir, last, recs, er, ep, status, st, both], i) => (
              <div key={a + b} className={`sc-pop relative grid min-h-0 flex-1 ${cols} items-center gap-3 border-t border-line px-4 text-[12.5px] ${a === 'EDI partner' ? 'bg-white/[0.035]' : ''}`} style={{ animationDelay: `${i * 50}ms` }}>
                {a === 'EDI partner' && <span className="absolute inset-y-0 left-0 w-[3px] bg-accent" />}
                <span className="flex min-w-0 items-center gap-2.5">
                  <IcoBox n={icon} t={it} s={28} />
                  <span className="min-w-0">
                    <span className="flex items-center gap-1.5 whitespace-nowrap font-medium text-white">{a}<Ico n={both ? 'swap' : 'right'} s={12} className="text-dim" />{b}</span>
                    <span className="block truncate text-[11px] text-dim">{what}</span>
                  </span>
                </span>
                <span className="text-muted">{dir}</span>
                <span className="text-dim">{last}</span>
                <span className="text-right text-white tabular-nums">{recs}</span>
                <span className="flex items-center gap-2">
                  <Meter p={ep} t={ep > 0.5 ? 'red' : 'amber'} delay={i * 60} />
                  <span className="w-9 shrink-0 text-right text-[11.5px] tabular-nums" style={{ color: ep > 0.5 ? fg.red : undefined }}>{er}</span>
                </span>
                <span><Tag t={st} dot>{status}</Tag></span>
              </div>
            ))}
          </div>
        </Card>
        <Card className="h-[232px] shrink-0" title="Throughput, last 24 hours"
          right={<><span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[#6C7CFF]" />Records per hour</span><span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-accent" />Hours with errors</span><Btn>Peak 1,158 at 2 AM</Btn></>}>
          <div className="relative h-full">
            <div className="absolute inset-0 flex flex-col justify-between pb-5 text-[10.5px] text-dim">
              {['1,200', '900', '600', '300', '0'].map((l) => (
                <div key={l} className="flex items-center gap-2"><span className="w-8 text-right tabular-nums">{l}</span><span className="h-px flex-1 bg-white/[0.07]" /></div>
              ))}
            </div>
            <svg viewBox="0 0 240 120" preserveAspectRatio="none" className="absolute left-11 top-[7px] h-[calc(100%-34px)] w-[calc(100%-48px)]" aria-hidden>
              {hours.map((v, i) => {
                const h = (v / 1200) * 120;
                return <rect key={i} className="sc-grow" x={i * 10 + 2} y={120 - h} width={6} height={h} rx={1} fill={errs[i] > 0 ? '#E11D48' : i === 11 ? '#8E9BFF' : 'rgba(108,124,255,0.6)'} style={{ transformBox: 'fill-box', animationDelay: `${i * 25}ms` }} />;
              })}
            </svg>
            <div className="absolute bottom-0 left-11 right-1 flex text-[10.5px] text-dim">
              {ticks.map((t) => <span key={t} className="flex-1 whitespace-nowrap">{t}</span>)}
            </div>
            <div className="absolute left-[53%] top-0 rounded-[10px] border border-line bg-[#070A16] px-3 py-2 text-[11.5px] shadow-xl">
              <div className="flex items-center gap-2 text-white"><span className="h-2.5 w-[3px] rounded bg-[#8E9BFF]" /><b className="font-medium tabular-nums">1,158 records</b></div>
              <div className="mt-1 text-[10.5px] text-dim">2:00 AM · nightly price list</div>
            </div>
          </div>
        </Card>
      </Main>
      <Rail>
        <RailTitle right="7 open · 6 retrying">Error queue</RailTitle>
        <div className="flex flex-col gap-1.5">
          {queue.map(([id, msg, where, state, t, next], i) => (
            <div key={id} className="sc-pop rounded-[10px] border border-line bg-raised px-2.5 py-2" style={{ animationDelay: `${200 + i * 70}ms` }}>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10.5px] text-dim">{id}</span>
                <span className="flex items-center gap-1.5"><span className="text-[10.5px] text-dim">{next}</span><Tag t={t} dot>{state}</Tag></span>
              </div>
              <div className="mt-1 truncate text-[12px] text-white">{msg}</div>
              <div className="truncate text-[10.5px] text-dim">{where}</div>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <span className="flex h-[28px] flex-1 items-center justify-center gap-1.5 rounded-[9px] bg-accent text-[11.5px] font-medium text-white"><Ico n="swap" s={12} />Retry all 6</span>
          <span className="flex h-[28px] flex-1 items-center justify-center rounded-[9px] border border-line text-[11.5px] text-muted">Open queue</span>
        </div>
        <RailTitle right="Version 12">Field mapping</RailTitle>
        <div className="rounded-[12px] border border-line bg-raised">
          <div className="flex items-center gap-2 border-b border-line px-3 py-2.5">
            <IcoBox n="swap" t="red" s={24} />
            <span className="min-w-0 flex-1">
              <span className="block whitespace-nowrap text-[12px] font-medium text-white">EDI partner → Warehouse</span>
              <span className="block text-[10.5px] text-dim">Inbound purchase order</span>
            </span>
            <Tag t="amber">6 of 7</Tag>
          </div>
          <div className="grid h-[24px] grid-cols-[80px_16px_minmax(0,1fr)_52px] items-center px-3 text-[9.5px] uppercase tracking-[0.1em] text-dim">
            <span>Source</span><span /><span>Target</span><span className="text-right">Rule</span>
          </div>
          {map.map(([s, d, rule, ok]) => (
            <div key={s} className={`grid h-[27px] grid-cols-[80px_16px_minmax(0,1fr)_52px] items-center border-t border-line px-3 ${ok ? '' : 'bg-accent/10'}`}>
              <span className="truncate font-mono text-[10px] text-muted">{s}</span>
              <Ico n="right" s={10} className="text-dim" />
              <span className={`truncate font-mono text-[10px] ${ok ? 'text-white' : 'text-accent-soft'}`}>{d}</span>
              <span className={`whitespace-nowrap text-right text-[10px] ${ok ? 'text-dim' : 'font-medium text-accent-soft'}`}>{rule}</span>
            </div>
          ))}
        </div>
        <div className="mt-auto flex items-center gap-2.5 rounded-[11px] border border-accent/30 bg-accent/10 p-3 text-[11.5px] text-muted">
          <Ico n="flag" s={16} className="text-accent-soft" />
          <span>SKU HX-2291-B has no match. Map it to release 4 held orders.</span>
        </div>
      </Rail>
    </Shell>
  );
}

/* ------------------------------------------------------------ Assistant */

function Cite({ n }: { n: number }) {
  return <span className="mx-0.5 inline-grid h-[15px] min-w-[15px] place-items-center rounded-[4px] bg-[#6C7CFF]/25 px-1 align-[1px] text-[9.5px] font-medium text-[#B4BCFF]">{n}</span>;
}

function Bot({ s = 26 }: { s?: number }) {
  return <span className="grid shrink-0 place-items-center rounded-[8px] bg-accent text-white" style={{ width: s, height: s }}><Spark s={Math.round(s * 0.56)} /></span>;
}

export function Assistant() {
  const queue: [string, string, string, string, string, Tone, string, Tone, string, string, Tone, number][] = [
    ['REQ-4831', 'Ridgeview Fitness', '8m', 'Filter order arrived 6 cases short', 'Delivery issue', 'amber', 'High', 'red', 'Daniel Ortiz', 'DO', 'amber', 0.96],
    ['REQ-4830', 'Pinecrest Clinics', '21m', 'Please send a copy of the July statement', 'Billing', 'blue', 'Low', 'gray', 'Priya Nair', 'PN', 'violet', 0.98],
    ['REQ-4829', 'Larkspur Hotels', '34m', 'Move our delivery window to mornings', 'Order change', 'violet', 'Normal', 'blue', 'Grace Lin', 'GL', 'green', 0.91],
    ['REQ-4827', 'Summit Roofing', '1h', 'Were we charged twice on INV-5512?', 'Billing', 'blue', 'High', 'red', 'Priya Nair', 'PN', 'violet', 0.88],
    ['REQ-4826', 'Oakfield Foods', '1h', 'Quote for 40 condenser fan motors', 'Sales quote', 'green', 'Normal', 'blue', 'Emily Carter', 'EC', 'green', 0.93],
    ['REQ-4824', 'Bluewater Marine', '2h', 'Wrong part in the box, need a return label', 'Return', 'amber', 'Normal', 'blue', 'Tom Keller', 'TK', 'blue', 0.84],
    ['REQ-4822', 'Cedar Ridge Homes', '3h', 'Question about warranty on a 2024 install', 'Needs review', 'gray', 'Normal', 'blue', 'Unassigned', '?', 'gray', 0.52],
  ];
  const records: [number, string, string, string, string, Tone][] = [
    [1, 'box', 'Order SO-7714', '40 cases ordered · 34 picked and loaded', 'Order', 'blue'],
    [2, 'file', 'Invoice INV-5538', '$2,912.00 billed for 40 cases · due Sep 07', 'Invoice', 'amber'],
    [3, 'note', 'Delivery receipt POD-3307', 'Signed Aug 08 · note: 34 cases received', 'Document', 'violet'],
  ];
  return (
    <Shell app="Operations" org="Kessler Industrial Supply" crumb={['Workspace', 'Requests', 'REQ-4831']} search="Search requests, customers, orders" action="New request" alerts={4}
      nav={[
        { title: 'Workspace', items: [{ l: 'Dashboard', i: 'grid' }, { l: 'Requests', i: 'inbox', on: true, b: '23' }, { l: 'Customers', i: 'users' }, { l: 'Orders', i: 'box', b: '58' }, { l: 'Invoices', i: 'file' }] },
        { title: 'Assistant', items: [{ l: 'Ask the assistant', i: 'note' }, { l: 'Approvals', i: 'checkSq', b: '3', bt: 'red' }, { l: 'Knowledge', i: 'layers' }] },
        { title: 'Control', items: [{ l: 'Guardrails', i: 'shield' }, { l: 'Audit trail', i: 'clock' }, { l: 'Settings', i: 'cog' }] },
      ]}
      side={<SidePlan label="Triaged automatically" value="19 of 23" p={0.83} note="4 sent to a person for review" />}>
      <Main title="Requests" sub="23 open · 19 triaged automatically · median first reply 14 minutes"
        tools={<><Seg items={['All open', 'Mine', 'Needs review']} /><Btn icon="filter">Priority: All</Btn><Btn icon="clock">Newest first</Btn></>}>
        <div className="flex min-h-0 flex-1 gap-3.5">
          <Card className="w-[392px] shrink-0" pad={false} title="Request queue" right={<Tag t="green" dot>Triage on</Tag>}>
            <div className="flex h-full flex-col">
              {queue.map(([id, co, when, subject, cat, ct, pri, pt, owner, oi, ot, conf], i) => (
                <div key={id} className={`sc-pop relative flex min-h-0 flex-1 flex-col justify-center gap-[5px] border-t border-line px-4 first:border-t-0 ${i === 0 ? 'bg-white/[0.04]' : ''}`} style={{ animationDelay: `${i * 50}ms` }}>
                  {i === 0 && <span className="absolute inset-y-0 left-0 w-[3px] bg-accent" />}
                  <div className="flex items-center gap-2 text-[11px]">
                    <span className="font-mono text-dim">{id}</span>
                    <span className="min-w-0 flex-1 truncate text-muted">{co}</span>
                    <span className="text-dim">{when}</span>
                  </div>
                  <div className="truncate text-[12.5px] font-medium text-white">{subject}</div>
                  <div className="flex items-center gap-1.5">
                    <Tag t={ct}>{cat}</Tag>
                    <Tag t={pt} dot>{pri}</Tag>
                    <span className="flex min-w-0 flex-1 items-center gap-1.5 pl-0.5"><Av i={oi} t={ot} s={18} /><span className="truncate text-[11px] text-muted">{owner}</span></span>
                    <span className="flex w-[62px] shrink-0 items-center gap-1.5">
                      <Meter p={conf} t={conf > 0.85 ? 'green' : conf > 0.7 ? 'amber' : 'red'} h={4} delay={i * 50} />
                      <span className="text-[10.5px] text-dim tabular-nums">{Math.round(conf * 100)}%</span>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
          <Card className="flex-1" pad={false}
            title={<span className="flex items-center gap-2.5"><Bot s={24} />Assistant<span className="text-[11.5px] font-normal text-dim">REQ-4831 · Ridgeview Fitness</span></span>}
            right={<><Ico n="shield" s={13} />Read only</>}>
            <div className="flex h-full flex-col gap-3 p-4">
              <div className="flex items-center gap-3 text-[10.5px] text-dim"><span className="h-px flex-1 bg-white/[0.07]" />Today, 10:42 AM<span className="h-px flex-1 bg-white/[0.07]" /></div>
              <div className="sc-pop flex items-end justify-end gap-2">
                <span className="max-w-[310px] rounded-[12px] rounded-br-[4px] bg-accent/20 px-3 py-2 text-[12.5px] leading-[1.45] text-white">What happened with Ridgeview Fitness? They say order SO-7714 arrived short.</span>
                <Av i="LB" t="red" s={26} />
              </div>
              <div className="sc-pop flex gap-2.5" style={{ animationDelay: '160ms' }}>
                <Bot />
                <div className="flex min-w-0 flex-1 flex-col gap-2.5">
                  <div className="text-[12.5px] leading-[1.5] text-muted">
                    <span className="text-white">Ridgeview Fitness is right.</span> Order SO-7714 was for 40 cases of pleated filters, but the warehouse loaded 34<Cite n={1} />. The signed delivery receipt confirms 34 cases on Aug 08<Cite n={3} />. Invoice INV-5538 still bills all 40, so they were overcharged <span className="text-white">$436.80</span><Cite n={2} />.
                  </div>
                  <div className="flex flex-col gap-1.5">
                    {records.map(([n, icon, title, sub, kind, t]) => (
                      <div key={n} className="flex items-center gap-2.5 rounded-[10px] border border-line bg-base/50 px-2.5 py-[6px]">
                        <span className="grid h-[16px] w-[16px] shrink-0 place-items-center rounded-[4px] bg-[#6C7CFF]/25 text-[9.5px] font-medium text-[#B4BCFF]">{n}</span>
                        <IcoBox n={icon} t={t} s={24} />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[12px] font-medium text-white">{title}</span>
                          <span className="block truncate text-[10.5px] text-dim">{sub}</span>
                        </span>
                        <Tag t={t}>{kind}</Tag>
                      </div>
                    ))}
                  </div>
                  <div className="rounded-[12px] border border-accent/35 bg-accent/10 p-3">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-[12px] font-medium text-white"><Ico n="checkSq" s={14} className="text-accent-soft" />Proposed action</span>
                      <Tag t="amber" dot>Awaiting approval</Tag>
                    </div>
                    <div className="mt-2 flex flex-col gap-1 text-[12px] leading-[1.4] text-muted">
                      <span className="flex gap-2"><span className="text-accent-soft">1</span><span>Issue a credit memo for <b className="font-medium text-white">$436.80</b> against INV-5538.</span></span>
                      <span className="flex gap-2"><span className="text-accent-soft">2</span><span>Ship the 6 missing cases on the Friday route, no freight charge.</span></span>
                    </div>
                    <div className="mt-2.5 flex items-center gap-2">
                      <span className="flex h-[28px] items-center gap-1.5 rounded-[9px] bg-accent px-3 text-[11.5px] font-medium text-white"><Ico n="check" s={12} />Approve</span>
                      <span className="flex h-[28px] items-center rounded-[9px] border border-line bg-base/60 px-3 text-[11.5px] text-muted">Edit</span>
                      <span className="flex h-[28px] items-center rounded-[9px] border border-line bg-base/60 px-3 text-[11.5px] text-muted">Reject</span>
                      <span className="min-w-0 flex-1 truncate text-right text-[10.5px] text-dim">Nothing is sent until you approve</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-[10.5px] text-dim"><Ico n="clock" s={11} />Answered in 4 s · 3 records read · 0 changes made</div>
                </div>
              </div>
              <div className="mt-auto flex flex-col gap-2.5">
                <div className="flex gap-1.5">
                  {['Draft a reply to the customer', 'Show payment history', 'Open SO-7714'].map((s) => (
                    <span key={s} className="flex h-[26px] items-center whitespace-nowrap rounded-full border border-line bg-base/60 px-2.5 text-[11px] text-muted">{s}</span>
                  ))}
                </div>
                <div className="flex h-[42px] items-center gap-2 rounded-[12px] border border-line bg-base/70 pl-3.5 pr-1.5 text-[12.5px] text-dim">
                  <Spark s={14} />
                  <span className="flex-1">Ask about a customer, order or invoice</span>
                  <span className="rounded-[5px] border border-line px-1.5 text-[10.5px]">Enter</span>
                  <span className="grid h-[30px] w-[30px] place-items-center rounded-[9px] bg-accent text-white"><Ico n="up" s={15} /></span>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </Main>
      <Rail>
        <RailTitle right="4 records">Sources used</RailTitle>
        <div className="flex flex-col rounded-[12px] border border-line bg-raised">
          {([[1, 'Order SO-7714', 'Orders · read 10:42 AM', 'box', 'blue'], [2, 'Invoice INV-5538', 'Invoices · read 10:42 AM', 'file', 'amber'], [3, 'Receipt POD-3307', 'Documents · page 1 of 1', 'note', 'violet'], [4, 'Ridgeview Fitness', 'Customer account · C-2206', 'building', 'green']] as [number, string, string, string, Tone][]).map(([n, t, s, icon, tone]) => (
            <div key={n} className="flex items-center gap-2.5 border-t border-line px-3 py-[7px] first:border-t-0">
              <IcoBox n={icon} t={tone} s={24} />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[12px] text-white">{t}</span>
                <span className="block truncate text-[10.5px] text-dim">{s}</span>
              </span>
              <span className="grid h-[16px] w-[16px] place-items-center rounded-[4px] bg-[#6C7CFF]/25 text-[9.5px] font-medium text-[#B4BCFF]">{n}</span>
            </div>
          ))}
        </div>
        <RailTitle right="3 waiting">Pending approval</RailTitle>
        <div className="flex flex-col gap-1.5">
          {([['Credit memo, $436.80', 'Ridgeview Fitness · INV-5538', 'You', 'red'], ['Send July statement by email', 'Pinecrest Clinics · REQ-4830', 'Priya Nair', 'amber'], ['Change delivery window', 'Larkspur Hotels · 3 open orders', 'Grace Lin', 'amber']] as [string, string, string, Tone][]).map(([t, s, who, tone]) => (
            <div key={t} className="flex items-center gap-2.5 rounded-[10px] border border-line bg-raised px-2.5 py-2">
              <span className="h-8 w-[3px] shrink-0 rounded" style={{ backgroundColor: solid[tone] }} />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[12px] text-white">{t}</span>
                <span className="block truncate text-[10.5px] text-dim">{s}</span>
              </span>
              <Tag t={tone}>{who}</Tag>
            </div>
          ))}
        </div>
        <RailTitle right="Policy v3">Guardrails</RailTitle>
        <div className="flex flex-col gap-2.5 rounded-[12px] border border-line bg-raised p-3">
          {([
            ['May read', 'green', 'check', ['Orders, invoices and deliveries', 'Customer messages and requests', 'Shared documents and receipts']],
            ['Needs approval', 'amber', 'checkSq', ['Credits, refunds and write-offs', 'Emails and replies to customers', 'Changes to orders and routes']],
            ['Never', 'red', 'shield', ['Payroll, bank details, price rules']],
          ] as [string, Tone, string, string[]][]).map(([title, t, icon, items], gi) => (
            <div key={title} className={gi > 0 ? 'border-t border-line pt-2.5' : ''}>
              <div className="flex items-center gap-1.5 text-[10.5px] font-medium uppercase tracking-[0.1em]" style={{ color: fg[t] }}><Ico n={icon} s={12} />{title}</div>
              <div className="mt-1 flex flex-col gap-[3px]">
                {items.map((it) => (
                  <span key={it} className="flex items-center gap-2 text-[11.5px] text-muted"><span className="h-1 w-1 shrink-0 rounded-full" style={{ backgroundColor: solid[t] }} /><span className="truncate">{it}</span></span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-auto flex items-center gap-2.5 rounded-[11px] border border-line bg-raised/70 p-3 text-[11.5px] text-muted">
          <Ico n="clock" s={15} className="text-dim" />
          <span>Every answer and action is logged in the audit trail.</span>
        </div>
      </Rail>
    </Shell>
  );
}
