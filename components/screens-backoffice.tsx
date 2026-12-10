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

/* --------------------------------------------------------- Service desk */

export function ServiceDesk() {
  const rows: [string, string, string, string, Tone, string, string, Tone, string, string, Tone][] = [
    ['T-10482', 'Cannot connect to plant VPN', 'Daniel Ortiz · Field Eng.', 'High', 'amber', 'Network', 'GL', 'blue', '38 min left', 'In progress', 'blue'],
    ['T-10481', 'Label printer offline, dock 3', 'Tom Keller · Warehouse', 'Critical', 'red', 'Hardware', 'OH', 'violet', 'Breached 12 min', 'In progress', 'red'],
    ['T-10479', 'New hire account, starts Aug 25', 'Priya Nair · HR', 'Medium', 'blue', 'Access', 'MB', 'red', '1 d 4 h left', 'Waiting on requester', 'amber'],
    ['T-10476', 'ERP report times out', 'Maya Brooks · Finance', 'High', 'amber', 'Applications', 'GL', 'blue', '2 h left', 'In progress', 'blue'],
    ['T-10474', 'Replace cracked laptop screen', 'Ana Ribeiro · Sales', 'Low', 'gray', 'Hardware', 'OH', 'violet', '3 d left', 'Scheduled', 'gray'],
    ['T-10471', 'Shared drive permission', 'Marcus Hale · Design', 'Medium', 'blue', 'Access', 'MB', 'red', '6 h left', 'New', 'violet'],
    ['T-10468', 'Meeting room display flickers', 'Grace Lin · Design', 'Low', 'gray', 'Facilities', 'TK', 'amber', '2 d left', 'Scheduled', 'gray'],
    ['T-10465', 'Password reset', 'James Whitfield · Operations', 'Medium', 'blue', 'Access', 'MB', 'red', 'Met', 'Resolved', 'green'],
  ];
  const grid = 'grid grid-cols-[74px_minmax(0,1fr)_80px_104px_44px_116px_156px]';
  return (
    <Shell app="Service Desk" org="Redwood Packaging Co." crumb={['Service desk', 'All tickets']} search="Search tickets, people, assets" action="New ticket" alerts={7}
      nav={[
        { title: 'Tickets', items: [{ l: 'My queue', i: 'inbox', b: '6' }, { l: 'All tickets', i: 'columns', on: true, b: '42' }, { l: 'Unassigned', i: 'flag', b: '3', bt: 'red' }, { l: 'Resolved', i: 'check' }] },
        { title: 'Service', items: [{ l: 'Request catalog', i: 'layers' }, { l: 'Knowledge base', i: 'file', b: '128' }, { l: 'Assets', i: 'box' }] },
        { title: 'Admin', items: [{ l: 'Service levels', i: 'clock' }, { l: 'Routing rules', i: 'route' }, { l: 'Reports', i: 'chart' }, { l: 'Settings', i: 'cog' }] },
      ]}
      side={<SidePlan label="Resolved within target" value="93%" p={0.93} note="Target 95% · 212 tickets this month" />}>
      <Main title="All tickets" sub="42 open · 3 unassigned · 1 past its target · IT and facilities"
        tools={<><Seg items={['Open', 'Mine', 'All']} /><Btn icon="filter">Queue: All</Btn><Btn icon="users">Agents</Btn></>}>
        <div className="flex gap-3.5">
          <Kpi label="Open tickets" value="42" delta="+5" t="blue" sub="27 IT · 15 facilities" p={0.56} icon="inbox" />
          <Kpi label="Past target" value="1" delta="Critical" t="red" sub="Label printer, dock 3" p={0.05} icon="flag" />
          <Kpi label="First response" value="14 min" delta="-3 min" sub="Median, last 30 days" p={0.35} icon="clock" />
          <Kpi label="Solved by an article" value="31%" delta="+4 pts" t="amber" sub="Closed without an agent" p={0.31} icon="file" />
        </div>
        <Card className="flex-1" pad={false} title="Open and recent" right={<span>1 to 8 of 42</span>}>
          <div className={`${grid} ${head}`}><span>Ticket</span><span>Subject and requester</span><span>Priority</span><span>Category</span><span>Agent</span><span>Target</span><span>Status</span></div>
          {rows.map(([id, subject, who, pr, pt, cat, ini, at, sla, s, t], i) => (
            <div key={id} className={`${grid} ${row} !py-[5px] ${i === 0 ? 'bg-accent/[0.07]' : ''}`} style={{ animationDelay: `${i * 45}ms` }}>
              <span className="font-mono text-[11.5px] text-muted">{id}</span>
              <span className="min-w-0 pr-3"><span className="block truncate font-medium leading-tight text-white">{subject}</span><span className="block truncate text-[10.5px] leading-tight text-dim">{who}</span></span>
              <span><Tag t={pt} dot>{pr}</Tag></span>
              <span className="truncate text-muted">{cat}</span>
              <span><Av i={ini} t={at} s={20} /></span>
              <span className={`whitespace-nowrap ${sla.startsWith('Breached') ? 'text-accent-soft' : 'text-muted'}`}>{sla}</span>
              <span><Tag t={t} dot>{s}</Tag></span>
            </div>
          ))}
        </Card>
        <div className="flex h-[168px] shrink-0 gap-3.5">
          <Card className="flex-1" pad={false} title="Tickets by category" right="Last 30 days">
            <Bars items={[['Access', 0.82, 'blue', '68'], ['Hardware', 0.61, 'violet', '51'], ['Applications', 0.48, 'amber', '40'], ['Network', 0.3, 'green', '25'], ['Facilities', 0.34, 'gray', '28']]} />
          </Card>
          <Card className="w-[400px] shrink-0" pad={false} title="Agent workload" right="Open tickets">
            <Bars items={[['Grace Lin', 0.7, 'amber', '14 open'], ['Omar Haddad', 0.55, 'blue', '11 open'], ['Maya Brooks', 0.45, 'blue', '9 open'], ['Tom Keller', 0.25, 'green', '5 open']]} />
          </Card>
        </div>
      </Main>
      <Rail>
        <RailTitle right={<Tag t="blue" dot>In progress</Tag>}>T-10482</RailTitle>
        <div className="rounded-[12px] border border-line bg-raised p-3 text-[12px]">
          <div className="text-[13px] font-medium text-white">Cannot connect to plant VPN</div>
          <div className="mt-1 text-dim">Daniel Ortiz · opened 9:22 AM by email</div>
          <div className="mt-3 grid grid-cols-2 gap-y-2 text-muted">
            <span>Priority</span><span className="text-right text-white">High</span>
            <span>Resolve by</span><span className="text-right">11:22 AM</span>
            <span>Asset</span><span className="text-right font-mono text-[11.5px]">LT-0318</span>
            <span>Similar tickets</span><span className="text-right">3 this week</span>
          </div>
          <div className="mt-3 flex gap-2">
            <span className="inline-flex h-[30px] flex-1 items-center justify-center rounded-[9px] bg-accent text-[12px] font-medium text-white">Reply</span>
            <Btn>Escalate</Btn>
          </div>
        </div>
        <RailTitle right="Today">Activity</RailTitle>
        <Feed items={[
          ['red', 'Target', '10:31 AM', 'T-10481 passed its resolution target and was escalated to the IT lead.', 'Critical · 1 hour target'],
          ['blue', 'Reply', '10:12 AM', 'Grace Lin asked Daniel Ortiz for the VPN client version.', 'T-10482'],
          ['green', 'Article', '9:40 AM', 'A password reset was solved by the self-service article.', 'No agent time'],
          ['amber', 'Pattern', '9:05 AM', 'Three VPN tickets this week come from the same site.', 'Problem record opened'],
        ]} />
      </Rail>
    </Shell>
  );
}

/* --------------------------------------------------------------- Assets */

export function Assets() {
  const rows: [string, string, string, string, string, string, string, string, Tone][] = [
    ['LT-0318', 'Laptop, 16 in', 'IT equipment', 'Daniel Ortiz', 'Austin office', 'Mar 2027', '$2,340', 'In use', 'green'],
    ['FL-0012', 'Electric forklift', 'Vehicles', 'Warehouse team', 'Austin plant', 'Lease to Aug 31', '$3,300 / mo', 'Lease ending', 'amber'],
    ['PR-0044', 'Label printer', 'IT equipment', 'Dock 3', 'Austin plant', 'Expired', '$1,180', 'In repair', 'red'],
    ['DC-0004', 'Rotary die cutter', 'Machinery', 'Line 2', 'Austin plant', 'Nov 2026', '$186,000', 'In use', 'green'],
    ['VH-0007', 'Service van', 'Vehicles', 'Tom Keller', 'Field', 'Jan 2026', '$41,500', 'In use', 'green'],
    ['MN-0126', 'Monitor, 27 in', 'IT equipment', 'Unassigned', 'IT storage', 'Jun 2027', '$310', 'In stock', 'blue'],
    ['AC-0002', 'Air compressor', 'Machinery', 'Utilities', 'Austin plant', 'Expired', '$24,800', 'In use', 'green'],
    ['LT-0207', 'Laptop, 14 in', 'IT equipment', 'Former employee', 'IT storage', 'Expired', '$1,420', 'To dispose', 'gray'],
  ];
  const grid = 'grid grid-cols-[72px_minmax(0,1fr)_104px_124px_104px_110px_92px_110px]';
  return (
    <Shell app="Assets" org="Redwood Packaging Co." crumb={['Assets', 'Register']} search="Search assets, tags, people" action="Add asset" alerts={4}
      nav={[
        { title: 'Assets', items: [{ l: 'Register', i: 'box', on: true, b: '1,284' }, { l: 'Assignments', i: 'users' }, { l: 'Locations', i: 'pin' }, { l: 'Audits', i: 'checkSq', b: '1', bt: 'amber' }] },
        { title: 'Lifecycle', items: [{ l: 'Warranties', i: 'shield', b: '6', bt: 'red' }, { l: 'Leases', i: 'file' }, { l: 'Maintenance', i: 'cal' }, { l: 'Disposals', i: 'layers' }] },
        { title: 'Admin', items: [{ l: 'Categories', i: 'columns' }, { l: 'Reports', i: 'chart' }, { l: 'Settings', i: 'cog' }] },
      ]}
      side={<SidePlan label="Assets found in last audit" value="98%" p={0.98} note="1,258 of 1,284 scanned · 26 to locate" />}>
      <Main title="Asset register" sub="1,284 assets · 3 sites · $4.2M purchase value · audit due Sep 15"
        tools={<><Seg items={['All', 'IT', 'Machinery', 'Vehicles']} /><Btn icon="filter">Status: All</Btn><Btn icon="file">Export</Btn></>}>
        <div className="flex gap-3.5">
          <Kpi label="Assets in use" value="1,142" delta="89%" t="blue" sub="96 in stock · 46 other" p={0.89} icon="box" />
          <Kpi label="Warranties ending" value="6" delta="60 days" t="red" sub="2 machines · 4 laptops" p={0.2} icon="shield" />
          <Kpi label="Unassigned" value="96" delta="-12" sub="$38k in IT storage" p={0.3} icon="users" />
          <Kpi label="Maintenance cost" value="$18.4k" delta="+6%" t="amber" sub="This quarter, all assets" p={0.52} icon="chart" />
        </div>
        <Card className="flex-1" pad={false} title="Register" right={<span>1 to 8 of 1,284</span>}>
          <div className={`${grid} ${head}`}><span>Tag</span><span>Asset</span><span>Category</span><span>Assigned to</span><span>Location</span><span>Warranty</span><span>Cost</span><span>Status</span></div>
          {rows.map(([tag, name, cat, who, loc, war, cost, s, t], i) => (
            <div key={tag} className={`${grid} ${row} ${i === 1 ? 'bg-accent/[0.07]' : ''}`} style={{ animationDelay: `${i * 45}ms` }}>
              <span className="font-mono text-[11.5px] text-muted">{tag}</span>
              <span className="truncate pr-3 font-medium text-white">{name}</span>
              <span className="truncate text-muted">{cat}</span>
              <span className="truncate pr-2 text-muted">{who}</span>
              <span className="truncate text-muted">{loc}</span>
              <span className={`truncate ${war === 'Expired' ? 'text-dim' : 'text-muted'}`}>{war}</span>
              <span className="truncate tabular-nums text-white">{cost}</span>
              <span><Tag t={t} dot>{s}</Tag></span>
            </div>
          ))}
        </Card>
        <div className="flex h-[168px] shrink-0 gap-3.5">
          <Card className="flex-1" pad={false} title="Assets by category" right="Count">
            <Bars items={[['IT equipment', 0.78, 'blue', '642'], ['Machinery', 0.22, 'violet', '184'], ['Furniture', 0.36, 'gray', '297'], ['Vehicles', 0.05, 'green', '38'], ['Tools', 0.15, 'amber', '123']]} />
          </Card>
          <Card className="w-[400px] shrink-0" pad={false} title="By site" right="In use">
            <Bars items={[['Austin plant', 0.92, 'green', '92%'], ['Austin office', 0.9, 'green', '90%'], ['Field', 0.84, 'amber', '84%'], ['IT storage', 0.12, 'gray', '12%']]} />
          </Card>
        </div>
      </Main>
      <Rail>
        <RailTitle right={<Tag t="amber" dot>Lease ending</Tag>}>FL-0012</RailTitle>
        <div className="rounded-[12px] border border-line bg-raised p-3 text-[12px]">
          <div className="text-[13px] font-medium text-white">Electric forklift, 2.5 t</div>
          <div className="mt-1 text-dim">Vehicles · Austin plant · Warehouse team</div>
          <div className="mt-3 grid grid-cols-2 gap-y-2 text-muted">
            <span>In service since</span><span className="text-right text-white">Sep 2023</span>
            <span>Lease ends</span><span className="text-right">Aug 31</span>
            <span>Maintenance to date</span><span className="text-right tabular-nums">$4,120</span>
            <span>Last scanned</span><span className="text-right">Aug 4</span>
          </div>
          <div className="mt-3 flex gap-2">
            <span className="inline-flex h-[30px] flex-1 items-center justify-center rounded-[9px] bg-accent text-[12px] font-medium text-white">Open record</span>
            <Btn>Transfer</Btn>
          </div>
        </div>
        <RailTitle right="Today">Activity</RailTitle>
        <Feed items={[
          ['amber', 'Lease', '9:00 AM', 'Lease for FL-0012 ends in 18 days. The owner was asked to renew or return it.', 'Marlow Lift Services'],
          ['blue', 'Assignment', '8:45 AM', 'LT-0318 checked out to Daniel Ortiz with a signed receipt.', 'Austin office'],
          ['red', 'Repair', 'Aug 12', 'PR-0044 sent for repair. Warranty expired in May.', 'Ticket T-10481'],
          ['gray', 'Disposal', 'Aug 11', 'LT-0207 wiped and queued for disposal approval.', 'Finance review'],
        ]} />
      </Rail>
    </Shell>
  );
}

/* -------------------------------------------------------------- Finance */

export function Finance() {
  const rows: [string, string, string, string, string, string, string, Tone][] = [
    ['INV-2291', 'Brightwell Logistics', 'Receivable', 'Aug 14', '$48,200', '12 days overdue', 'Second reminder sent', 'red'],
    ['BILL-884', 'Northgate Paper Supply', 'Payable', 'Aug 15', '$18,420', 'Due in 2 days', 'Approved for payment', 'blue'],
    ['INV-2304', 'Calder & Finch Retail', 'Receivable', 'Aug 20', '$22,750', 'Due in 7 days', 'Sent', 'gray'],
    ['BILL-879', 'Halden Color Works', 'Payable', 'Aug 16', '$7,140', 'Due in 3 days', 'Mismatch, on hold', 'amber'],
    ['INV-2298', 'Harlow Home Goods', 'Receivable', 'Aug 12', '$31,600', 'Paid Aug 12', 'Paid', 'green'],
    ['BILL-881', 'Marlow Lift Services', 'Payable', 'Aug 18', '$3,300', 'Due in 5 days', 'Awaiting approval', 'amber'],
    ['INV-2306', 'Brightwell Logistics', 'Receivable', 'Aug 30', '$58,000', 'Milestone 2 of 3', 'Draft', 'gray'],
    ['BILL-876', 'Stonefield Properties', 'Payable', 'Aug 1', '$14,200', 'Paid Aug 1', 'Paid', 'green'],
  ];
  const grid = 'grid grid-cols-[82px_minmax(0,1fr)_94px_70px_90px_124px_168px]';
  const weeks: [string, number, number][] = [['Aug 11', 0.62, 0.48], ['Aug 18', 0.74, 0.55], ['Aug 25', 0.5, 0.7], ['Sep 1', 0.82, 0.44], ['Sep 8', 0.58, 0.52], ['Sep 15', 0.7, 0.6]];
  return (
    <Shell app="Finance" org="Redwood Packaging Co." crumb={['Finance', 'Invoices and bills']} search="Search invoices, bills, customers" action="New invoice" alerts={5}
      nav={[
        { title: 'Money in', items: [{ l: 'Invoices', i: 'file', on: true, b: '64' }, { l: 'Collections', i: 'flag', b: '7', bt: 'red' }, { l: 'Recurring billing', i: 'cal' }] },
        { title: 'Money out', items: [{ l: 'Bills', i: 'inbox', b: '23' }, { l: 'Approvals', i: 'checkSq', b: '4', bt: 'amber' }, { l: 'Expenses', i: 'note' }, { l: 'Payments', i: 'route' }] },
        { title: 'Planning', items: [{ l: 'Cash flow', i: 'line' }, { l: 'Budgets', i: 'chart' }, { l: 'Settings', i: 'cog' }] },
      ]}
      side={<SidePlan label="Invoices paid on time" value="84%" p={0.84} note="Target 90% · 7 overdue today" />}>
      <Main title="Invoices and bills" sub="$386,400 receivable · $142,900 payable · 7 invoices overdue"
        tools={<><Seg items={['All', 'Receivable', 'Payable']} /><Btn icon="filter">Status: Open</Btn><Btn icon="file">Export to accounting</Btn></>}>
        <div className="flex gap-3.5">
          <Kpi label="Receivable" value="$386.4k" delta="+4%" t="blue" sub="64 open invoices" p={0.72} icon="file" />
          <Kpi label="Overdue" value="$71.9k" delta="7 invoices" t="red" sub="Oldest 34 days" p={0.19} icon="flag" />
          <Kpi label="Payable in 14 days" value="$96.3k" delta="15 bills" t="amber" sub="4 awaiting approval" p={0.45} icon="inbox" />
          <Kpi label="Cash in 30 days" value="$412k" delta="+$58k" sub="Forecast from open items" p={0.66} icon="line" />
        </div>
        <Card className="flex-1" pad={false} title="Open and recent" right={<span>1 to 8 of 87</span>}>
          <div className={`${grid} ${head}`}><span>Number</span><span>Customer or vendor</span><span>Type</span><span>Due</span><span>Amount</span><span>Timing</span><span>Status</span></div>
          {rows.map(([id, party, type, due, amount, timing, s, t], i) => (
            <div key={id} className={`${grid} ${row} ${i === 0 ? 'bg-accent/[0.07]' : ''}`} style={{ animationDelay: `${i * 45}ms` }}>
              <span className="font-mono text-[11.5px] text-muted">{id}</span>
              <span className="truncate pr-3 font-medium text-white">{party}</span>
              <span><Tag t={type === 'Receivable' ? 'blue' : 'violet'}>{type}</Tag></span>
              <span className="whitespace-nowrap text-muted">{due}</span>
              <span className="tabular-nums text-white">{amount}</span>
              <span className={`truncate ${t === 'red' ? 'text-accent-soft' : 'text-muted'}`}>{timing}</span>
              <span><Tag t={t} dot>{s}</Tag></span>
            </div>
          ))}
        </Card>
        <div className="flex h-[168px] shrink-0 gap-3.5">
          <Card className="flex-1" pad={false} title="Cash flow forecast" right={<>{([['In', 'blue'], ['Out', 'violet']] as [string, Tone][]).map(([l, t]) => <span key={l} className="flex items-center gap-1"><span className="h-2 w-2 rounded-[3px]" style={{ backgroundColor: solid[t] }} />{l}</span>)}</>}>
            <div className="flex h-full items-end gap-4 px-4 pb-3 pt-4">
              {weeks.map(([w, a, b], i) => (
                <div key={w} className="flex min-w-0 flex-1 flex-col items-center gap-1.5">
                  <div className="flex h-[84px] w-full items-end justify-center gap-1.5">
                    <span className="sc-grow w-[16px] rounded-t-[4px]" style={{ height: `${a * 100}%`, backgroundColor: solid.blue, animationDelay: `${i * 60}ms` }} />
                    <span className="sc-grow w-[16px] rounded-t-[4px]" style={{ height: `${b * 100}%`, backgroundColor: solid.violet, animationDelay: `${i * 60 + 30}ms` }} />
                  </div>
                  <span className="whitespace-nowrap text-[10.5px] text-dim">{w}</span>
                </div>
              ))}
            </div>
          </Card>
          <Card className="w-[400px] shrink-0" pad={false} title="Receivables by age" right="Open amount">
            <Bars items={[['Not yet due', 0.81, 'green', '$314.5k'], ['1 to 15 days', 0.12, 'amber', '$48.2k'], ['16 to 30 days', 0.04, 'amber', '$14.1k'], ['Over 30 days', 0.03, 'red', '$9.6k']]} />
          </Card>
        </div>
      </Main>
      <Rail>
        <RailTitle right={<Tag t="red" dot>12 days overdue</Tag>}>INV-2291</RailTitle>
        <div className="rounded-[12px] border border-line bg-raised p-3 text-[12px]">
          <div className="text-[13px] font-medium text-white">Brightwell Logistics</div>
          <div className="mt-1 text-dim">Milestone 1 of 3 · Net 30</div>
          <div className="mt-3 grid grid-cols-2 gap-y-2 text-muted">
            <span>Amount</span><span className="text-right tabular-nums text-white">$48,200</span>
            <span>Issued</span><span className="text-right">Jul 3</span>
            <span>Reminders sent</span><span className="text-right">2 of 3</span>
            <span>Promised date</span><span className="text-right">Aug 19</span>
          </div>
          <div className="mt-3 flex gap-2">
            <span className="inline-flex h-[30px] flex-1 items-center justify-center rounded-[9px] bg-accent text-[12px] font-medium text-white">Record payment</span>
            <Btn>Remind</Btn>
          </div>
        </div>
        <RailTitle right="Today">Activity</RailTitle>
        <Feed items={[
          ['red', 'Collections', '10:10 AM', 'Brightwell Logistics promised payment of INV-2291 by Aug 19.', 'Logged by Maya Brooks'],
          ['amber', 'Matching', '9:48 AM', 'BILL-879 is $420 above its purchase order and is on hold.', 'Halden Color Works'],
          ['blue', 'Approval', '9:15 AM', 'BILL-884 approved by the plant manager and scheduled for Aug 15.', '$18,420'],
          ['green', 'Payment', 'Aug 12', 'Harlow Home Goods paid INV-2298 in full by bank transfer.', 'Posted to accounting'],
        ]} />
      </Rail>
    </Shell>
  );
}
