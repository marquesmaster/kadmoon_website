/**
 * Back office screens: procurement, HR and contracts. Same fixed 1440 x 900
 * design size and helpers as ./screens. All names, companies and figures are
 * fictional sample data.
 */
import { Shell, Main, Rail, RailTitle, Feed, SidePlan, Card, Kpi, Tag, Meter, Av, Btn, Seg, solid, type Tone } from './screens';

const row = 'sc-pop items-center border-t border-line px-4 py-[7px] text-[12.5px]';
const head = 'px-4 py-2 text-[11px] uppercase tracking-[0.08em] text-dim';

function Bars({ items }: { items: [string, number, Tone, string][] }) {
  return (
    <div className="flex h-full flex-col justify-between px-4 py-3">
      {items.map(([n, p, t, v], i) => (
        <div key={n} className="flex items-center gap-2.5 text-[12px] leading-[18px]">
          <span className="w-[132px] shrink-0 truncate text-white">{n}</span>
          <Meter p={p} t={t} h={6} delay={i * 60} />
          <span className="w-[74px] shrink-0 truncate text-right text-[11px] text-dim">{v}</span>
        </div>
      ))}
    </div>
  );
}

/* ---------------------------------------------------------- Procurement */

export function Procurement() {
  const rows: [string, string, string, string, string, string, string, Tone][] = [
    ['PO-7741', 'Corrugated sheets, 40 pallets', 'Northgate Paper Supply', 'Production', '$18,420', 'Aug 14', 'Awaiting approval', 'amber'],
    ['PO-7739', 'Hydraulic seals and hoses', 'Bexley Industrial Parts', 'Maintenance', '$2,960', 'Aug 13', 'Approved', 'blue'],
    ['PO-7736', 'Stretch film, 120 rolls', 'Lakeview Packaging', 'Warehouse', '$4,180', 'Aug 12', 'Sent to vendor', 'blue'],
    ['PO-7733', 'Laptops, 6 units', 'Corbin Office Systems', 'IT', '$9,540', 'Aug 12', 'Partially received', 'violet'],
    ['PO-7730', 'Forklift annual service', 'Marlow Lift Services', 'Warehouse', '$3,300', 'Aug 11', 'Received', 'green'],
    ['PO-7728', 'Printing inks, 4 colors', 'Halden Color Works', 'Production', '$6,720', 'Aug 10', 'Invoice mismatch', 'red'],
    ['PO-7725', 'Safety gloves and vests', 'Bexley Industrial Parts', 'Operations', '$1,140', 'Aug 9', 'Received', 'green'],
    ['PO-7721', 'Pallet racking, bay 12', 'Stonefield Storage', 'Warehouse', '$12,800', 'Aug 8', 'Closed', 'gray'],
  ];
  const grid = 'grid grid-cols-[76px_minmax(0,1fr)_170px_104px_84px_72px_138px]';
  return (
    <Shell app="Procurement" org="Redwood Packaging Co." crumb={['Procurement', 'Purchase orders']} search="Search orders, vendors, items" action="New requisition" alerts={5}
      nav={[
        { title: 'Purchasing', items: [{ l: 'Overview', i: 'grid' }, { l: 'Requisitions', i: 'inbox', b: '9', bt: 'red' }, { l: 'Purchase orders', i: 'file', on: true, b: '38' }, { l: 'Receiving', i: 'box' }] },
        { title: 'Vendors', items: [{ l: 'Vendor register', i: 'building', b: '142' }, { l: 'Contracts', i: 'shield' }, { l: 'Price lists', i: 'layers' }] },
        { title: 'Finance', items: [{ l: 'Invoice matching', i: 'checkSq', b: '3', bt: 'amber' }, { l: 'Budgets', i: 'chart' }, { l: 'Settings', i: 'cog' }] },
      ]}
      side={<SidePlan label="Orders with a requisition" value="96%" p={0.96} note="Target 95% · 2 direct orders in July" />}>
      <Main title="Purchase orders" sub="38 open · 6 awaiting approval · $214,600 committed this month"
        tools={<><Seg items={['Open', 'Received', 'All']} /><Btn icon="filter">Department: All</Btn><Btn icon="file">Export</Btn></>}>
        <div className="flex gap-3.5">
          <Kpi label="Committed this month" value="$214.6k" delta="+8%" t="blue" sub="Budget $260k · 83% used" p={0.83} icon="chart" />
          <Kpi label="Awaiting approval" value="6" delta="2 over limit" t="amber" sub="Oldest 2 days" p={0.3} icon="checkSq" />
          <Kpi label="Invoice mismatches" value="3" delta="$1,240" t="red" sub="Held from payment" p={0.15} icon="flag" />
          <Kpi label="Approval time" value="0.8 days" delta="-0.3 d" sub="Median, last 30 days" p={0.4} icon="clock" />
        </div>
        <Card className="flex-1" pad={false} title="Open and recent" right={<span>1 to 8 of 38</span>}>
          <div className={`${grid} ${head}`}><span>Order</span><span>Description</span><span>Vendor</span><span>Department</span><span>Amount</span><span>Date</span><span>Status</span></div>
          {rows.map(([id, desc, vendor, dept, amount, date, s, t], i) => (
            <div key={id} className={`${grid} ${row} ${i === 0 ? 'bg-accent/[0.07]' : ''}`} style={{ animationDelay: `${i * 45}ms` }}>
              <span className="font-mono text-[11.5px] text-muted">{id}</span>
              <span className="truncate pr-3 font-medium text-white">{desc}</span>
              <span className="truncate pr-3 text-muted">{vendor}</span>
              <span className="truncate text-muted">{dept}</span>
              <span className="tabular-nums text-white">{amount}</span>
              <span className="whitespace-nowrap text-muted">{date}</span>
              <span><Tag t={t} dot>{s}</Tag></span>
            </div>
          ))}
        </Card>
        <div className="flex h-[168px] shrink-0 gap-3.5">
          <Card className="flex-1" pad={false} title="Spend by category" right="August">
            <Bars items={[['Raw materials', 0.86, 'blue', '$118,400'], ['Maintenance parts', 0.42, 'amber', '$31,900'], ['Packaging supplies', 0.34, 'violet', '$26,100'], ['IT equipment', 0.27, 'green', '$21,300'], ['Services', 0.2, 'gray', '$16,900']]} />
          </Card>
          <Card className="w-[400px] shrink-0" pad={false} title="Vendor delivery on time" right="Last 90 days">
            <Bars items={[['Northgate Paper', 0.97, 'green', '97%'], ['Lakeview Packaging', 0.93, 'green', '93%'], ['Bexley Industrial', 0.88, 'amber', '88%'], ['Halden Color Works', 0.74, 'red', '74%'], ['Corbin Office', 0.91, 'green', '91%']]} />
          </Card>
        </div>
      </Main>
      <Rail>
        <RailTitle right={<Tag t="amber" dot>Awaiting approval</Tag>}>PO-7741</RailTitle>
        <div className="rounded-[12px] border border-line bg-raised p-3 text-[12px]">
          <div className="truncate text-[13px] font-medium text-white">Corrugated sheets, 40 pallets</div>
          <div className="mt-1 text-dim">Northgate Paper Supply · Net 30</div>
          <div className="mt-3 grid grid-cols-2 gap-y-2 text-muted">
            <span>Amount</span><span className="text-right tabular-nums text-white">$18,420</span>
            <span>Approval limit</span><span className="text-right tabular-nums">$15,000</span>
            <span>Budget left</span><span className="text-right tabular-nums">$45,400</span>
            <span>Needed by</span><span className="text-right">Aug 22</span>
          </div>
          <div className="mt-3 flex gap-2">
            <span className="inline-flex h-[30px] flex-1 items-center justify-center rounded-[9px] bg-accent text-[12px] font-medium text-white">Approve</span>
            <Btn>Return</Btn>
          </div>
        </div>
        <RailTitle right="Today">Activity</RailTitle>
        <Feed items={[
          ['amber', 'Approval', '10:20 AM', 'PO-7741 is over the department limit and was routed to the plant manager.', 'Requested by Ana Ribeiro'],
          ['red', 'Matching', '9:48 AM', 'Invoice for PO-7728 is $420 above the order. Payment is on hold.', 'Halden Color Works'],
          ['green', 'Receiving', '9:10 AM', 'PO-7730 received in full at the warehouse dock.', 'Signed by Tom Keller'],
          ['blue', 'Vendor', 'Aug 12', 'Lakeview Packaging confirmed delivery for Aug 19.', 'PO-7736'],
        ]} />
      </Rail>
    </Shell>
  );
}

/* ------------------------------------------------------------------ HR */

export function People() {
  const rows: [string, string, Tone, string, string, string, string, string, Tone][] = [
    ['Grace Lin', 'GL', 'blue', 'Design', 'Vacation', 'Aug 18 to Aug 22', '5 days', 'Awaiting manager', 'amber'],
    ['Omar Haddad', 'OH', 'violet', 'Testing', 'Sick leave', 'Aug 13', '1 day', 'Approved', 'green'],
    ['Maya Brooks', 'MB', 'red', 'Finance', 'Vacation', 'Sep 2 to Sep 12', '9 days', 'Awaiting manager', 'amber'],
    ['Tom Keller', 'TK', 'amber', 'Field Eng.', 'Personal day', 'Aug 15', '1 day', 'Approved', 'green'],
    ['Ana Ribeiro', 'AR', 'green', 'Sales', 'Vacation', 'Aug 25 to Aug 29', '5 days', 'Conflict', 'red'],
    ['Daniel Ortiz', 'DO', 'blue', 'Field Eng.', 'Parental leave', 'Oct 1 to Nov 26', '40 days', 'Approved', 'green'],
    ['Priya Nair', 'PN', 'violet', 'Finance', 'Vacation', 'Aug 29', '1 day', 'Approved', 'green'],
    ['Marcus Hale', 'MH', 'red', 'Design', 'Training', 'Aug 20 to Aug 21', '2 days', 'Awaiting HR', 'blue'],
  ];
  const grid = 'grid grid-cols-[minmax(0,1fr)_104px_118px_150px_70px_140px]';
  const cal: [string, Record<number, Tone>][] = [
    ['Design', { 5: 'amber', 6: 'amber', 7: 'amber', 8: 'amber', 9: 'amber', 7.5: 'blue' }],
    ['Field Eng.', { 4: 'green' }],
    ['Finance', { 12: 'green' }],
    ['Sales', { 10: 'red', 11: 'red', 12: 'red', 13: 'red' }],
    ['Testing', { 2: 'green' }],
  ];
  return (
    <Shell app="People" org="Hollis & Reed Engineering" crumb={['People', 'Time off']} search="Search people and requests" action="New request" alerts={3}
      nav={[
        { title: 'People', items: [{ l: 'Directory', i: 'users', b: '86' }, { l: 'Time off', i: 'cal', on: true, b: '5', bt: 'red' }, { l: 'Schedules', i: 'columns' }, { l: 'Attendance', i: 'clock' }] },
        { title: 'Lifecycle', items: [{ l: 'Onboarding', i: 'checkSq', b: '2' }, { l: 'Offboarding', i: 'route' }, { l: 'Documents', i: 'file' }] },
        { title: 'Admin', items: [{ l: 'Policies', i: 'shield' }, { l: 'Reports', i: 'chart' }, { l: 'Settings', i: 'cog' }] },
      ]}
      side={<SidePlan label="Requests answered in 1 day" value="88%" p={0.88} note="Target 90% · 41 requests this month" />}>
      <Main title="Time off" sub="5 requests awaiting approval · 7 people out this week · 86 employees"
        tools={<><Seg items={['Requests', 'Calendar', 'Balances']} /><Btn icon="filter">Team: All</Btn><Btn icon="file">Export for payroll</Btn></>}>
        <div className="flex gap-3.5">
          <Kpi label="Awaiting approval" value="5" delta="1 conflict" t="amber" sub="3 manager · 2 HR" p={0.3} icon="checkSq" />
          <Kpi label="Out this week" value="7" delta="8%" t="blue" sub="Of 86 employees" p={0.08} icon="users" />
          <Kpi label="Onboarding in progress" value="2" delta="Start Aug 25" sub="11 of 18 tasks done" p={0.61} icon="route" />
          <Kpi label="Documents expiring" value="4" delta="30 days" t="red" sub="Certifications and permits" p={0.2} icon="flag" />
        </div>
        <Card className="flex-1" pad={false} title="Requests" right={<span>1 to 8 of 41</span>}>
          <div className={`${grid} ${head}`}><span>Employee</span><span>Team</span><span>Type</span><span>Dates</span><span>Length</span><span>Status</span></div>
          {rows.map(([name, ini, at, team, type, dates, len, s, t], i) => (
            <div key={name} className={`${grid} ${row} ${i === 0 ? 'bg-accent/[0.07]' : ''}`} style={{ animationDelay: `${i * 45}ms` }}>
              <span className="flex min-w-0 items-center gap-2"><Av i={ini} t={at} s={22} /><span className="truncate font-medium text-white">{name}</span></span>
              <span className="truncate text-muted">{team}</span>
              <span className="truncate text-muted">{type}</span>
              <span className="whitespace-nowrap text-muted">{dates}</span>
              <span className="tabular-nums text-muted">{len}</span>
              <span><Tag t={t} dot>{s}</Tag></span>
            </div>
          ))}
        </Card>
        <Card className="h-[168px] shrink-0" pad={false} title="Team calendar" right="Aug 11 to Aug 29 · weekdays">
          <div className="flex h-full flex-col justify-between px-4 py-3">
            {cal.map(([team, days]) => (
              <div key={team} className="flex items-center text-[11px]">
                <span className="w-[84px] shrink-0 text-muted">{team}</span>
                <span className="grid flex-1 grid-cols-[repeat(15,minmax(0,1fr))] gap-1">
                  {Array.from({ length: 15 }).map((_, d) => (
                    <span key={d} className="h-[15px] rounded-[4px]" style={{ backgroundColor: days[d] ? solid[days[d]] : 'rgba(255,255,255,0.05)' }} />
                  ))}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </Main>
      <Rail>
        <RailTitle right={<Tag t="amber" dot>Awaiting manager</Tag>}>Grace Lin</RailTitle>
        <div className="rounded-[12px] border border-line bg-raised p-3 text-[12px]">
          <div className="text-[13px] font-medium text-white">Vacation, Aug 18 to Aug 22</div>
          <div className="mt-1 text-dim">Design · manager Marcus Hale</div>
          <div className="mt-3 grid grid-cols-2 gap-y-2 text-muted">
            <span>Balance before</span><span className="text-right tabular-nums text-white">12 days</span>
            <span>This request</span><span className="text-right tabular-nums">5 days</span>
            <span>Balance after</span><span className="text-right tabular-nums">7 days</span>
            <span>Team out same week</span><span className="text-right">1 of 9</span>
          </div>
          <div className="mt-3 flex gap-2">
            <span className="inline-flex h-[30px] flex-1 items-center justify-center rounded-[9px] bg-accent text-[12px] font-medium text-white">Approve</span>
            <Btn>Decline</Btn>
          </div>
        </div>
        <RailTitle right="Today">Activity</RailTitle>
        <Feed items={[
          ['red', 'Conflict', '10:05 AM', 'Ana Ribeiro requested a week when two others in Sales are already out.', 'Minimum coverage: 4 of 6'],
          ['green', 'Approved', '9:30 AM', 'Tom Keller, personal day on Aug 15, approved by his manager.', 'Balance after: 2 days'],
          ['blue', 'Onboarding', '9:00 AM', 'Laptop and badge tasks assigned to IT for the Aug 25 start.', '2 new hires'],
          ['amber', 'Document', 'Aug 12', 'Forklift certification for Marcus Hale expires in 21 days.', 'Reminder sent'],
        ]} />
      </Rail>
    </Shell>
  );
}

/* ------------------------------------------------------------ Contracts */

export function Contracts() {
  const rows: [string, string, string, string, string, string, string, Tone][] = [
    ['CT-0418', 'Master services agreement', 'Brightwell Logistics', 'Customer', '$240,000 / yr', 'Sep 30', 'Renewal in 48 days', 'amber'],
    ['CT-0412', 'Equipment lease, 3 forklifts', 'Marlow Lift Services', 'Vendor', '$3,300 / mo', 'Aug 31', 'Renewal in 18 days', 'red'],
    ['CT-0421', 'Supply agreement, paper', 'Northgate Paper Supply', 'Vendor', '$1.4M / yr', 'Mar 31', 'Active', 'green'],
    ['CT-0425', 'Non-disclosure agreement', 'Calder & Finch Retail', 'Customer', 'No value', 'Aug 14', 'Out for signature', 'blue'],
    ['CT-0426', 'Statement of work 7', 'Brightwell Logistics', 'Customer', '$58,000', 'Aug 20', 'In legal review', 'violet'],
    ['CT-0409', 'Office lease, Austin', 'Stonefield Properties', 'Property', '$14,200 / mo', 'Dec 31', 'Active', 'green'],
    ['CT-0398', 'Software license', 'Corbin Office Systems', 'Vendor', '$9,600 / yr', 'Jul 31', 'Expired', 'gray'],
    ['CT-0427', 'Distribution agreement', 'Harlow Home Goods', 'Customer', '$310,000 / yr', 'Aug 22', 'Draft', 'gray'],
  ];
  const grid = 'grid grid-cols-[72px_minmax(0,1fr)_170px_86px_110px_70px_150px]';
  return (
    <Shell app="Contracts" org="Redwood Packaging Co." crumb={['Contracts', 'All contracts']} search="Search contracts, parties, clauses" action="New contract" alerts={4}
      nav={[
        { title: 'Contracts', items: [{ l: 'All contracts', i: 'file', on: true, b: '214' }, { l: 'In review', i: 'checkSq', b: '6', bt: 'amber' }, { l: 'Out for signature', i: 'note', b: '3' }, { l: 'Renewals', i: 'cal', b: '5', bt: 'red' }] },
        { title: 'Library', items: [{ l: 'Templates', i: 'layers' }, { l: 'Clauses', i: 'columns' }, { l: 'Documents', i: 'box' }] },
        { title: 'Admin', items: [{ l: 'Approval rules', i: 'route' }, { l: 'Retention', i: 'shield' }, { l: 'Reports', i: 'chart' }, { l: 'Settings', i: 'cog' }] },
      ]}
      side={<SidePlan label="Renewals reviewed on time" value="94%" p={0.94} note="Target 95% · 1 missed this year" />}>
      <Main title="All contracts" sub="214 active · 5 renewals in 60 days · 6 in review"
        tools={<><Seg items={['Active', 'In progress', 'All']} /><Btn icon="filter">Type: All</Btn><Btn icon="file">Export</Btn></>}>
        <div className="flex gap-3.5">
          <Kpi label="Active contracts" value="214" delta="+4" t="blue" sub="126 vendor · 71 customer · 17 other" p={0.7} icon="file" />
          <Kpi label="Renewals in 60 days" value="5" delta="1 in 18 days" t="red" sub="$412k annual value" p={0.25} icon="cal" />
          <Kpi label="In review" value="6" delta="2 at legal" t="amber" sub="Median 3.2 days in review" p={0.35} icon="checkSq" />
          <Kpi label="Out for signature" value="3" delta="Oldest 2 d" sub="All sent this week" p={0.2} icon="note" />
        </div>
        <Card className="flex-1" pad={false} title="Contracts" right={<span>1 to 8 of 214</span>}>
          <div className={`${grid} ${head}`}><span>ID</span><span>Title</span><span>Party</span><span>Type</span><span>Value</span><span>Date</span><span>Status</span></div>
          {rows.map(([id, title, party, type, value, date, s, t], i) => (
            <div key={id} className={`${grid} ${row} ${i === 1 ? 'bg-accent/[0.07]' : ''}`} style={{ animationDelay: `${i * 45}ms` }}>
              <span className="font-mono text-[11.5px] text-muted">{id}</span>
              <span className="truncate pr-3 font-medium text-white">{title}</span>
              <span className="truncate pr-3 text-muted">{party}</span>
              <span className="truncate text-muted">{type}</span>
              <span className="truncate tabular-nums text-white">{value}</span>
              <span className="whitespace-nowrap text-muted">{date}</span>
              <span><Tag t={t} dot>{s}</Tag></span>
            </div>
          ))}
        </Card>
        <div className="flex h-[168px] shrink-0 gap-3.5">
          <Card className="flex-1" pad={false} title="Renewals by month" right="Next 6 months">
            <Bars items={[['August', 0.2, 'red', '1 · $39.6k'], ['September', 0.6, 'amber', '3 · $318k'], ['October', 0.2, 'blue', '1 · $54k'], ['November', 0.4, 'blue', '2 · $96k'], ['December', 0.8, 'blue', '4 · $402k']]} />
          </Card>
          <Card className="w-[400px] shrink-0" pad={false} title="Time in each stage" right="Median days">
            <Bars items={[['Drafting', 0.3, 'gray', '1.5 d'], ['Business review', 0.4, 'blue', '2.0 d'], ['Legal review', 0.64, 'violet', '3.2 d'], ['Signature', 0.36, 'green', '1.8 d']]} />
          </Card>
        </div>
      </Main>
      <Rail>
        <RailTitle right={<Tag t="red" dot>18 days</Tag>}>CT-0412</RailTitle>
        <div className="rounded-[12px] border border-line bg-raised p-3 text-[12px]">
          <div className="text-[13px] font-medium text-white">Equipment lease, 3 forklifts</div>
          <div className="mt-1 text-dim">Marlow Lift Services · owner Tom Keller</div>
          <div className="mt-3 grid grid-cols-2 gap-y-2 text-muted">
            <span>Term ends</span><span className="text-right text-white">Aug 31</span>
            <span>Notice period</span><span className="text-right">15 days</span>
            <span>Auto-renewal</span><span className="text-right">12 months</span>
            <span>Version</span><span className="text-right">3 of 3 · signed</span>
          </div>
          <div className="mt-3 flex gap-2">
            <span className="inline-flex h-[30px] flex-1 items-center justify-center rounded-[9px] bg-accent text-[12px] font-medium text-white">Start renewal</span>
            <Btn>Give notice</Btn>
          </div>
        </div>
        <RailTitle right="Today">Activity</RailTitle>
        <Feed items={[
          ['red', 'Renewal', '9:00 AM', 'CT-0412 renews automatically unless notice is given by Aug 16.', 'Owner notified'],
          ['blue', 'Signature', '8:40 AM', 'Non-disclosure agreement sent to Calder & Finch Retail for signature.', 'CT-0425'],
          ['violet', 'Review', 'Aug 12', 'Legal returned Statement of work 7 with two changes to the liability clause.', 'Version 2'],
          ['green', 'Signed', 'Aug 11', 'Supply agreement amendment signed by both parties.', 'CT-0421'],
        ]} />
      </Rail>
    </Shell>
  );
}
