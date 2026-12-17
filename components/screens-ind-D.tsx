/**
 * Industry screens, set D: legal case management, home health and home care
 * operations, and landscaping business operations. Three views per system.
 * Same fixed 1440 x 900 design size and helpers as ./screens. All names,
 * companies and figures are fictional sample data.
 */
import type { ComponentType, ReactNode } from 'react';
import { Shell, Main, Rail, RailTitle, Feed, SidePlan, Card, Kpi, Tag, Meter, Av, Btn, Seg, Ico, fg, solid, type Tone, type NavItem } from './screens';

const row = 'sc-pop items-center border-t border-line px-4 py-[7px] text-[12.5px]';
const head = 'px-4 py-2 text-[11px] uppercase tracking-[0.08em] text-dim';

function Bars({ items, lw = 132, vw = 74 }: { items: [string, number, Tone, string][]; lw?: number; vw?: number }) {
  return (
    <div className="flex h-full flex-col justify-between px-4 py-3">
      {items.map(([n, p, t, v], i) => (
        <div key={n} className="flex items-center gap-2.5 text-[12px] leading-[18px]">
          <span className="shrink-0 truncate text-white" style={{ width: lw }}>{n}</span>
          <Meter p={p} t={t} h={6} delay={i * 60} />
          <span className="shrink-0 truncate text-right text-[11px] text-dim" style={{ width: vw }}>{v}</span>
        </div>
      ))}
    </div>
  );
}

/** Compact three-part lines for the short cards at the bottom of a screen. */
function Lines({ items, lw = 96, vw = 64 }: { items: [string, string, string][]; lw?: number; vw?: number }) {
  return (
    <div className="flex h-full flex-col justify-between px-4 py-3">
      {items.map(([a, b, c]) => (
        <div key={a + b} className="flex items-center gap-2.5 text-[12px] leading-[18px]">
          <span className="shrink-0 truncate text-dim" style={{ width: lw }}>{a}</span>
          <span className="min-w-0 flex-1 truncate text-white">{b}</span>
          <span className="shrink-0 truncate text-right text-[11px] text-muted tabular-nums" style={{ width: vw }}>{c}</span>
        </div>
      ))}
    </div>
  );
}

function Check({ done, children }: { done: boolean; children: string }) {
  return (
    <div className="flex h-[24px] items-center gap-2.5">
      <span className={`grid h-[15px] w-[15px] shrink-0 place-items-center rounded-[5px] border ${done ? 'border-transparent bg-accent text-white' : 'border-white/25'}`}>{done && <Ico n="check" s={10} />}</span>
      <span className={`min-w-0 flex-1 truncate text-[12px] ${done ? 'text-dim line-through' : 'text-white'}`}>{children}</span>
    </div>
  );
}

function Pairs({ items }: { items: [string, ReactNode][] }) {
  return (
    <div className="mt-3 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-2 text-muted">
      {items.map(([k, v]) => (
        <span key={k} className="contents"><span className="whitespace-nowrap">{k}</span><span className="truncate text-right text-white">{v}</span></span>
      ))}
    </div>
  );
}

/* ================================================================ Legal */

const legalOrg = 'Ashby Crane & Tolliver LLP';
const legalNav = (on: string): { title: string; items: NavItem[] }[] => {
  const it = (l: string, i: string, b?: string, bt?: Tone): NavItem => ({ l, i, b, bt, on: l === on });
  return [
    { title: 'Practice', items: [it('Matters', 'layers', '186'), it('Calendar', 'cal'), it('Deadlines', 'flag', '23', 'red'), it('Tasks', 'checkSq', '41')] },
    { title: 'Clients', items: [it('Clients and parties', 'users'), it('Intake', 'inbox', '9', 'amber'), it('Conflict checks', 'shield', '3')] },
    { title: 'Work product', items: [it('Documents', 'file'), it('Templates', 'note')] },
    { title: 'Finance', items: [it('Time entries', 'clock'), it('Billing', 'wallet', '14'), it('Trust ledger', 'dollar'), it('Reports', 'chart')] },
  ];
};

export function LegalMatters() {
  const rows: [string, string, string, string, string, Tone, string, string, boolean, string, Tone][] = [
    ['2026-0142', 'Halvorsen v. Brightmoor Transit', 'Dana Halvorsen · Litigation', 'MP', 'Contingency', 'violet', 'Oct 16', 'Expert disclosure', false, 'Discovery', 'blue'],
    ['2026-0133', 'Okonkwo lease dispute', 'Okonkwo Bakery LLC · Real estate', 'JT', 'Hourly', 'blue', 'Oct 15', 'Answer due', true, 'Pleadings', 'amber'],
    ['2026-0151', 'Pruitt Machine asset purchase', 'Pruitt Machine Works · Corporate', 'AW', 'Hourly', 'blue', 'Oct 17', 'Closing checklist', false, 'Negotiation', 'violet'],
    ['2026-0139', 'Estate of R. Castellan', 'Maribel Castellan · Probate', 'JT', 'Hourly', 'blue', 'Oct 21', 'Inventory due', false, 'Administration', 'green'],
    ['2026-0156', 'Lindqvist LLC formation', 'Erik Lindqvist · Corporate', 'AW', 'Flat fee', 'green', 'Oct 20', 'File articles', false, 'Drafting', 'gray'],
    ['2026-0119', 'Marchetti custody modification', 'Paolo Marchetti · Family', 'RS', 'Hourly', 'blue', 'Oct 23', 'Hearing', false, 'Hearing set', 'amber'],
    ['2026-0147', 'Yeager trademark application', 'Yeager Outdoor Co. · IP', 'LF', 'Flat fee', 'green', 'Oct 28', 'Office action reply', false, 'Filed', 'blue'],
    ['2026-0128', 'Barros v. Kettle Ridge HOA', 'Ines Barros · Litigation', 'MP', 'Contingency', 'violet', 'Nov 3', 'Mediation', false, 'Mediation', 'violet'],
  ];
  const av: Record<string, Tone> = { MP: 'red', JT: 'blue', AW: 'green', RS: 'amber', LF: 'violet' };
  const grid = 'grid grid-cols-[84px_minmax(0,1fr)_48px_98px_156px_118px]';
  return (
    <Shell app="Case Management" org={legalOrg} crumb={['Practice', 'Matters']} search="Search matters, clients, parties" action="New matter" alerts={6}
      nav={legalNav('Matters')}
      side={<SidePlan label="Deadlines with an owner" value="100%" p={1} note="23 due in 7 days · none unassigned" />}>
      <Main title="Matters" sub="186 open matters · 23 deadlines in the next 7 days · all practice areas"
        tools={<><Seg items={['Open', 'Mine', 'Closed']} /><Btn icon="filter">Practice area: All</Btn><Btn icon="file">Export</Btn></>}>
        <div className="flex gap-3.5">
          <Kpi label="Open matters" value="186" delta="+7" t="blue" sub="12 opened · 5 closed this month" p={0.74} icon="layers" />
          <Kpi label="Deadlines, next 7 days" value="23" delta="4 in 48 h" t="red" sub="9 court · 14 internal" p={0.4} icon="flag" />
          <Kpi label="Unbilled time" value="$84.2k" delta="14 pre-bills" t="amber" sub="Hourly matters, through Oct 13" p={0.56} icon="clock" />
          <Kpi label="New intakes" value="9" delta="3 in conflict check" sub="This week · 4 engaged" p={0.44} icon="inbox" />
        </div>
        <Card className="flex-1" pad={false} title="Open matters" right={<span>1 to 8 of 186</span>}>
          <div className={`${grid} ${head}`}><span>Matter</span><span>Name and client</span><span>Lead</span><span>Fee</span><span>Next deadline</span><span>Stage</span></div>
          {rows.map(([id, name, client, ini, fee, ft, date, what, late, s, t], i) => (
            <div key={id} className={`${grid} ${row} !py-[6px] ${i === 0 ? 'bg-accent/[0.07]' : ''}`} style={{ animationDelay: `${i * 45}ms` }}>
              <span className="font-mono text-[11.5px] text-muted">{id}</span>
              <span className="min-w-0 pr-3"><span className="block truncate font-medium leading-tight text-white">{name}</span><span className="block truncate text-[10.5px] leading-tight text-dim">{client}</span></span>
              <span><Av i={ini} t={av[ini]} s={20} /></span>
              <span><Tag t={ft}>{fee}</Tag></span>
              <span className="min-w-0 pr-2"><span className={`block truncate leading-tight ${late ? 'text-accent-soft' : 'text-white'}`}>{date}{late ? ' · tomorrow' : ''}</span><span className="block truncate text-[10.5px] leading-tight text-dim">{what}</span></span>
              <span><Tag t={t} dot>{s}</Tag></span>
            </div>
          ))}
        </Card>
        <div className="flex h-[168px] shrink-0 gap-3.5">
          <Card className="flex-1" pad={false} title="Matters by practice area" right="Open">
            <Bars items={[['Litigation', 0.94, 'violet', '58'], ['Real estate', 0.66, 'blue', '41'], ['Corporate', 0.6, 'green', '37'], ['Probate', 0.47, 'amber', '29'], ['Family', 0.34, 'gray', '21']]} />
          </Card>
          <Card className="w-[400px] shrink-0" pad={false} title="Deadlines by week" right="Court and internal">
            <Bars items={[['This week', 0.74, 'red', '23'], ['Week of Oct 20', 1, 'amber', '31'], ['Week of Oct 27', 0.58, 'blue', '18'], ['Week of Nov 3', 0.45, 'blue', '14']]} />
          </Card>
        </div>
      </Main>
      <Rail>
        <RailTitle right={<Tag t="blue" dot>Discovery</Tag>}>2026-0142</RailTitle>
        <div className="rounded-[12px] border border-line bg-raised p-3 text-[12px]">
          <div className="text-[13px] font-medium text-white">Halvorsen v. Brightmoor Transit</div>
          <div className="mt-1 truncate text-dim">Dana Halvorsen · lead Monica Prescott</div>
          <Pairs items={[['Opened', 'Mar 3'], ['Fee arrangement', 'Contingency'], ['Next deadline', 'Oct 16 · 2 days'], ['Open tasks', '6 · 1 overdue']]} />
          <div className="mt-3 flex gap-2">
            <span className="inline-flex h-[30px] flex-1 items-center justify-center rounded-[9px] bg-accent text-[12px] font-medium text-white">Open matter</span>
            <Btn icon="clock">Log time</Btn>
          </div>
        </div>
        <RailTitle right="Today">Activity</RailTitle>
        <Feed items={[
          ['red', 'Deadline', '9:00 AM', 'Answer in the Okonkwo lease dispute is due tomorrow. Draft is with the lead attorney.', '2026-0133 · owner J. Tran'],
          ['blue', 'Document', '8:42 AM', 'Deposition notice filed to Halvorsen v. Brightmoor Transit from email.', '2026-0142 · version 1'],
          ['amber', 'Intake', '8:15 AM', 'Conflict check for a new real estate client found one related party to review.', 'Intake 0412'],
          ['green', 'Billing', 'Oct 13', 'Pre-bill for Estate of R. Castellan approved and sent to the client.', 'PB-0918 · $4,160.00'],
        ]} />
      </Rail>
    </Shell>
  );
}

export function LegalMatter() {
  const dl: [string, string, string, Tone, string, Tone, string, string, Tone][] = [
    ['Oct 16', 'Expert witness disclosure', 'Court deadline', 'red', 'MP', 'red', 'Scheduling order', 'Due in 2 days', 'amber'],
    ['Oct 22', 'Deposition of fleet supervisor', 'Deposition', 'violet', 'MP', 'red', 'Notice served Oct 6', 'Scheduled', 'blue'],
    ['Oct 24', 'Request updated medical records', 'Task', 'gray', 'RS', 'amber', 'Stage template', 'In progress', 'blue'],
    ['Oct 30', 'Responses to second interrogatories', 'Court deadline', 'red', 'LF', 'violet', 'Served Sep 30', 'Drafting', 'gray'],
    ['Nov 12', 'Mediation statement to mediator', 'Task', 'gray', 'MP', 'red', 'Mediation order', 'Not started', 'gray'],
    ['Nov 19', 'Mediation session', 'Event', 'blue', 'MP', 'red', 'Mediation order', 'Scheduled', 'blue'],
    ['Jan 15', 'Close of fact discovery', 'Court deadline', 'red', 'MP', 'red', 'Scheduling order', 'On calendar', 'green'],
  ];
  const parties: [string, string, string, Tone][] = [
    ['Dana Halvorsen', 'Client · plaintiff', 'DH', 'red'],
    ['Brightmoor Transit, Inc.', 'Defendant', 'BT', 'gray'],
    ['Corliss Vane', 'Opposing counsel · Vane & Pell', 'CV', 'amber'],
    ['Northlake Mutual', 'Insurer · claim 44-71820', 'NM', 'blue'],
    ['Dr. Imani Sorrell', 'Expert witness · orthopedics', 'IS', 'green'],
    ['Wren County Superior Court', 'Court · Dept. 4', 'WC', 'violet'],
  ];
  const grid = 'grid grid-cols-[58px_minmax(0,1fr)_108px_36px_132px_104px]';
  return (
    <Shell app="Case Management" org={legalOrg} crumb={['Matters', '2026-0142', 'Overview']} search="Search this matter" action="Log time" alerts={6}
      nav={legalNav('Matters')}
      side={<SidePlan label="Stage: discovery" value="Step 4 of 7" p={0.57} note="Fact discovery closes Jan 15" />}>
      <Main title="Halvorsen v. Brightmoor Transit" sub="2026-0142 · Personal injury litigation · lead Monica Prescott · opened Mar 3"
        tools={<><Seg items={['Overview', 'Documents', 'Time', 'Notes']} /><Btn icon="cal">Add deadline</Btn><Btn icon="file">Add document</Btn></>}>
        <div className="flex gap-3.5">
          <Kpi label="Next deadline" value="Oct 16" delta="2 days" t="amber" sub="Expert witness disclosure" p={0.86} icon="flag" />
          <Kpi label="Time recorded" value="142.6 h" delta="+11.4 h" t="blue" sub="Contingency matter, tracked for reporting" p={0.62} icon="clock" />
          <Kpi label="Costs advanced" value="$6,480" delta="3 unposted" t="red" sub="Filing, records and expert fees" p={0.43} icon="dollar" />
          <Kpi label="Documents" value="214" delta="+9" sub="Pleadings, discovery and records" p={0.7} icon="file" />
        </div>
        <div className="flex min-h-0 flex-1 gap-3.5">
          <Card className="flex-1" pad={false} title="Deadlines and tasks" right={<span>7 of 19 open</span>}>
            <div className={`${grid} ${head}`}><span>Date</span><span>Item</span><span>Type</span><span>Who</span><span>Source</span><span>Status</span></div>
            {dl.map(([date, item, type, tt, ini, at, src, s, st], i) => (
              <div key={item} className={`${grid} ${row} ${i === 0 ? 'bg-accent/[0.07]' : ''}`} style={{ animationDelay: `${i * 45}ms` }}>
                <span className="whitespace-nowrap text-white">{date}</span>
                <span className="truncate pr-3 font-medium text-white">{item}</span>
                <span><Tag t={tt}>{type}</Tag></span>
                <span><Av i={ini} t={at} s={20} /></span>
                <span className="truncate pr-2 text-muted">{src}</span>
                <span><Tag t={st} dot>{s}</Tag></span>
              </div>
            ))}
          </Card>
          <Card className="w-[272px] shrink-0" pad={false} title="Parties" right="6">
            {parties.map(([n, role, ini, t], i) => (
              <div key={n} className={`flex items-center gap-2.5 px-4 py-[8px] ${i > 0 ? 'border-t border-line' : ''}`}>
                <Av i={ini} t={t} s={24} />
                <span className="min-w-0 flex-1"><span className="block truncate text-[12.5px] font-medium leading-tight text-white">{n}</span><span className="block truncate text-[10.5px] leading-tight text-dim">{role}</span></span>
              </div>
            ))}
          </Card>
        </div>
        <div className="flex h-[168px] shrink-0 gap-3.5">
          <Card className="flex-1" pad={false} title="Recent time entries" right="This week · 11.4 h">
            <Lines lw={92} vw={40} items={[
              ['Oct 13 · MP', 'Prepare outline for supervisor deposition', '3.2 h'],
              ['Oct 13 · LF', 'Draft responses to second interrogatories', '4.1 h'],
              ['Oct 10 · RS', 'Call with client on treatment status', '0.6 h'],
              ['Oct 9 · MP', 'Review expert report draft and comment', '2.4 h'],
              ['Oct 9 · RS', 'Records request to two providers', '1.1 h'],
            ]} />
          </Card>
          <Card className="w-[400px] shrink-0" pad={false} title="Latest documents" right="214 in matter">
            <Lines lw={72} vw={52} items={[
              ['Discovery', 'Notice of deposition, fleet supervisor', 'Oct 6'],
              ['Expert', 'Sorrell report, draft 2', 'Oct 8'],
              ['Pleading', 'First amended complaint', 'Jun 18'],
              ['Records', 'Lakemont Orthopedic, 2025 to 2026', 'Oct 2'],
              ['Letter', 'Demand to Northlake Mutual', 'Apr 22'],
            ]} />
          </Card>
        </div>
      </Main>
      <Rail>
        <RailTitle right={<Tag t="violet">Contingency</Tag>}>Fee arrangement</RailTitle>
        <div className="rounded-[12px] border border-line bg-raised p-3 text-[12px]">
          <div className="text-[13px] font-medium text-white">Contingent fee agreement</div>
          <div className="mt-1 truncate text-dim">Signed Mar 3 · stored in Documents</div>
          <Pairs items={[['Fee basis', 'Percentage of recovery'], ['Costs advanced', '$6,480.00'], ['Client funds in trust', '$1,500.00'], ['Conflict check', 'Cleared Mar 1']]} />
          <div className="mt-3 flex gap-2">
            <span className="inline-flex h-[30px] flex-1 items-center justify-center rounded-[9px] bg-accent text-[12px] font-medium text-white">Record cost</span>
            <Btn icon="dollar">Trust ledger</Btn>
          </div>
        </div>
        <RailTitle right="Matter">Activity</RailTitle>
        <Feed items={[
          ['amber', 'Deadline', 'Today', 'Reminder sent: expert witness disclosure is due in 2 days.', 'Owner M. Prescott · backup L. Ferro'],
          ['blue', 'Email filed', 'Oct 13', 'Message from opposing counsel on deposition dates saved to the matter.', 'From C. Vane · 1 attachment'],
          ['green', 'Task done', 'Oct 10', 'Client call logged and treatment summary updated.', 'R. Sato · 0.6 h recorded'],
          ['violet', 'Stage', 'Sep 30', 'Second set of interrogatories received. Response tasks created from the template.', '3 tasks · 1 deadline'],
        ]} />
      </Rail>
    </Shell>
  );
}

export function LegalBilling() {
  const rows: [string, string, string, string, Tone, string, string, string, Tone][] = [
    ['PB-0921', 'Pruitt Machine asset purchase', 'Pruitt Machine Works · A. Whitlow', 'Hourly', 'blue', '38.4 h', '$14,976.00', 'Ready for review', 'amber'],
    ['PB-0922', 'Okonkwo lease dispute', 'Okonkwo Bakery LLC · J. Tran', 'Hourly', 'blue', '21.5 h', '$6,987.50', 'Partner review', 'violet'],
    ['PB-0923', 'Lindqvist LLC formation', 'Erik Lindqvist · A. Whitlow', 'Flat fee', 'green', '6.2 h', '$2,400.00', 'Approved', 'blue'],
    ['PB-0924', 'Yeager trademark application', 'Yeager Outdoor Co. · L. Ferro', 'Flat fee', 'green', '4.1 h', '$1,850.00', 'Approved', 'blue'],
    ['PB-0918', 'Estate of R. Castellan', 'Maribel Castellan · J. Tran', 'Hourly', 'blue', '12.8 h', '$4,160.00', 'Sent Oct 13', 'green'],
    ['PB-0915', 'Marchetti custody modification', 'Paolo Marchetti · R. Sato', 'Hourly', 'blue', '17.0 h', '$5,525.00', 'Overdue 34 days', 'red'],
    ['PB-0925', 'Halvorsen v. Brightmoor Transit', 'Dana Halvorsen · M. Prescott', 'Contingency', 'violet', '142.6 h', 'Costs $6,480', 'Tracked, not billed', 'gray'],
    ['PB-0911', 'Barros v. Kettle Ridge HOA', 'Ines Barros · M. Prescott', 'Contingency', 'violet', '96.3 h', 'Costs $3,115', 'Tracked, not billed', 'gray'],
  ];
  const grid = 'grid grid-cols-[72px_minmax(0,1fr)_98px_64px_100px_150px]';
  return (
    <Shell app="Case Management" org={legalOrg} crumb={['Finance', 'Billing']} search="Search pre-bills, invoices, clients" action="New invoice" alerts={6}
      nav={legalNav('Billing')}
      side={<SidePlan label="October billed" value="$212k / $260k" p={0.82} note="82% of the month target · 13 working days left" />}>
      <Main title="Billing" sub="14 pre-bills in review · $84,200 unbilled time · $148,900 outstanding"
        tools={<><Seg items={['Pre-bills', 'Invoices', 'Payments']} /><Btn icon="filter">Fee type: All</Btn><Btn icon="file">Export</Btn></>}>
        <div className="flex gap-3.5">
          <Kpi label="Unbilled time" value="$84.2k" delta="14 pre-bills" t="amber" sub="Hourly matters, through Oct 13" p={0.56} icon="clock" />
          <Kpi label="Billed this month" value="$212.4k" delta="+9%" t="blue" sub="61 invoices sent in October" p={0.82} icon="wallet" />
          <Kpi label="Outstanding" value="$148.9k" delta="$31.2k over 60 d" t="red" sub="47 invoices · 6 clients past terms" p={0.58} icon="dollar" />
          <Kpi label="Realization" value="91%" delta="+2 pt" sub="Billed against recorded value, 90 days" p={0.91} icon="line" />
        </div>
        <Card className="flex-1" pad={false} title="Pre-bills and fee tracking" right={<span>1 to 8 of 22</span>}>
          <div className={`${grid} ${head}`}><span>Number</span><span>Matter, client and attorney</span><span>Fee</span><span>Hours</span><span>Amount</span><span>Status</span></div>
          {rows.map(([id, matter, who, fee, ft, hrs, amt, s, t], i) => (
            <div key={id} className={`${grid} ${row} !py-[6px] ${i === 0 ? 'bg-accent/[0.07]' : ''}`} style={{ animationDelay: `${i * 45}ms` }}>
              <span className="font-mono text-[11.5px] text-muted">{id}</span>
              <span className="min-w-0 pr-3"><span className="block truncate font-medium leading-tight text-white">{matter}</span><span className="block truncate text-[10.5px] leading-tight text-dim">{who}</span></span>
              <span><Tag t={ft}>{fee}</Tag></span>
              <span className="tabular-nums text-muted">{hrs}</span>
              <span className="truncate tabular-nums text-white">{amt}</span>
              <span><Tag t={t} dot>{s}</Tag></span>
            </div>
          ))}
        </Card>
        <div className="flex h-[168px] shrink-0 gap-3.5">
          <Card className="flex-1" pad={false} title="Unbilled time by timekeeper" right="$84.2k">
            <Bars items={[['Monica Prescott', 0.95, 'red', '$28.6k'], ['Julian Tran', 0.71, 'blue', '$21.4k'], ['Rina Sato', 0.5, 'amber', '$14.9k'], ['Abel Whitlow', 0.39, 'green', '$11.8k'], ['Lucia Ferro', 0.25, 'violet', '$7.5k']]} />
          </Card>
          <Card className="w-[400px] shrink-0" pad={false} title="Receivables by age" right="$148.9k">
            <Bars items={[['Current', 0.9, 'green', '$74.3k'], ['31 to 60 days', 0.53, 'blue', '$43.4k'], ['61 to 90 days', 0.24, 'amber', '$19.7k'], ['Over 90 days', 0.14, 'red', '$11.5k']]} />
          </Card>
        </div>
      </Main>
      <Rail>
        <RailTitle right={<Tag t="amber" dot>Ready for review</Tag>}>PB-0921</RailTitle>
        <div className="rounded-[12px] border border-line bg-raised p-3 text-[12px]">
          <div className="text-[13px] font-medium text-white">Pruitt Machine asset purchase</div>
          <div className="mt-1 truncate text-dim">Sep 15 to Oct 13 · 17 entries · 3 timekeepers</div>
          <Pairs items={[['Fees, 38.4 h', '$14,976.00'], ['Costs', '$212.00'], ['Write-down, 1.0 h', '-$390.00'], ['Applied from trust', '$0.00']]} />
          <div className="mt-2.5 flex items-center justify-between border-t border-line pt-2.5"><span className="text-muted">Invoice total</span><span className="text-[14px] font-medium text-white tabular-nums">$14,798.00</span></div>
          <div className="mt-3 flex gap-2">
            <span className="inline-flex h-[30px] flex-1 items-center justify-center rounded-[9px] bg-accent text-[12px] font-medium text-white">Approve</span>
            <Btn icon="note">Edit entries</Btn>
          </div>
        </div>
        <RailTitle right="4 of 17">Entries on this pre-bill</RailTitle>
        <div className="flex flex-col">
          {[['Oct 13 · AW', 'Revise purchase agreement', '2.6 h'], ['Oct 10 · AW', 'Call with seller counsel', '0.8 h'], ['Oct 9 · LF', 'Due diligence: lien search', '3.5 h'], ['Oct 8 · AW', 'Draft disclosure schedules', '4.2 h']].map(([d, n, h]) => (
            <div key={d + n} className="flex items-center gap-2 border-t border-line py-[6px] text-[12px] first:border-t-0">
              <span className="w-[74px] shrink-0 text-[11px] text-dim">{d}</span>
              <span className="min-w-0 flex-1 truncate text-white">{n}</span>
              <span className="w-[36px] shrink-0 text-right text-white tabular-nums">{h}</span>
            </div>
          ))}
        </div>
        <RailTitle right="Today">Activity</RailTitle>
        <Feed items={[
          ['red', 'Reminder', '9:10 AM', 'Second reminder sent for the Marchetti invoice, 34 days past terms.', 'PB-0915 · $5,525.00'],
          ['green', 'Payment', '8:30 AM', 'Payment received and matched to the Castellan invoice.', 'Operating account · $4,160.00'],
          ['blue', 'Flat fee', 'Oct 13', 'Lindqvist formation reached the filing stage. Flat fee is ready to invoice.', 'PB-0923 · $2,400.00'],
        ]} />
      </Rail>
    </Shell>
  );
}

/* ========================================================== Home health */

const careOrg = 'Quillhaven Home Care';
const careNav = (on: string): { title: string; items: NavItem[] }[] => {
  const it = (l: string, i: string, b?: string, bt?: Tone): NavItem => ({ l, i, b, bt, on: l === on });
  return [
    { title: 'Scheduling', items: [it('Visit board', 'columns', '46'), it('Calendar', 'cal'), it('Open shifts', 'inbox', '4', 'red'), it('Live map', 'pin')] },
    { title: 'Care', items: [it('Clients', 'users', '164'), it('Care plans', 'checkSq'), it('Visit notes', 'note', '9', 'amber'), it('Referrals', 'phone', '7')] },
    { title: 'Team', items: [it('Caregivers', 'shield', '58'), it('Availability', 'clock'), it('Credentials', 'file', '3', 'amber')] },
    { title: 'Finance', items: [it('Authorizations', 'layers', '18', 'amber'), it('Billing', 'wallet'), it('Payroll export', 'dollar'), it('Reports', 'chart')] },
  ];
};

type Visit = [number, number, string, string, Tone, 'done' | 'live' | 'next'];

export function CareBoard() {
  const now = 11 + 40 / 60;
  const x = (h: number) => `${((h - 7) / 11) * 100}%`;
  const w = (d: number) => `calc(${(d / 11) * 100}% - 3px)`;
  const hours = ['7 AM', '8 AM', '9 AM', '10 AM', '11 AM', '12 PM', '1 PM', '2 PM', '3 PM', '4 PM', '5 PM'];
  const staff: { n: string; i: string; t: Tone; role: string; st: Tone; visits: Visit[]; brk?: number; ghost?: boolean }[] = [
    { n: 'Naomi Adeyemi', i: 'NA', t: 'red', role: 'Home health aide · North', st: 'green', visits: [[7.5, 2, 'H. Whitaker', 'Personal care', 'blue', 'done'], [10, 2.5, 'R. Castellanos', 'Personal care', 'blue', 'live'], [14, 3, 'H. Whitaker', 'Personal care', 'blue', 'next']] },
    { n: 'Gloria Estevez', i: 'GE', t: 'blue', role: 'Caregiver · North', st: 'green', visits: [[8, 3, 'M. Oyelaran', 'Companionship', 'green', 'done'], [11.25, 2, 'E. Sandoval', 'Homemaker', 'amber', 'live'], [14.5, 2.5, 'B. Kowalczyk', 'Companionship', 'green', 'next']] },
    { n: 'Terrence Boone', i: 'TB', t: 'amber', role: 'Registered nurse · All', st: 'green', visits: [[8, 1, 'L. Friedman', 'Skilled nursing', 'violet', 'done'], [9.5, 1, 'A. Rahimi', 'Skilled nursing', 'violet', 'done'], [11, 1.25, 'J. Pemberton', 'Skilled nursing', 'violet', 'live'], [13.5, 1, 'C. Nakamura', 'Skilled nursing', 'violet', 'next'], [15, 1, 'D. Abara', 'Skilled nursing', 'violet', 'next']] },
    { n: 'Priscilla Gant', i: 'PG', t: 'green', role: 'Home health aide · East', st: 'green', visits: [[7, 3, 'W. Lindgren', 'Personal care', 'blue', 'done'], [10.5, 3, 'S. Marrero', 'Respite', 'red', 'live'], [15, 2, 'T. Okafor', 'Personal care', 'blue', 'next']] },
    { n: 'Desmond Achebe', i: 'DA', t: 'violet', role: 'Caregiver · East', st: 'amber', ghost: true, visits: [[8, 2, 'F. Balducci', 'Homemaker', 'amber', 'done'], [10.5, 2, 'P. Varga', 'Companionship', 'green', 'done']] },
    { n: 'Marisol Quintero', i: 'MQ', t: 'blue', role: 'Home health aide · South', st: 'green', visits: [[8.5, 2.5, 'G. Thackeray', 'Personal care', 'blue', 'done'], [11.5, 2, 'I. Baptiste', 'Personal care', 'blue', 'live'], [14.5, 3, 'O. Reinholt', 'Respite', 'red', 'next']] },
    { n: 'Kendra Whitlock', i: 'KW', t: 'red', role: 'Caregiver · South', st: 'green', visits: [[9, 2, 'V. Mancuso', 'Companionship', 'green', 'done'], [11.25, 2.5, 'N. Eberhart', 'Homemaker', 'amber', 'live'], [14.25, 2, 'Y. Tanaka', 'Companionship', 'green', 'next']] },
    { n: 'Samuel Ibarra', i: 'SI', t: 'amber', role: 'Physical therapist · All', st: 'gray', brk: 12, visits: [[8.5, 1, 'K. Dufresne', 'Therapy', 'gray', 'done'], [10, 1, 'L. Friedman', 'Therapy', 'gray', 'done'], [13.25, 1, 'Z. Morrow', 'Therapy', 'gray', 'next'], [14.75, 1, 'A. Rahimi', 'Therapy', 'gray', 'next']] },
  ];
  const open: [string, string, string, string, string, Tone][] = [
    ['V-20418', 'Agnes Holloway', 'Personal care · East', 'Today 2 to 5 PM', 'Call-out', 'red'],
    ['V-20431', 'Bernard Kowalczyk', 'Companionship · North', 'Wed 9 to 12', 'Open', 'amber'],
    ['V-20436', 'Odette Reinholt', 'Respite · South', 'Thu 1 to 5 PM', 'Open', 'amber'],
    ['V-20440', 'New client, intake', 'Personal care · East', 'Fri 8 to 11', 'New', 'gray'],
  ];
  return (
    <Shell app="Home Care" org={careOrg} crumb={['Scheduling', 'Visit board']} search="Search clients, caregivers, visits" action="New visit" alerts={5}
      nav={careNav('Visit board')}
      side={<SidePlan label="Visits covered today" value="42 of 46" p={0.91} note="4 open shifts · 1 from a call-out" />}>
      <Main title="Visit board" sub="Tuesday, Oct 14 · 22 caregivers on shift · 46 visits · updated 30 seconds ago"
        tools={<><Seg items={['Day', 'Week', 'Map']} /><Btn icon="filter">All regions</Btn><Btn icon="cal">Oct 14</Btn></>}>
        <div className="flex gap-3.5">
          <Kpi label="Visits today" value="46" delta="17 done" sub="7 in progress · 18 to start · 4 open" p={0.37} icon="cal" />
          <Kpi label="In progress" value="7" delta="All checked in" t="blue" sub="Location matched at check-in" p={0.7} icon="pin" />
          <Kpi label="Started on time" value="94%" delta="+2 pt" t="amber" sub="Within 10 minutes, last 30 days" p={0.94} icon="clock" />
          <Kpi label="Open shifts" value="4" delta="1 today" t="red" sub="Call-out at 10:52 AM, East" p={0.09} icon="inbox" />
        </div>
        <Card className="flex-1" pad={false}>
          <div className="flex h-full flex-col">
            <div className="flex h-[36px] shrink-0 border-b border-line text-[11px] text-dim">
              <span className="flex w-[190px] shrink-0 items-center px-3.5 uppercase tracking-[0.08em]">Caregiver</span>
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
              {staff.map((p, r) => (
                <div key={p.n} className="relative flex flex-1 items-center border-b border-line last:border-b-0">
                  <span className="flex w-[190px] shrink-0 items-center gap-2.5 px-3.5">
                    <Av i={p.i} t={p.t} s={26} />
                    <span className="min-w-0 flex-1"><span className="block truncate text-[12.5px] font-medium text-white">{p.n}</span><span className="block truncate text-[10.5px] text-dim">{p.role}</span></span>
                    <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: solid[p.st] }} />
                  </span>
                  <span className="relative h-full flex-1">
                    {p.brk !== undefined && (
                      <span className="absolute inset-y-[9px] grid place-items-center rounded-[8px] border border-line text-[10.5px] text-dim" style={{ left: x(p.brk), width: w(1), backgroundImage: 'repeating-linear-gradient(135deg, rgba(255,255,255,0.06) 0 6px, transparent 6px 12px)' }}>Lunch</span>
                    )}
                    {p.ghost && (
                      <span className="absolute inset-y-[9px] flex flex-col justify-center rounded-[8px] border border-dashed border-accent/70 bg-accent/[0.08] px-2.5" style={{ left: x(14), width: w(3) }}>
                        <span className="truncate text-[11.5px] font-medium text-white">Agnes Holloway</span>
                        <span className="truncate text-[10.5px] text-accent-soft">Suggested match</span>
                      </span>
                    )}
                    {p.visits.map(([s, d, client, svc, t, state], j) => (
                      <span key={j} className="sc-pop absolute inset-y-[9px] flex overflow-hidden rounded-[8px] border" style={{ left: x(s), width: w(d), backgroundColor: `${solid[t]}${state === 'live' ? '45' : '22'}`, borderColor: state === 'live' ? solid[t] : `${solid[t]}55`, opacity: state === 'done' ? 0.55 : 1, animationDelay: `${r * 40 + j * 60}ms` }}>
                        <span className="w-[3px] shrink-0" style={{ backgroundColor: solid[t] }} />
                        <span className="flex min-w-0 flex-1 flex-col justify-center px-1.5">
                          <span className="truncate text-[11.5px] font-medium leading-tight text-white">{client}</span>
                          <span className="mt-0.5 truncate text-[10.5px] leading-tight" style={{ color: fg[t] }}>{svc}</span>
                        </span>
                        {state === 'live' && <span className="absolute bottom-0 left-0 h-[3px]" style={{ width: `${Math.min(1, (now - s) / d) * 100}%`, backgroundColor: solid[t] }} />}
                      </span>
                    ))}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex h-[34px] shrink-0 items-center gap-4 border-t border-line px-3.5 text-[11px] text-dim">
              {([['Personal care', 'blue'], ['Companionship', 'green'], ['Homemaker', 'amber'], ['Skilled nursing', 'violet'], ['Respite', 'red'], ['Therapy', 'gray']] as [string, Tone][]).map(([l, t]) => (
                <span key={l} className="flex items-center gap-1.5 whitespace-nowrap"><span className="h-2 w-2 rounded-[3px]" style={{ backgroundColor: solid[t] }} />{l}</span>
              ))}
              <span className="flex-1" />
              <span className="flex items-center gap-1.5 whitespace-nowrap"><span className="h-2.5 w-4 rounded-[3px] bg-white/15" />Verified</span>
              <span className="flex items-center gap-1.5 whitespace-nowrap"><span className="h-2.5 w-4 rounded-[3px] border border-dashed border-accent/70" />Suggested</span>
            </div>
          </div>
        </Card>
      </Main>
      <Rail>
        <RailTitle right="4 visits">Open shifts</RailTitle>
        <div className="flex flex-col gap-1.5">
          {open.map(([id, client, what, win, pr, t], i) => (
            <div key={id} className={`flex items-center gap-2.5 rounded-[10px] border px-2.5 py-2 ${i === 0 ? 'border-accent/40 bg-accent/10' : 'border-line bg-raised'}`}>
              <span className="h-8 w-[3px] shrink-0 rounded" style={{ backgroundColor: solid[t] }} />
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2"><span className="min-w-0 flex-1 truncate text-[12px] font-medium text-white">{client}</span><Tag t={t}>{pr}</Tag></span>
                <span className="mt-0.5 flex gap-2 text-[10.5px] text-dim"><span className="min-w-0 flex-1 truncate">{what}</span><span className="shrink-0 whitespace-nowrap">{win}</span></span>
              </span>
            </div>
          ))}
        </div>
        <RailTitle right={<Tag t="green" dot>Best match</Tag>}>Suggested caregiver</RailTitle>
        <div className="rounded-[12px] border border-line bg-raised p-3">
          <div className="flex items-center gap-2.5">
            <Av i="DA" t="violet" s={30} />
            <span className="min-w-0 flex-1"><span className="block text-[13px] font-medium text-white">Desmond Achebe</span><span className="block truncate text-[11px] text-dim">Caregiver · East · free 12:30 to 6 PM</span></span>
            <span className="grid h-7 w-7 place-items-center rounded-full border border-line text-muted"><Ico n="phone" s={13} /></span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2 border-t border-line pt-2.5 text-[10.5px] text-dim">
            <span><b className="block text-[12.5px] font-medium text-white">4.2 mi</b>From last visit</span>
            <span><b className="block text-[12.5px] font-medium text-white">6 visits</b>With this client</span>
            <span><b className="block text-[12.5px] font-medium text-white">31 h</b>Of 40 this week</span>
          </div>
          <div className="mt-3 flex gap-2">
            <span className="inline-flex h-[30px] flex-1 items-center justify-center rounded-[9px] bg-accent text-[12px] font-medium text-white">Offer shift</span>
            <Btn icon="users">3 others</Btn>
          </div>
        </div>
        <RailTitle right="4 of 4">Match rules met</RailTitle>
        <div className="flex flex-col">
          <Check done>Required skills: transfers, personal care</Check>
          <Check done>Credentials current through the visit date</Check>
          <Check done>Client preference: has worked here before</Check>
          <Check done>No overtime after this shift</Check>
        </div>
        <RailTitle right="3">Verification exceptions</RailTitle>
        <div className="flex flex-col">
          {[['M. Oyelaran', 'Check-out 14 min late', 'Review'], ['F. Balducci', 'Check-in away from address', 'Review'], ['A. Rahimi', 'Visit note not signed', 'Remind']].map(([c, what, act]) => (
            <div key={c} className="flex items-center gap-2 border-t border-line py-[6px] text-[12px] first:border-t-0">
              <span className="w-[78px] shrink-0 truncate text-white">{c}</span>
              <span className="min-w-0 flex-1 truncate text-[11px] text-dim">{what}</span>
              <span className="shrink-0 text-[11px] text-accent-soft">{act}</span>
            </div>
          ))}
        </div>
      </Rail>
    </Shell>
  );
}

export function CareClient() {
  const visits: [string, string, string, string, Tone, string, Tone, string, string, Tone][] = [
    ['Tue, Oct 14', '2:00 to 5:00 PM', 'Naomi Adeyemi', 'NA', 'red', 'Personal care', 'blue', 'Not started', 'Scheduled', 'gray'],
    ['Tue, Oct 14', '7:30 to 9:30 AM', 'Naomi Adeyemi', 'NA', 'red', 'Personal care', 'blue', '7:31 to 9:34 AM', 'Verified', 'green'],
    ['Mon, Oct 13', '2:00 to 5:00 PM', 'Naomi Adeyemi', 'NA', 'red', 'Personal care', 'blue', '2:04 to 5:01 PM', 'Verified', 'green'],
    ['Sat, Oct 11', '9:00 AM to 1:00 PM', 'Priscilla Gant', 'PG', 'green', 'Respite', 'red', '9:02 AM to 1:00 PM', 'Verified', 'green'],
    ['Fri, Oct 10', '2:00 to 5:00 PM', 'Gloria Estevez', 'GE', 'blue', 'Personal care', 'blue', '2:19 to 5:02 PM', 'Late start', 'amber'],
    ['Thu, Oct 9', '7:30 to 9:30 AM', 'Naomi Adeyemi', 'NA', 'red', 'Personal care', 'blue', '7:28 to 9:30 AM', 'Verified', 'green'],
    ['Wed, Oct 8', '2:00 to 5:00 PM', 'Naomi Adeyemi', 'NA', 'red', 'Personal care', 'blue', '2:01 PM, no check-out', 'Needs review', 'red'],
  ];
  const grid = 'grid grid-cols-[86px_124px_minmax(0,1fr)_106px_142px_108px]';
  return (
    <Shell app="Home Care" org={careOrg} crumb={['Care', 'Clients', 'Harold Whitaker']} search="Search clients, caregivers, visits" action="New visit" alerts={5}
      nav={careNav('Clients')}
      side={<SidePlan label="Authorization period" value="Day 14 of 31" p={0.45} note="Oct 1 to Oct 31 · renewal request due Oct 24" />}>
      <Main title="Harold Whitaker" sub="Client C-1187 · North region · personal care and respite · active since Feb 2025"
        tools={<><Seg items={['Overview', 'Care plan', 'Visits', 'Billing']} /><Btn icon="cal">Schedule</Btn><Btn icon="note">Add note</Btn></>}>
        <div className="flex gap-3.5">
          <Kpi label="Authorized hours used" value="62 / 80 h" delta="78%" t="amber" sub="Personal care, Oct 1 to Oct 31" p={0.775} icon="layers" />
          <Kpi label="Visits this month" value="24" delta="18 to go" t="blue" sub="42 planned in October" p={0.57} icon="cal" />
          <Kpi label="Verified visits" value="22 of 24" delta="2 to review" t="red" sub="1 late start · 1 missing check-out" p={0.92} icon="shield" />
          <Kpi label="Next visit" value="2:00 PM" delta="Today" sub="Naomi Adeyemi · personal care" p={0.5} icon="clock" />
        </div>
        <div className="flex min-h-0 flex-1 gap-3.5">
          <Card className="flex-1" pad={false} title="Visits" right={<span>Upcoming and last 7 days</span>}>
            <div className={`${grid} ${head}`}><span>Date</span><span>Planned</span><span>Caregiver</span><span>Service</span><span>Check in and out</span><span>Status</span></div>
            {visits.map(([date, plan, who, ini, at, svc, vt, actual, s, st], i) => (
              <div key={date + plan} className={`${grid} ${row} ${i === 0 ? 'bg-accent/[0.07]' : ''}`} style={{ animationDelay: `${i * 45}ms` }}>
                <span className="whitespace-nowrap text-white">{date}</span>
                <span className="truncate text-muted">{plan}</span>
                <span className="flex min-w-0 items-center gap-2 pr-2 text-muted"><Av i={ini} t={at} s={20} /><span className="truncate">{who}</span></span>
                <span><Tag t={vt}>{svc}</Tag></span>
                <span className={`truncate pr-2 tabular-nums ${st === 'red' ? 'text-accent-soft' : 'text-muted'}`}>{actual}</span>
                <span><Tag t={st} dot>{s}</Tag></span>
              </div>
            ))}
          </Card>
          <Card className="w-[236px] shrink-0" title="Care plan tasks" right="Each visit">
            <div className="-my-1 flex flex-col">
              <Check done>Bathing and grooming</Check>
              <Check done>Dressing assistance</Check>
              <Check done>Transfer with gait belt</Check>
              <Check done>Meal preparation</Check>
              <Check done>Medication reminder</Check>
              <Check done={false}>Light housekeeping</Check>
              <Check done={false}>Walk, 10 minutes</Check>
              <Check done={false}>Note changes in condition</Check>
            </div>
            <div className="mt-2 border-t border-line pt-2 text-[11px] leading-[1.4] text-dim">Showing this morning&apos;s visit. Plan reviewed Sep 22 by the care manager.</div>
          </Card>
        </div>
        <div className="flex h-[168px] shrink-0 gap-3.5">
          <Card className="flex-1" pad={false} title="Authorizations" right="Used of approved">
            <Bars lw={150} vw={96} items={[['Personal care · Oct', 0.775, 'amber', '62 of 80 h'], ['Respite · Oct to Dec', 0.375, 'blue', '18 of 48 h'], ['Personal care · Sep', 0.975, 'green', '78 of 80 h'], ['Personal care · Aug', 1, 'green', '80 of 80 h']]} />
          </Card>
          <Card className="w-[400px] shrink-0" pad={false} title="Care team" right="Last 90 days">
            <Lines lw={110} vw={60} items={[
              ['Naomi Adeyemi', 'Primary · home health aide', '71 visits'],
              ['Gloria Estevez', 'Backup · caregiver', '9 visits'],
              ['Priscilla Gant', 'Respite · home health aide', '6 visits'],
              ['Colette Faraday', 'Care manager', '3 reviews'],
            ]} />
          </Card>
        </div>
      </Main>
      <Rail>
        <RailTitle right={<Tag t="green" dot>Active</Tag>}>Client</RailTitle>
        <div className="rounded-[12px] border border-line bg-raised p-3 text-[12px]">
          <div className="flex items-center gap-2.5">
            <Av i="HW" t="blue" s={30} />
            <span className="min-w-0 flex-1"><span className="block text-[13px] font-medium text-white">Harold Whitaker</span><span className="block truncate text-[11px] text-dim">Age 84 · lives with spouse · North region</span></span>
          </div>
          <Pairs items={[['Family contact', 'Joanne Whitaker, daughter'], ['Payer', 'State waiver program'], ['Preferences', 'Morning visits, same aide'], ['Home access', 'Side door, key box']]} />
          <div className="mt-3 flex gap-2">
            <span className="inline-flex h-[30px] flex-1 items-center justify-center rounded-[9px] bg-accent text-[12px] font-medium text-white">Message family</span>
            <Btn icon="phone">Call</Btn>
          </div>
        </div>
        <RailTitle right="Visit notes">Activity</RailTitle>
        <Feed items={[
          ['green', 'Visit note', '9:34 AM', 'All morning tasks done. Client in good spirits and ate a full breakfast.', 'N. Adeyemi · verified 7:31 to 9:34'],
          ['amber', 'Authorization', 'Oct 13', '62 of 80 personal care hours used. At the planned rate the hours run out on Oct 27.', 'Renewal request due Oct 24'],
          ['red', 'Exception', 'Oct 8', 'No check-out recorded. Caregiver confirmed 5:00 PM by phone. Waiting for approval.', 'Held from billing'],
          ['blue', 'Care plan', 'Sep 22', 'Care manager added a daily 10 minute walk after the quarterly review.', 'C. Faraday · version 4'],
        ]} />
      </Rail>
    </Shell>
  );
}

export function CareAuth() {
  const rows: [string, string, string, string, Tone, number, string, string, string, Tone][] = [
    ['AU-3391', 'Harold Whitaker', 'State waiver program', 'Personal care', 'blue', 0.775, '62 of 80 h', 'Oct 31', 'Renewal due Oct 24', 'amber'],
    ['AU-3378', 'Agnes Holloway', 'Long-term care insurance', 'Personal care', 'blue', 0.96, '115 of 120 h', 'Oct 31', 'Near limit', 'red'],
    ['AU-3402', 'Odette Reinholt', 'State waiver program', 'Respite', 'red', 0.5, '24 of 48 h', 'Dec 31', 'Active', 'green'],
    ['AU-3365', 'Lena Friedman', 'Medicare Advantage plan', 'Skilled nursing', 'violet', 0.75, '9 of 12 visits', 'Nov 8', 'Active', 'green'],
    ['AU-3410', 'Bernard Kowalczyk', 'Private pay', 'Companionship', 'green', 0.4, '16 of 40 h', 'No end date', 'Service agreement', 'gray'],
    ['AU-3349', 'Arash Rahimi', 'Medicare Advantage plan', 'Therapy', 'gray', 1, '8 of 8 visits', 'Oct 17', 'Exhausted', 'red'],
    ['AU-3388', 'Inez Baptiste', 'Veterans program', 'Personal care', 'blue', 0.62, '56 of 90 h', 'Nov 30', 'Active', 'green'],
    ['AU-3415', 'Selma Marrero', 'State waiver program', 'Respite', 'red', 0, 'Requested 32 h', 'Pending', 'Awaiting payer', 'violet'],
  ];
  const grid = 'grid grid-cols-[72px_minmax(0,1fr)_112px_176px_78px_142px]';
  return (
    <Shell app="Home Care" org={careOrg} crumb={['Finance', 'Authorizations']} search="Search authorizations, clients, payers" action="New authorization" alerts={5}
      nav={careNav('Authorizations')}
      side={<SidePlan label="Visits billable as delivered" value="97%" p={0.97} note="22 of 814 visits held this period" />}>
      <Main title="Authorizations and billing" sub="212 active authorizations · 18 end within 30 days · 22 visits held from billing"
        tools={<><Seg items={['Active', 'Expiring', 'Pending', 'All']} /><Btn icon="filter">Payer: All</Btn><Btn icon="file">Export</Btn></>}>
        <div className="flex gap-3.5">
          <Kpi label="Active authorizations" value="212" delta="+6" t="blue" sub="164 clients · 5 payer types" p={0.8} icon="layers" />
          <Kpi label="Ending in 30 days" value="18" delta="7 not requested" t="amber" sub="Renewal requests to send" p={0.39} icon="cal" />
          <Kpi label="Over 90% used" value="9" delta="2 exhausted" t="red" sub="Coordinator alerted before the limit" p={0.22} icon="flag" />
          <Kpi label="Ready to bill" value="$86.4k" delta="792 visits" sub="Verified, noted and authorized" p={0.97} icon="wallet" />
        </div>
        <Card className="flex-1" pad={false} title="Authorizations" right={<span>1 to 8 of 212</span>}>
          <div className={`${grid} ${head}`}><span>Number</span><span>Client and payer</span><span>Service</span><span>Used of approved</span><span>Ends</span><span>Status</span></div>
          {rows.map(([id, client, payer, svc, vt, p, used, ends, s, t], i) => (
            <div key={id} className={`${grid} ${row} !py-[6px] ${i === 0 ? 'bg-accent/[0.07]' : ''}`} style={{ animationDelay: `${i * 45}ms` }}>
              <span className="font-mono text-[11.5px] text-muted">{id}</span>
              <span className="min-w-0 pr-3"><span className="block truncate font-medium leading-tight text-white">{client}</span><span className="block truncate text-[10.5px] leading-tight text-dim">{payer}</span></span>
              <span><Tag t={vt}>{svc}</Tag></span>
              <span className="flex min-w-0 items-center gap-2.5 pr-4"><span className="w-[56px] shrink-0"><Meter p={p} t={p >= 0.9 ? 'red' : p >= 0.75 ? 'amber' : 'green'} h={5} delay={i * 50} /></span><span className="truncate text-[11.5px] text-muted tabular-nums">{used}</span></span>
              <span className="whitespace-nowrap text-muted">{ends}</span>
              <span><Tag t={t} dot>{s}</Tag></span>
            </div>
          ))}
        </Card>
        <div className="flex h-[168px] shrink-0 gap-3.5">
          <Card className="flex-1" pad={false} title="Ready to bill by payer" right="This period">
            <Bars lw={160} items={[['State waiver program', 0.92, 'blue', '$38.2k'], ['Long-term care insurance', 0.45, 'violet', '$18.6k'], ['Private pay', 0.37, 'green', '$15.4k'], ['Medicare Advantage plans', 0.21, 'amber', '$8.9k'], ['Veterans program', 0.13, 'gray', '$5.3k']]} />
          </Card>
          <Card className="w-[400px] shrink-0" pad={false} title="Visits held from billing" right="22 visits">
            <Bars lw={150} vw={30} items={[['Visit note not signed', 0.9, 'amber', '9'], ['Missing check-out', 0.6, 'red', '6'], ['Outside planned window', 0.4, 'blue', '4'], ['No active authorization', 0.3, 'red', '3']]} />
          </Card>
        </div>
      </Main>
      <Rail>
        <RailTitle right={<Tag t="red" dot>Near limit</Tag>}>AU-3378</RailTitle>
        <div className="rounded-[12px] border border-line bg-raised p-3 text-[12px]">
          <div className="text-[13px] font-medium text-white">Agnes Holloway · personal care</div>
          <div className="mt-1 truncate text-dim">Long-term care insurance · Oct 1 to Oct 31</div>
          <div className="mt-3"><Meter p={0.96} t="red" h={6} /></div>
          <Pairs items={[['Approved', '120 h'], ['Delivered and verified', '115 h'], ['Scheduled, not delivered', '21 h'], ['Over the limit', '16 h']]} />
          <div className="mt-3 flex gap-2">
            <span className="inline-flex h-[30px] flex-1 items-center justify-center rounded-[9px] bg-accent text-[12px] font-medium text-white">Request more hours</span>
            <Btn icon="cal">Adjust</Btn>
          </div>
        </div>
        <RailTitle right="Today">Activity</RailTitle>
        <Feed items={[
          ['red', 'Limit', '9:20 AM', 'Scheduled visits for Agnes Holloway exceed the approved hours by 16. Coordinator notified.', 'AU-3378 · 5 visits affected'],
          ['amber', 'Renewal', '9:00 AM', 'Seven authorizations end within 30 days and have no renewal request yet.', 'List sent to intake'],
          ['green', 'Billing', '8:10 AM', 'Weekly batch for the state waiver program prepared for export.', '318 visits · $38,200'],
          ['blue', 'Approved', 'Oct 13', 'Payer approved 48 respite hours for Odette Reinholt through Dec 31.', 'AU-3402'],
        ]} />
      </Rail>
    </Shell>
  );
}

/* ========================================================== Landscaping */

const landOrg = 'Fennick & Yarrow Landscape Co.';
const landNav = (on: string): { title: string; items: NavItem[] }[] => {
  const it = (l: string, i: string, b?: string, bt?: Tone): NavItem => ({ l, i, b, bt, on: l === on });
  return [
    { title: 'Operations', items: [it('Routes today', 'route', '24'), it('Schedule', 'cal'), it('Season plan', 'layers'), it('Rain make-ups', 'swap', '5', 'amber')] },
    { title: 'Work', items: [it('Jobs and estimates', 'file', '17'), it('Contracts', 'shield', '148'), it('Properties', 'pin'), it('Customers', 'users')] },
    { title: 'Crews', items: [it('Crews and trucks', 'truck'), it('Time on site', 'clock'), it('Equipment', 'cog')] },
    { title: 'Finance', items: [it('Invoices', 'wallet', '11', 'red'), it('Job costing', 'chart'), it('Reports', 'line')] },
  ];
};

type Stop = [string, string, number, 'done' | 'live' | 'next', string];

export function LandRoutes() {
  const crews: { n: string; lead: string; truck: string; t: Tone; done: number; stops: Stop[] }[] = [
    { n: 'Maintenance North', lead: 'Rafael Ortega · 3 crew', truck: 'T-04', t: 'green', done: 3, stops: [
      ['Wexford Commons HOA', 'Mow, edge, blow', 90, 'done', '86 min'],
      ['Dr. Lindholm residence', 'Mow, edge, blow', 35, 'done', '41 min'],
      ['Pellham Office Park', 'Mow and bed weeding', 75, 'done', '72 min'],
      ['Tamsin Ridge entrance', 'Mow and shrub trim', 60, 'live', '38 min so far'],
      ['Okafor residence', 'Mow, edge, blow', 30, 'next', '1:10 PM'],
      ['St. Brendan School', 'Mow fields', 80, 'next', '2:00 PM'],
    ] },
    { n: 'Maintenance South', lead: 'Dwayne Pickett · 3 crew', truck: 'T-07', t: 'blue', done: 2, stops: [
      ['Harlan Creek Townhomes', 'Mow, edge, blow', 110, 'done', '124 min'],
      ['Varga residence', 'Mow, edge, blow', 30, 'done', '28 min'],
      ['Corvane Medical Plaza', 'Mow and bed weeding', 70, 'live', '51 min so far'],
      ['Eastbrook Church', 'Mow, edge, blow', 55, 'next', '12:50 PM'],
      ['Nakamura residence', 'Mow and hedge trim', 45, 'next', '2:05 PM'],
      ['Mill Pond Apartments', 'Mow common areas', 95, 'next', '3:00 PM'],
    ] },
    { n: 'Enhancement', lead: 'Sofia Brandt · 2 crew', truck: 'T-11', t: 'amber', done: 2, stops: [
      ['Wexford Commons HOA', 'Fertilizer, round 2', 60, 'done', '55 min'],
      ['Pellham Office Park', 'Mulch, 14 cu yd', 150, 'done', '171 min'],
      ['Abernethy residence', 'Seasonal color, 6 flats', 60, 'live', '22 min so far'],
      ['Corvane Medical Plaza', 'Fertilizer, round 2', 40, 'next', '1:30 PM'],
      ['Thackeray residence', 'Irrigation start-up', 45, 'next', '2:30 PM'],
      ['Eastbrook Church', 'Shrub pruning', 75, 'next', '3:30 PM'],
    ] },
    { n: 'Install', lead: 'Marcus Iwu · 4 crew', truck: 'T-02 + skid', t: 'violet', done: 2, stops: [
      ['Delacroix residence', 'Load pavers and base', 45, 'done', '50 min'],
      ['Delacroix residence', 'Patio base, compact', 180, 'done', '165 min'],
      ['Delacroix residence', 'Lay pavers, day 2 of 4', 240, 'live', '70 min so far'],
      ['Yard', 'Unload and restock', 30, 'next', '4:15 PM'],
    ] },
  ];
  const week: [string, string, string, Tone][] = [['Tue', '68°', 'Clear', 'green'], ['Wed', '71°', 'Clear', 'green'], ['Thu', '59°', 'Rain 80%', 'red'], ['Fri', '63°', 'Wet turf', 'amber'], ['Sat', '70°', 'Clear', 'green']];
  return (
    <Shell app="Crew Operations" org={landOrg} crumb={['Operations', 'Routes today']} search="Search properties, jobs, crews" action="New job" alerts={4}
      nav={landNav('Routes today')}
      side={<SidePlan label="Stops done today" value="9 of 22" p={0.41} note="4 crews out · on pace for 5:10 PM" />}>
      <Main title="Routes today" sub="Tuesday, May 12 · 4 crews · 22 stops · 68°F and clear · updated 1 minute ago"
        tools={<><Seg items={['Board', 'Map', 'List']} /><Btn icon="filter">All crews</Btn><Btn icon="cal">May 12</Btn></>}>
        <div className="flex gap-3.5">
          <Kpi label="Stops today" value="22" delta="9 done" sub="4 on site · 9 to go" p={0.41} icon="pin" />
          <Kpi label="Time on site" value="102%" delta="+2 pt" t="amber" sub="792 actual of 775 budgeted minutes" p={0.9} icon="clock" />
          <Kpi label="Crew hours booked" value="91%" delta="12 crew" t="blue" sub="Of 96 paid hours today" p={0.91} icon="users" />
          <Kpi label="Rain make-ups" value="5" delta="Thu at risk" t="red" sub="From May 7 · 3 placed this week" p={0.6} icon="swap" />
        </div>
        <div className="flex min-h-0 flex-1 gap-3">
          {crews.map((c, ci) => (
            <div key={c.n} className="flex min-w-0 flex-1 flex-col rounded-[14px] border border-line bg-base/50 p-2.5">
              <div className="px-1 pb-2.5 pt-1">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: solid[c.t] }} />
                  <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-white">{c.n}</span>
                  <span className="shrink-0 text-[11px] text-dim tabular-nums">{c.done} of {c.stops.length}</span>
                </div>
                <div className="mt-0.5 flex gap-2 text-[10.5px] text-dim"><span className="min-w-0 flex-1 truncate">{c.lead}</span><span className="shrink-0 whitespace-nowrap">{c.truck}</span></div>
                <div className="mt-2"><Meter p={c.done / c.stops.length} t={c.t} h={4} delay={ci * 60} /></div>
              </div>
              <div className="flex flex-col gap-2">
                {c.stops.map(([prop, svc, budget, state, actual], j) => (
                  <div key={prop + svc} className={`sc-pop rounded-[11px] border p-2.5 ${state === 'live' ? 'border-accent/50 bg-accent/10' : 'border-line bg-raised'}`} style={{ animationDelay: `${ci * 70 + j * 60}ms`, opacity: state === 'done' ? 0.62 : 1 }}>
                    <div className="flex items-center gap-2">
                      <span className="w-4 shrink-0 text-[11px] text-dim tabular-nums">{j + 1}</span>
                      <span className="min-w-0 flex-1 truncate text-[12.5px] font-medium leading-tight text-white">{prop}</span>
                      {state === 'done' && <Ico n="check" s={13} className="text-emerald-400" />}
                    </div>
                    <div className="mt-1 truncate pl-6 text-[11px] leading-tight text-muted">{svc}</div>
                    <div className="mt-1.5 flex items-center gap-2 pl-6 text-[10.5px] leading-tight text-dim">
                      <span className="shrink-0 whitespace-nowrap tabular-nums">Budget {budget} min</span>
                      <span className="flex-1" />
                      <span className={`truncate tabular-nums ${state === 'live' ? 'font-medium text-accent-soft' : state === 'done' && parseInt(actual, 10) > budget * 1.1 ? 'text-amber-300' : ''}`}>{actual}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Main>
      <Rail>
        <RailTitle right="Next 5 days">Weather</RailTitle>
        <div className="rounded-[12px] border border-line bg-raised p-3">
          <div className="grid grid-cols-5 gap-1.5 text-center">
            {week.map(([d, temp, cond, t], i) => (
              <span key={d} className={`rounded-[8px] border px-1 py-1.5 ${i === 0 ? 'border-white/25 bg-white/[0.06]' : 'border-line'}`}>
                <span className="block text-[10.5px] text-dim">{d}</span>
                <span className="block text-[13px] font-medium text-white tabular-nums">{temp}</span>
                <span className="mx-auto mt-1 block h-1.5 w-1.5 rounded-full" style={{ backgroundColor: solid[t] }} />
              </span>
            ))}
          </div>
          <div className="mt-2.5 border-t border-line pt-2.5 text-[11.5px] leading-[1.45] text-muted">Rain is likely Thursday. 31 mowing stops are planned that day. The plan below moves 19 to Wednesday and Friday.</div>
          <div className="mt-3 flex gap-2">
            <span className="inline-flex h-[30px] flex-1 items-center justify-center rounded-[9px] bg-accent text-[12px] font-medium text-white">Review rain plan</span>
            <Btn icon="mail">Notify</Btn>
          </div>
        </div>
        <RailTitle right="Thursday, May 14">Rain plan</RailTitle>
        <div className="flex flex-col">
          {[['Move to Wednesday', '8 stops', 'Crews North and South'], ['Move to Friday', '11 stops', 'After 10 AM, wet turf'], ['Saturday make-up', '7 stops', 'One crew, overtime'], ['Keep Thursday', '5 stops', 'Pruning, no mowing']].map(([a, n, note]) => (
            <div key={a} className="flex items-center gap-2 border-t border-line py-[6px] text-[12px] first:border-t-0">
              <span className="min-w-0 flex-1"><span className="block truncate leading-tight text-white">{a}</span><span className="block truncate text-[10.5px] leading-tight text-dim">{note}</span></span>
              <span className="shrink-0 text-white tabular-nums">{n}</span>
            </div>
          ))}
        </div>
        <RailTitle right="Today">Crew activity</RailTitle>
        <Feed items={[
          ['amber', 'Over budget', '11:32 AM', 'Mulch at Pellham Office Park took 171 minutes against 150 budgeted.', 'Enhancement · note: bed access'],
          ['green', 'Checked out', '11:05 AM', 'Maintenance North finished Pellham Office Park with 4 photos.', '72 of 75 min'],
          ['blue', 'Customer', '10:40 AM', 'Okafor residence asked to skip the back lawn this week.', 'Added to the stop notes'],
        ]} />
      </Rail>
    </Shell>
  );
}

export function LandJobs() {
  const rows: [string, string, string, string, Tone, string, string, string, string, Tone][] = [
    ['J-2291', 'Paver patio and seat wall', 'Delacroix residence', 'Install', 'violet', 'Install', '$38,600', 'May 11 to 14', 'In progress', 'blue'],
    ['E-1184', 'Front entry renovation', 'Tamsin Ridge HOA', 'Install', 'violet', 'Unassigned', '$24,900', 'Sent May 6', 'Follow up', 'amber'],
    ['J-2296', 'Spring mulch, 46 cu yd', 'Harlan Creek Townhomes', 'Enhancement', 'amber', 'Enhancement', '$5,290', 'May 13', 'Scheduled', 'gray'],
    ['E-1189', 'Drainage and regrade, rear yard', 'Abernethy residence', 'Install', 'violet', 'Unassigned', '$11,450', 'Sent May 9', 'Sent', 'blue'],
    ['J-2288', 'Irrigation repair, zone 4 and 6', 'Corvane Medical Plaza', 'Irrigation', 'blue', 'Enhancement', '$1,860', 'May 8', 'Ready to invoice', 'green'],
    ['E-1191', 'Maintenance contract, 2026 season', 'Mill Pond Apartments', 'Contract', 'green', 'Maint. South', '$31,200 / yr', 'Draft', 'Draft', 'gray'],
    ['J-2284', 'Tree and shrub planting, 22 units', 'St. Brendan School', 'Install', 'violet', 'Install', '$9,740', 'May 4 to 5', 'Invoiced', 'green'],
    ['E-1178', 'Sod replacement, 2,400 sq ft', 'Varga residence', 'Enhancement', 'amber', 'Unassigned', '$4,380', 'Sent Apr 28', 'Expired soon', 'red'],
  ];
  const grid = 'grid grid-cols-[62px_minmax(0,1fr)_100px_98px_92px_92px_124px]';
  return (
    <Shell app="Crew Operations" org={landOrg} crumb={['Work', 'Jobs and estimates']} search="Search jobs, estimates, properties" action="New estimate" alerts={4}
      nav={landNav('Jobs and estimates')}
      side={<SidePlan label="May one-time work" value="$61k / $90k" p={0.68} note="68% of the month target · 19 days left" />}>
      <Main title="Jobs and estimates" sub="17 open estimates · 6 jobs in progress · $142,600 waiting on customers"
        tools={<><Seg items={['All', 'Estimates', 'Jobs']} /><Btn icon="filter">Type: All</Btn><Btn icon="file">Export</Btn></>}>
        <div className="flex gap-3.5">
          <Kpi label="Open estimates" value="17" delta="$142.6k" t="blue" sub="8 sent · 3 need a follow up" p={0.55} icon="file" />
          <Kpi label="Won this month" value="9" delta="$61.3k" sub="Close rate 47% over 90 days" p={0.68} icon="check" />
          <Kpi label="Jobs in progress" value="6" delta="1 over hours" t="amber" sub="2 install · 4 enhancement" p={0.5} icon="truck" />
          <Kpi label="Ready to invoice" value="4" delta="$12.7k" t="red" sub="Oldest finished 4 days ago" p={0.3} icon="wallet" />
        </div>
        <Card className="flex-1" pad={false} title="Estimates and one-time jobs" right={<span>1 to 8 of 31</span>}>
          <div className={`${grid} ${head}`}><span>Number</span><span>Work and property</span><span>Type</span><span>Crew</span><span>Value</span><span>Date</span><span>Status</span></div>
          {rows.map(([id, work, prop, type, tt, crew, val, date, s, t], i) => (
            <div key={id} className={`${grid} ${row} !py-[6px] ${i === 0 ? 'bg-accent/[0.07]' : ''}`} style={{ animationDelay: `${i * 45}ms` }}>
              <span className="font-mono text-[11.5px] text-muted">{id}</span>
              <span className="min-w-0 pr-3"><span className="block truncate font-medium leading-tight text-white">{work}</span><span className="block truncate text-[10.5px] leading-tight text-dim">{prop}</span></span>
              <span><Tag t={tt}>{type}</Tag></span>
              <span className={`truncate pr-2 ${crew === 'Unassigned' ? 'text-dim' : 'text-muted'}`}>{crew}</span>
              <span className="truncate tabular-nums text-white">{val}</span>
              <span className="truncate pr-1 text-muted">{date}</span>
              <span><Tag t={t} dot>{s}</Tag></span>
            </div>
          ))}
        </Card>
        <div className="flex h-[168px] shrink-0 gap-3.5">
          <Card className="flex-1" pad={false} title="Open estimates by stage" right="17 · $142.6k">
            <Bars items={[['Draft', 0.4, 'gray', '4 · $38.4k'], ['Sent', 0.8, 'blue', '8 · $61.9k'], ['Follow up', 0.3, 'amber', '3 · $33.2k'], ['Approved, to schedule', 0.2, 'green', '2 · $9.1k']]} lw={140} vw={84} />
          </Card>
          <Card className="w-[400px] shrink-0" pad={false} title="Labor hours against budget" right="Active jobs">
            <Bars lw={140} vw={84} items={[['Paver patio, Delacroix', 0.74, 'blue', '71 of 96 h'], ['Planting, St. Brendan', 1, 'red', '58 of 52 h'], ['Irrigation, Corvane', 0.88, 'green', '7 of 8 h'], ['Mulch, Pellham', 0.95, 'amber', '5.7 of 5 h']]} />
          </Card>
        </div>
      </Main>
      <Rail>
        <RailTitle right={<Tag t="blue" dot>In progress</Tag>}>J-2291</RailTitle>
        <div className="rounded-[12px] border border-line bg-raised p-3 text-[12px]">
          <div className="text-[13px] font-medium text-white">Paver patio and seat wall</div>
          <div className="mt-1 truncate text-dim">Delacroix residence · from estimate E-1162</div>
          <Pairs items={[['Contract value', '$38,600.00'], ['Labor', '71 of 96 h'], ['Materials', '$6,905 of $8,420'], ['Deposit received', '$11,580.00']]} />
          <div className="mt-3"><Meter p={0.74} t="blue" h={5} /></div>
          <div className="mt-1.5 text-[11px] text-dim">Day 2 of 4 · 74% of labor budget used</div>
          <div className="mt-3 flex gap-2">
            <span className="inline-flex h-[30px] flex-1 items-center justify-center rounded-[9px] bg-accent text-[12px] font-medium text-white">Open job</span>
            <Btn icon="plus">Change order</Btn>
          </div>
        </div>
        <RailTitle right="Today">Activity</RailTitle>
        <Feed items={[
          ['blue', 'Estimate', '10:15 AM', 'Abernethy residence opened the drainage estimate for the second time.', 'E-1189 · $11,450'],
          ['amber', 'Follow up', '9:00 AM', 'Front entry renovation has had no reply for 6 days. Task created for the estimator.', 'E-1184 · Tamsin Ridge HOA'],
          ['green', 'Completed', 'May 8', 'Irrigation repair closed with photos. Invoice draft created from actual parts and hours.', 'J-2288 · $1,860'],
          ['red', 'Hours', 'May 5', 'Planting at St. Brendan School finished 6 hours over the labor budget.', 'J-2284 · 58 of 52 h'],
        ]} />
      </Rail>
    </Shell>
  );
}

export function LandSeason() {
  const months = ['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'];
  const weeks = 36;
  const nowWk = 9.3;
  const plan: [string, string, Tone, [number, number][], string][] = [
    ['Spring cleanup', '148 properties', 'amber', [[1, 5]], '148 of 148'],
    ['Weekly mowing', '141 properties', 'green', [[5, 28]], '646 of 3,948'],
    ['Fertilizer and weed control', '5 rounds · 96 properties', 'blue', [[4, 2], [10, 2], [16, 2], [22, 2], [28, 2]], '131 of 480'],
    ['Mulch', '88 properties', 'violet', [[6, 5]], '52 of 88'],
    ['Irrigation start-up and shutdown', '64 systems', 'blue', [[5, 3], [30, 3]], '61 of 128'],
    ['Shrub pruning', '2 rounds · 112 properties', 'gray', [[12, 3], [26, 3]], '0 of 224'],
    ['Seasonal color', '2 rotations · 37 properties', 'red', [[8, 2], [24, 2]], '21 of 74'],
    ['Aeration and overseeding', '73 properties', 'amber', [[24, 4]], '0 of 73'],
    ['Leaf removal and fall cleanup', '148 properties', 'violet', [[30, 6]], '0 of 296'],
  ];
  return (
    <Shell app="Crew Operations" org={landOrg} crumb={['Operations', 'Season plan']} search="Search contracts, services, properties" action="New contract" alerts={4}
      nav={landNav('Season plan')}
      side={<SidePlan label="Season visits done" value="1,059 of 5,459" p={0.18} note="Week 10 of 36 · 5 visits behind plan" />}>
      <Main title="Season plan" sub="2026 season · 148 maintenance contracts · March to November · week 10 of 36"
        tools={<><Seg items={['Services', 'Contracts', 'Crews']} /><Btn icon="filter">All contracts</Btn><Btn icon="cal">2026</Btn></>}>
        <div className="flex gap-3.5">
          <Kpi label="Maintenance contracts" value="148" delta="+11" t="blue" sub="97 residential · 51 commercial" p={0.74} icon="shield" />
          <Kpi label="Visits this week" value="204" delta="31 on Thu" t="amber" sub="141 mowing · 63 other services" p={0.62} icon="cal" />
          <Kpi label="Behind plan" value="5" delta="Rain May 7" t="red" sub="Make-up visits still to place" p={0.12} icon="swap" />
          <Kpi label="Recurring billing, May" value="$96.8k" delta="148 invoices" sub="Monthly installments, sent May 1" p={0.88} icon="wallet" />
        </div>
        <Card className="flex-1" pad={false} title="Services by week" right={<>{([['Done', 'bg-white/20'], ['Planned', 'bg-white/45']] as [string, string][]).map(([l, c]) => <span key={l} className="flex items-center gap-1.5"><span className={`h-2 w-4 rounded-[3px] ${c}`} />{l}</span>)}</>}>
          <div className="flex h-full flex-col">
            <div className="flex h-[30px] shrink-0 border-b border-line text-[11px] text-dim">
              <span className="flex w-[232px] shrink-0 items-center px-4 uppercase tracking-[0.08em]">Service</span>
              <span className="flex flex-1">
                {months.map((m, i) => <span key={m} className={`flex flex-1 items-center border-l border-line px-2 ${i === 2 ? 'text-white' : ''}`}>{m}</span>)}
              </span>
              <span className="flex w-[98px] shrink-0 items-center justify-end border-l border-line px-3 uppercase tracking-[0.08em]">Visits</span>
            </div>
            <div className="relative flex min-h-0 flex-1 flex-col">
              <div className="pointer-events-none absolute inset-y-0 left-[232px] right-[98px] flex">
                {months.map((m, i) => <span key={m} className={`flex-1 border-l border-line ${i === 2 ? 'bg-accent/[0.04]' : ''}`} />)}
              </div>
              <div className="pointer-events-none absolute inset-y-0 z-10 w-px bg-accent" style={{ left: `calc(232px + (100% - 330px) * ${nowWk / weeks})` }} />
              {plan.map(([svc, scope, t, spans, visits], r) => (
                <div key={svc} className="relative flex flex-1 items-center border-b border-line last:border-b-0">
                  <span className="w-[232px] shrink-0 px-4"><span className="block truncate text-[12.5px] font-medium leading-tight text-white">{svc}</span><span className="block truncate text-[10.5px] leading-tight text-dim">{scope}</span></span>
                  <span className="relative h-full flex-1">
                    {spans.map(([s, d], j) => {
                      const donePart = Math.max(0, Math.min(1, (nowWk - s) / d));
                      return (
                        <span key={j} className="sc-pop absolute inset-y-[9px] overflow-hidden rounded-[7px] border" style={{ left: `${(s / weeks) * 100}%`, width: `calc(${(d / weeks) * 100}% - 3px)`, backgroundColor: `${solid[t]}26`, borderColor: `${solid[t]}66`, animationDelay: `${r * 40 + j * 50}ms` }}>
                          <span className="absolute inset-y-0 left-0" style={{ width: `${donePart * 100}%`, backgroundColor: `${solid[t]}8c` }} />
                        </span>
                      );
                    })}
                  </span>
                  <span className="w-[98px] shrink-0 px-3 text-right text-[11.5px] text-muted tabular-nums">{visits}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
        <div className="flex h-[168px] shrink-0 gap-3.5">
          <Card className="flex-1" pad={false} title="Crew capacity by month" right="Booked of available hours">
            <Bars lw={64} vw={96} items={[['May', 0.94, 'red', '1,810 of 1,920 h'], ['June', 0.86, 'amber', '1,650 of 1,920 h'], ['July', 0.78, 'green', '1,500 of 1,920 h'], ['August', 0.76, 'green', '1,460 of 1,920 h'], ['September', 0.91, 'amber', '1,750 of 1,920 h']]} />
          </Card>
          <Card className="w-[400px] shrink-0" pad={false} title="Contracts by plan" right="148">
            <Bars lw={150} vw={64} items={[['Full service, 12 payments', 0.82, 'blue', '71'], ['Mowing only, per visit', 0.48, 'green', '42'], ['Commercial, monthly', 0.33, 'violet', '29'], ['Seasonal, prepaid', 0.07, 'gray', '6']]} />
          </Card>
        </div>
      </Main>
      <Rail>
        <RailTitle right={<Tag t="amber" dot>Week 10</Tag>}>This week</RailTitle>
        <div className="rounded-[12px] border border-line bg-raised p-3 text-[12px]">
          <div className="text-[13px] font-medium text-white">May 11 to May 16</div>
          <div className="mt-1 truncate text-dim">204 visits planned · 4 crews · rain likely Thursday</div>
          <Pairs items={[['Weekly mowing', '141 visits'], ['Mulch', '18 properties'], ['Fertilizer, round 2', '38 properties'], ['Seasonal color', '7 properties']]} />
          <div className="mt-3 flex gap-2">
            <span className="inline-flex h-[30px] flex-1 items-center justify-center rounded-[9px] bg-accent text-[12px] font-medium text-white">Build routes</span>
            <Btn icon="swap">Make-ups</Btn>
          </div>
        </div>
        <RailTitle right="5 visits">Behind plan</RailTitle>
        <div className="flex flex-col">
          {[['Mill Pond Apartments', 'Mowing · missed May 7', 'Sat'], ['Eastbrook Church', 'Mowing · missed May 7', 'Sat'], ['Nakamura residence', 'Mulch · access blocked', 'Open'], ['Varga residence', 'Mowing · missed May 7', 'Open'], ['Thackeray residence', 'Fertilizer · wind hold', 'Open']].map(([p, why, when]) => (
            <div key={p} className="flex items-center gap-2 border-t border-line py-[6px] text-[12px] first:border-t-0">
              <span className="min-w-0 flex-1"><span className="block truncate leading-tight text-white">{p}</span><span className="block truncate text-[10.5px] leading-tight text-dim">{why}</span></span>
              <span className={`shrink-0 text-[11px] ${when === 'Open' ? 'text-accent-soft' : 'text-muted'}`}>{when}</span>
            </div>
          ))}
        </div>
        <RailTitle right="Season">Activity</RailTitle>
        <Feed items={[
          ['green', 'Completed', 'May 9', 'Spring cleanup finished on all 148 contracts, 4 days later than planned.', '148 of 148 visits'],
          ['blue', 'Contract', 'May 6', 'Mill Pond Apartments asked for a full service proposal for next season.', 'E-1191 · draft'],
          ['amber', 'Capacity', 'May 4', 'May is booked at 94% of crew hours. New one-time work goes to June.', '110 hours open'],
        ]} />
      </Rail>
    </Shell>
  );
}

/* -------------------------------------------------------------- Registry */

export const industryScreensD: Record<string, { Screen: ComponentType; caption: string }> = {
  'legal-case-management-software': { Screen: LegalMatters, caption: 'Example matter list of a law firm with the lead attorney, fee arrangement, next deadline and stage of each open matter.' },
  'legal-case-management-software-matter': { Screen: LegalMatter, caption: 'Example matter record with deadlines and tasks, parties, recent time entries, documents and the fee arrangement.' },
  'legal-case-management-software-billing': { Screen: LegalBilling, caption: 'Example billing view with pre-bills for hourly and flat fee matters, time tracked on contingency matters and receivables by age.' },
  'home-health-software': { Screen: CareBoard, caption: 'Example visit board of a home care agency with the day of each caregiver, open shifts and a suggested caregiver for an uncovered visit.' },
  'home-health-software-client': { Screen: CareClient, caption: 'Example client record with planned and verified visits, care plan tasks, authorized hours and the care team.' },
  'home-health-software-authorizations': { Screen: CareAuth, caption: 'Example authorization list with hours used against hours approved, end dates and the visits held from billing.' },
  'landscaping-business-software': { Screen: LandRoutes, caption: 'Example route board of a landscaping company with the stops of each crew, budgeted and actual time on site and the rain plan.' },
  'landscaping-business-software-jobs': { Screen: LandJobs, caption: 'Example list of estimates and one-time jobs with crew, value, status and labor hours against budget.' },
  'landscaping-business-software-season': { Screen: LandSeason, caption: 'Example season plan with each recurring service by week from March to November and crew capacity by month.' },
};
