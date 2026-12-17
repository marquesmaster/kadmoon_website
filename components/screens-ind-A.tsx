/**
 * Industry screens, set A: property management, lease management and real
 * estate transaction management. Same fixed 1440 x 900 design size and
 * helpers as ./screens. All names, companies, addresses and figures are
 * fictional sample data.
 */
import type { ComponentType } from 'react';
import { Shell, Main, Rail, RailTitle, Feed, SidePlan, Card, Kpi, Tag, Meter, Av, Btn, Seg, Ico, solid, type NavItem, type Tone } from './screens';

const row = 'sc-pop items-center border-t border-line px-4 py-[7px] text-[12.5px]';
const head = 'px-4 py-2 text-[11px] uppercase tracking-[0.08em] text-dim';

function Bars({ items, w = 132 }: { items: [string, number, Tone, string][]; w?: number }) {
  return (
    <div className="flex h-full flex-col justify-between px-4 py-3">
      {items.map(([n, p, t, v], i) => (
        <div key={n} className="flex items-center gap-2.5 text-[12px] leading-[18px]">
          <span className="shrink-0 truncate text-white" style={{ width: w }}>{n}</span>
          <Meter p={p} t={t} h={6} delay={i * 60} />
          <span className="w-[84px] shrink-0 truncate text-right text-[11px] text-dim">{v}</span>
        </div>
      ))}
    </div>
  );
}

function Pairs({ items }: { items: [string, string, boolean?][] }) {
  return (
    <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-2 text-[12px] text-muted">
      {items.map(([l, v, strong]) => (
        <span key={l} className="contents">
          <span className="whitespace-nowrap">{l}</span>
          <span className={`truncate text-right tabular-nums ${strong ? 'font-medium text-white' : ''}`}>{v}</span>
        </span>
      ))}
    </div>
  );
}

/* ================================================== Property management */

const pmNav = (on: string): { title: string; items: NavItem[] }[] => {
  const it = (l: string, i: string, b?: string, bt?: Tone): NavItem => ({ l, i, b, bt, on: l === on });
  return [
    { title: 'Portfolio', items: [it('Overview', 'grid'), it('Properties', 'building', '8'), it('Units', 'columns', '244'), it('Leases', 'file', '234')] },
    { title: 'Money', items: [it('Rent roll', 'dollar'), it('Receivables', 'wallet', '6', 'red'), it('Owner statements', 'note', '3', 'amber'), it('Deposits', 'shield')] },
    { title: 'Operations', items: [it('Maintenance', 'checkSq', '17', 'amber'), it('Vendors', 'users'), it('Inspections', 'search')] },
    { title: 'Insights', items: [it('Reports', 'chart'), it('Settings', 'cog')] },
  ];
};
const pmSide = <SidePlan label="August rent collected" value="96.3%" p={0.963} note="$350,650 of $364,050 billed" />;

function PmPortfolio() {
  const rows: [string, string, string, string, string, string, number, string, string, Tone][] = [
    ['Maple Court Apartments', 'Columbus, OH', '48', '46', '$66,700', '$63,800', 0.957, '$2,900', 'Follow up', 'amber'],
    ['Riverside Lofts', 'Columbus, OH', '36', '35', '$63,700', '$63,700', 1, '$0', 'Collected', 'green'],
    ['Hawthorne Townhomes', 'Dublin, OH', '24', '24', '$50,400', '$48,300', 0.958, '$2,100', 'Follow up', 'amber'],
    ['Cedar Park Duplexes', 'Westerville, OH', '16', '15', '$24,000', '$22,400', 0.933, '$1,600', 'Follow up', 'amber'],
    ['Oak Street Flats', 'Columbus, OH', '28', '26', '$35,100', '$31,050', 0.885, '$4,050', 'Notices sent', 'red'],
    ['Linden Square', 'Grove City, OH', '40', '38', '$57,000', '$55,500', 0.974, '$1,500', 'Follow up', 'amber'],
    ['Birchwood Commons', 'Hilliard, OH', '32', '31', '$43,400', '$43,400', 1, '$0', 'Collected', 'green'],
    ['Elm Terrace', 'Newark, OH', '20', '19', '$23,750', '$22,500', 0.947, '$1,250', 'Follow up', 'amber'],
  ];
  const grid = 'grid grid-cols-[minmax(0,1fr)_52px_82px_84px_152px_84px_124px]';
  return (
    <Shell app="Property Manager" org="Alderbrook Property Group" crumb={['Portfolio', 'Overview']} search="Search properties, units, tenants" action="New lease" alerts={6}
      nav={pmNav('Overview')} side={pmSide}>
      <Main title="Portfolio overview" sub="8 properties · 244 units · 234 occupied · August 2026"
        tools={<><Seg items={['All owners', 'By owner']} /><Btn icon="cal">August</Btn><Btn icon="file">Export</Btn></>}>
        <div className="flex gap-3.5">
          <Kpi label="Occupancy" value="95.9%" delta="234 of 244" t="blue" sub="10 vacant · 4 already leased" p={0.959} icon="building" />
          <Kpi label="Rent collected" value="$350,650" delta="96.3%" sub="Of $364,050 billed in August" p={0.963} icon="dollar" />
          <Kpi label="Delinquent" value="$13,400" delta="9 tenants" t="red" sub="6 properties · oldest 44 days" p={0.2} icon="flag" />
          <Kpi label="Open maintenance" value="17" delta="3 urgent" t="amber" sub="Median 2.1 days to complete" p={0.45} icon="checkSq" />
        </div>
        <Card className="flex-1" pad={false} title="Properties" right={<span>Rent for August · as of Aug 14</span>}>
          <div className={`${grid} ${head}`}><span>Property</span><span>Units</span><span>Occupied</span><span>Billed</span><span>Collected</span><span className="text-right">Delinquent</span><span className="pl-5">Status</span></div>
          {rows.map(([n, city, units, occ, billed, coll, p, del, s, t], i) => (
            <div key={n} className={`${grid} ${row} ${i === 4 ? 'bg-accent/[0.07]' : ''}`} style={{ animationDelay: `${i * 45}ms` }}>
              <span className="flex min-w-0 items-baseline gap-2 pr-3"><span className="truncate font-medium text-white">{n}</span><span className="truncate text-[11px] text-dim">{city}</span></span>
              <span className="tabular-nums text-muted">{units}</span>
              <span className="tabular-nums text-muted">{occ} of {units}</span>
              <span className="tabular-nums text-muted">{billed}</span>
              <span className="flex items-center gap-2 pr-3"><span className="w-[58px] shrink-0 tabular-nums text-white">{coll}</span><Meter p={p} t={t} delay={i * 45} /></span>
              <span className={`text-right tabular-nums ${del === '$0' ? 'text-dim' : 'text-accent-soft'}`}>{del}</span>
              <span className="pl-5"><Tag t={t} dot>{s}</Tag></span>
            </div>
          ))}
        </Card>
        <div className="flex h-[168px] shrink-0 gap-3.5">
          <Card className="flex-1" pad={false} title="Leases expiring" right="Next 5 months">
            <Bars w={92} items={[['September', 0.5, 'red', '6 leases'], ['October', 0.75, 'amber', '9 leases'], ['November', 0.33, 'blue', '4 leases'], ['December', 0.25, 'blue', '3 leases'], ['January', 0.92, 'blue', '11 leases']]} />
          </Card>
          <Card className="w-[400px] shrink-0" pad={false} title="Open maintenance by type" right="17 requests">
            <Bars w={110} items={[['Plumbing', 0.86, 'blue', '6 open'], ['HVAC', 0.57, 'amber', '4 open'], ['Appliances', 0.43, 'violet', '3 open'], ['Electrical', 0.29, 'red', '2 open'], ['General', 0.29, 'gray', '2 open']]} />
          </Card>
        </div>
      </Main>
      <Rail>
        <RailTitle right={<Tag t="red" dot>Notices sent</Tag>}>Oak Street Flats</RailTitle>
        <div className="rounded-[12px] border border-line bg-raised p-3">
          <div className="text-[11.5px] text-dim">Owner: Brennan Family Trust · 28 units</div>
          <div className="mt-3">
            <Pairs items={[['Billed for August', '$35,100'], ['Collected', '$31,050', true], ['Delinquent', '$4,050 · 2 tenants'], ['Vacant units', '2 · 1 make-ready']]} />
          </div>
          <div className="mt-3 flex gap-2">
            <span className="inline-flex h-[30px] flex-1 items-center justify-center rounded-[9px] bg-accent text-[12px] font-medium text-white">Open rent roll</span>
            <Btn>Statement</Btn>
          </div>
        </div>
        <RailTitle right="July · 5 of 8 sent">Owner statements</RailTitle>
        <div className="flex flex-col gap-1.5">
          {([['Brennan Family Trust', '2 properties · net $58,210', 'Sent', 'green'], ['Kovalik Holdings LLC', '3 properties · net $121,480', 'Sent', 'green'], ['Dana and Ruth Whitlow', '1 property · net $17,930', 'In review', 'amber'], ['Sorrel Ridge Partners', '2 properties · net $66,740', 'Draft', 'gray']] as [string, string, string, Tone][]).map(([n, d, s, t]) => (
            <div key={n} className="flex items-center gap-2.5 rounded-[10px] border border-line bg-raised px-2.5 py-2">
              <span className="h-7 w-[3px] rounded" style={{ backgroundColor: solid[t] }} />
              <span className="min-w-0 flex-1"><span className="block truncate text-[12px] text-white">{n}</span><span className="block truncate text-[10.5px] text-dim">{d}</span></span>
              <Tag t={t}>{s}</Tag>
            </div>
          ))}
        </div>
        <RailTitle right="Today">Activity</RailTitle>
        <Feed items={[
          ['green', 'Payment', '10:42 AM', 'Unit 3B at Maple Court paid August rent through the tenant portal.', '$1,450 · bank transfer'],
          ['amber', 'Maintenance', '9:15 AM', 'Water heater request at Linden Square unit 212 assigned to a plumber.', 'MR-1184 · urgent'],
          ['blue', 'Lease', 'Aug 13', 'Renewal signed for Hawthorne Townhomes unit 9, 12 months.', 'Rent $2,100 to $2,160'],
        ]} />
      </Rail>
    </Shell>
  );
}

function PmRentRoll() {
  const rows: [string, string, string, string, string, string, string, string, Tone][] = [
    ['101', '2 bed · 880 sq ft', 'Teresa Maddox', 'Feb 28, 2027', '$1,400', '$1,400', '$0', 'Paid', 'green'],
    ['102', '1 bed · 640 sq ft', 'Colin Abernathy', 'Oct 31, 2026', '$1,250', '$1,250', '$0', 'Paid', 'green'],
    ['104', '2 bed · 880 sq ft', 'Renee Castellano', 'May 31, 2027', '$1,350', '$0', '$1,350', 'Late 13 days', 'amber'],
    ['105', '1 bed · 640 sq ft', 'Vacant', 'Make-ready', '$1,275', '$0', '$0', 'Vacant', 'gray'],
    ['201', '2 bed · 900 sq ft', 'Imani Okafor', 'Sep 30, 2026', '$1,425', '$1,425', '$0', 'Renewal offered', 'blue'],
    ['203', '1 bed · 640 sq ft', 'Wesley Tran', 'Jan 31, 2027', '$1,250', '$1,250', '$0', 'Paid', 'green'],
    ['207', '2 bed · 880 sq ft', 'Garrett Pollard', 'Nov 30, 2026', '$1,350', '$0', '$2,700', 'Late 44 days', 'red'],
    ['208', '2 bed · 900 sq ft', 'Nadia Rahimi', 'Apr 30, 2027', '$1,450', '$1,450', '$0', 'Paid', 'green'],
    ['301', '1 bed · 660 sq ft', 'Vacant', 'Lease starts Sep 1', '$1,300', '$0', '$0', 'Leased', 'violet'],
    ['304', '2 bed · 880 sq ft', 'Hugo Lindqvist', 'Jul 31, 2027', '$1,375', '$1,375', '$0', 'Paid', 'green'],
  ];
  const grid = 'grid grid-cols-[48px_118px_minmax(0,1fr)_128px_76px_76px_76px_140px]';
  return (
    <Shell app="Property Manager" org="Alderbrook Property Group" crumb={['Money', 'Rent roll', 'Oak Street Flats']} search="Search properties, units, tenants" action="Record payment" alerts={6}
      nav={pmNav('Rent roll')} side={pmSide}>
      <Main title="Rent roll: Oak Street Flats" sub="28 units · 26 occupied · owner Brennan Family Trust"
        tools={<><Seg items={['All units', 'Delinquent', 'Vacant']} /><Btn icon="cal">August</Btn><Btn icon="file">Export</Btn></>}>
        <div className="flex gap-3.5">
          <Kpi label="Scheduled rent" value="$35,100" delta="26 leases" t="blue" sub="$37,675 if fully leased" p={0.93} icon="dollar" />
          <Kpi label="Collected" value="$31,050" delta="88.5%" sub="24 of 26 tenants paid in full" p={0.885} icon="wallet" />
          <Kpi label="Delinquent" value="$4,050" delta="2 tenants" t="red" sub="Units 104 and 207" p={0.115} icon="flag" />
          <Kpi label="Expiring in 90 days" value="4" delta="1 offered" t="amber" sub="Units 102, 201, 205 and 306" p={0.3} icon="cal" />
        </div>
        <Card className="flex-1" pad={false} title="Units" right={<span>1 to 10 of 28</span>}>
          <div className={`${grid} ${head}`}><span>Unit</span><span>Type</span><span>Tenant</span><span>Lease ends</span><span className="text-right">Rent</span><span className="text-right">Paid</span><span className="text-right">Balance</span><span className="pl-5">Status</span></div>
          {rows.map(([u, type, tenant, end, rent, paid, bal, s, t], i) => (
            <div key={u} className={`${grid} sc-pop items-center border-t border-line px-4 py-[6px] text-[12.5px] ${i === 6 ? 'bg-accent/[0.07]' : ''}`} style={{ animationDelay: `${i * 40}ms` }}>
              <span className="font-mono text-[11.5px] text-white">{u}</span>
              <span className="truncate text-[11.5px] text-dim">{type}</span>
              <span className={`truncate pr-3 ${tenant === 'Vacant' ? 'text-dim' : 'font-medium text-white'}`}>{tenant}</span>
              <span className="truncate text-muted">{end}</span>
              <span className="text-right tabular-nums text-muted">{rent}</span>
              <span className="text-right tabular-nums text-muted">{paid}</span>
              <span className={`text-right tabular-nums ${bal === '$0' ? 'text-dim' : 'text-accent-soft'}`}>{bal}</span>
              <span className="pl-5"><Tag t={t} dot>{s}</Tag></span>
            </div>
          ))}
        </Card>
        <div className="flex h-[168px] shrink-0 gap-3.5">
          <Card className="flex-1" pad={false} title="Receivables by age" right="$4,050 open">
            <Bars w={92} items={[['Current', 0.02, 'gray', '$0'], ['1 to 30 days', 0.67, 'amber', '$2,700'], ['31 to 60 days', 0.33, 'red', '$1,350'], ['Over 60 days', 0.02, 'gray', '$0']]} />
          </Card>
          <Card className="w-[400px] shrink-0" pad={false} title="Monthly charges" right="August">
            <Bars w={110} items={[['Base rent', 0.93, 'blue', '$35,100'], ['Parking', 0.12, 'violet', '$1,080'], ['Pet rent', 0.06, 'green', '$315'], ['Utilities billed', 0.16, 'amber', '$1,462']]} />
          </Card>
        </div>
      </Main>
      <Rail>
        <RailTitle right={<Tag t="red" dot>Late 44 days</Tag>}>Unit 207</RailTitle>
        <div className="rounded-[12px] border border-line bg-raised p-3">
          <div className="flex items-center gap-2.5">
            <Av i="GP" t="red" s={30} />
            <span className="min-w-0 flex-1"><span className="block text-[12.5px] font-medium text-white">Garrett Pollard</span><span className="block text-[11px] text-dim">Tenant since Dec 2024 · 2 occupants</span></span>
          </div>
          <div className="mt-3 border-t border-line pt-3">
            <Pairs items={[['Lease term', 'Dec 1, 2025 to Nov 30, 2026'], ['Monthly rent', '$1,350'], ['Security deposit', '$1,350 held'], ['Balance due', '$2,700', true]]} />
          </div>
        </div>
        <RailTitle right="Balance $2,700">Tenant ledger</RailTitle>
        <div className="flex flex-col">
          {([['Aug 1', 'Rent charge, August', '$1,350', '$2,700', 'red'], ['Jul 1', 'Rent charge, July', '$1,350', '$1,350', 'red'], ['Jun 2', 'Payment, bank transfer', '-$1,350', '$0', 'green'], ['Jun 1', 'Rent charge, June', '$1,350', '$1,350', 'gray']] as [string, string, string, string, Tone][]).map(([d, what, amt, bal, t]) => (
            <div key={d} className="flex items-center gap-2.5 border-t border-line py-[7px] text-[12px] first:border-t-0">
              <span className="h-6 w-[3px] rounded" style={{ backgroundColor: solid[t] }} />
              <span className="min-w-0 flex-1"><span className="block truncate text-white">{what}</span><span className="block text-[10.5px] text-dim">{d}</span></span>
              <span className="text-right"><span className="block tabular-nums text-white">{amt}</span><span className="block text-[10.5px] tabular-nums text-dim">{bal}</span></span>
            </div>
          ))}
        </div>
        <RailTitle right="Latest 2">Collection steps</RailTitle>
        <Feed items={[
          ['green', 'Reminder sent', 'Jul 6', 'Automatic reminder by email and text on day 5.', 'Rule · rent 5 days late'],
          ['red', 'Notice prepared', 'Aug 12', 'Late notice generated from the template and sent for review.', 'Awaiting manager'],
        ]} />
        <span className="mt-auto flex h-[36px] items-center justify-center gap-1.5 rounded-[10px] bg-accent text-[12.5px] font-medium text-white"><Ico n="dollar" s={14} />Record payment</span>
      </Rail>
    </Shell>
  );
}

function PmMaintenance() {
  const cols: { name: string; n: number; t: Tone; items: [string, string, string, string, Tone, string, string, string][] }[] = [
    { name: 'New', n: 4, t: 'red', items: [
      ['MR-1191', 'No hot water', 'Linden Square · Unit 212', 'Urgent', 'red', 'Plumbing', 'Unassigned', 'Reported 8:50 AM'],
      ['MR-1190', 'Dishwasher not draining', 'Maple Court · Unit 3B', 'Normal', 'blue', 'Appliances', 'Unassigned', 'Reported yesterday'],
      ['MR-1189', 'Hallway light out, 2nd floor', 'Oak Street Flats · Common', 'Low', 'gray', 'Electrical', 'Unassigned', 'Reported Aug 12'],
    ] },
    { name: 'Scheduled', n: 5, t: 'amber', items: [
      ['MR-1186', 'AC not cooling', 'Riverside Lofts · Unit 507', 'Urgent', 'red', 'HVAC', 'Penrose Heating & Air', 'Today, 1:00 PM'],
      ['MR-1183', 'Garbage disposal jammed', 'Elm Terrace · Unit 14', 'Normal', 'blue', 'Plumbing', 'Staff: Ray Dalton', 'Aug 15, 9:00 AM'],
      ['MR-1180', 'Make-ready: paint and clean', 'Oak Street Flats · Unit 105', 'Normal', 'blue', 'Turnover', 'Brightside Painting', 'Aug 18 to Aug 20'],
    ] },
    { name: 'In progress', n: 5, t: 'blue', items: [
      ['MR-1178', 'Roof leak over stairwell', 'Cedar Park Duplexes · Bldg C', 'Urgent', 'red', 'Roofing', 'Tollgate Roofing', 'Started Aug 13'],
      ['MR-1176', 'Replace range, approved by owner', 'Hawthorne Townhomes · Unit 9', 'Normal', 'blue', 'Appliances', 'Staff: Ray Dalton', 'Part arrives Aug 15'],
      ['MR-1174', 'Bathroom fan replacement', 'Birchwood Commons · Unit 21', 'Low', 'gray', 'Electrical', 'Staff: Mia Fenwick', 'Started today'],
    ] },
    { name: 'Completed', n: 3, t: 'green', items: [
      ['MR-1172', 'Clogged kitchen sink', 'Maple Court · Unit 11A', 'Normal', 'blue', 'Plumbing', 'Staff: Ray Dalton', 'Closed today · $0 parts'],
      ['MR-1169', 'Thermostat replaced', 'Linden Square · Unit 118', 'Normal', 'blue', 'HVAC', 'Penrose Heating & Air', 'Closed Aug 13 · $240'],
      ['MR-1165', 'Lock change after move-out', 'Oak Street Flats · Unit 301', 'Normal', 'blue', 'Turnover', 'Staff: Mia Fenwick', 'Closed Aug 12 · $68'],
    ] },
  ];
  return (
    <Shell app="Property Manager" org="Alderbrook Property Group" crumb={['Operations', 'Maintenance']} search="Search requests, units, vendors" action="New request" alerts={6}
      nav={pmNav('Maintenance')} side={pmSide}>
      <Main title="Maintenance requests" sub="17 open · 3 urgent · 8 properties"
        tools={<><Seg items={['Board', 'List', 'Calendar']} /><Btn icon="filter">Property: All</Btn><Btn icon="users">Vendor: All</Btn></>}>
        <div className="flex gap-3.5">
          <Kpi label="Open requests" value="17" delta="+4 this week" t="blue" sub="14 active · 3 on hold" p={0.55} icon="checkSq" />
          <Kpi label="Urgent" value="3" delta="1 unassigned" t="red" sub="Target: assigned in 2 hours" p={0.18} icon="flag" />
          <Kpi label="Time to complete" value="2.1 days" delta="-0.4 d" sub="Median · 64 closed in 30 days" p={0.5} icon="clock" />
          <Kpi label="Spend this month" value="$6,840" delta="Vendors 71%" t="amber" sub="Billed to owners: $5,910" p={0.62} icon="wallet" />
        </div>
        <div className="flex min-h-0 flex-1 gap-3">
          {cols.map((c, ci) => (
            <div key={c.name} className="flex min-w-0 flex-1 flex-col rounded-[14px] border border-line bg-base/50 p-2.5">
              <div className="flex items-center gap-2 px-1 pb-2.5 pt-1">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: solid[c.t] }} />
                <span className="whitespace-nowrap text-[13px] font-medium text-white">{c.name}</span>
                <span className="rounded-full bg-white/[0.08] px-1.5 text-[10.5px] leading-[17px] text-muted">{c.n}</span>
              </div>
              <div className="flex flex-col gap-2.5">
                {c.items.map(([id, title, where, pr, pt, cat, who, when], j) => (
                  <div key={id} className={`sc-pop rounded-[11px] border p-3 ${id === 'MR-1186' ? 'border-accent/50 bg-accent/[0.08]' : 'border-line bg-raised'}`} style={{ animationDelay: `${ci * 70 + j * 90}ms` }}>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10.5px] text-dim">{id}</span>
                      <Tag t={pt} dot>{pr}</Tag>
                    </div>
                    <div className="mt-1.5 truncate text-[12.5px] font-medium text-white">{title}</div>
                    <div className="mt-0.5 flex items-center gap-1 truncate text-[11px] text-dim"><Ico n="pin" s={11} /><span className="truncate">{where}</span></div>
                    <div className="mt-2.5 flex items-center gap-1.5">
                      <Tag>{cat}</Tag>
                      <span className="min-w-0 flex-1 truncate text-right text-[10.5px] text-muted">{who}</span>
                    </div>
                    <div className="mt-2 flex items-center gap-1.5 border-t border-line pt-2 text-[10.5px] text-dim"><Ico n="clock" s={11} /><span className="truncate">{when}</span></div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Main>
      <Rail>
        <RailTitle right={<Tag t="red" dot>Urgent</Tag>}>MR-1186</RailTitle>
        <div className="rounded-[12px] border border-line bg-raised p-3">
          <div className="text-[13px] font-medium text-white">AC not cooling</div>
          <div className="mt-0.5 text-[11px] text-dim">Riverside Lofts · Unit 507 · HVAC</div>
          <div className="mt-2.5 rounded-[9px] bg-white/[0.04] p-2.5 text-[11.5px] leading-[1.45] text-muted">Tenant reports the unit runs but blows warm air since last night. Indoor temperature 84 °F. Permission to enter: yes.</div>
          <div className="mt-3">
            <Pairs items={[['Tenant', 'Priya Venkataraman'], ['Vendor', 'Penrose Heating & Air'], ['Appointment', 'Today, 1:00 to 3:00 PM', true], ['Owner approval limit', '$500 per repair'], ['Bill to', 'Owner: Kovalik Holdings']]} />
          </div>
        </div>
        <RailTitle right="4 events">History</RailTitle>
        <Feed items={[
          ['red', 'Reported', 'Aug 13, 9:40 PM', 'Submitted from the tenant portal with 2 photos.', 'Priority set to urgent by rule'],
          ['amber', 'Assigned', '7:55 AM', 'Sent to Penrose Heating & Air, the preferred HVAC vendor for this property.', 'Laura Bennett'],
          ['blue', 'Confirmed', '8:20 AM', 'Vendor accepted and confirmed a 1:00 PM arrival. Tenant notified by text.', 'Work order WO-0762'],
          ['gray', 'Next', '1:00 PM', 'Technician visit. Estimate above $500 goes to the owner for approval.', 'Planned'],
        ]} />
        <div className="mt-auto flex gap-2">
          <span className="inline-flex h-[34px] flex-1 items-center justify-center rounded-[10px] bg-accent text-[12.5px] font-medium text-white">Message tenant</span>
          <Btn icon="phone">Vendor</Btn>
        </div>
      </Rail>
    </Shell>
  );
}

/* ====================================================== Lease management */

const lsNav = (on: string): { title: string; items: NavItem[] }[] => {
  const it = (l: string, i: string, b?: string, bt?: Tone): NavItem => ({ l, i, b, bt, on: l === on });
  return [
    { title: 'Leases', items: [it('Lease register', 'file', '62'), it('Critical dates', 'cal', '9', 'red'), it('Premises', 'building'), it('Landlords', 'users', '41')] },
    { title: 'Payments', items: [it('Payment schedule', 'dollar'), it('Escalations', 'line', '3', 'amber'), it('Reconciliations', 'checkSq')] },
    { title: 'Library', items: [it('Documents', 'box'), it('Clauses', 'columns'), it('Amendments', 'note')] },
    { title: 'Insights', items: [it('Reports', 'chart'), it('Audit trail', 'shield'), it('Settings', 'cog')] },
  ];
};
const lsSide = <SidePlan label="Notice dates met" value="100%" p={1} note="14 of 14 in the last 12 months" />;

function LeaseRegister() {
  const rows: [string, string, string, string, string, string, string, string, Tone][] = [
    ['LS-0114', 'Store 114 · Plano, TX', 'Meridian Crossing Retail LP', 'Retail', '8,400', '$22,400', 'Jun 30, 2027', 'Renewal notice · 47 days', 'red'],
    ['LS-0203', 'Store 203 · Tempe, AZ', 'Saguaro Plaza Partners', 'Retail', '6,900', '$16,675', 'Jan 31, 2027', 'Expiration · 170 days', 'amber'],
    ['LS-0009', 'Reno distribution center', 'Truckee Industrial Trust', 'Industrial', '142,000', '$88,750', 'Dec 31, 2031', 'Escalation · Jan 1', 'blue'],
    ['LS-0131', 'Store 131 · Boise, ID', 'Capitol Row Holdings', 'Retail', '7,200', '$15,600', 'Oct 31, 2029', 'Escalation · Nov 1', 'blue'],
    ['LS-0002', 'Head office · Denver, CO', 'Larimer Tower Associates', 'Office', '31,500', '$91,875', 'Apr 30, 2030', 'No date in 12 months', 'gray'],
    ['LS-0176', 'Store 176 · Tulsa, OK', 'Utica Square Properties', 'Retail', '9,100', '$18,958', 'Mar 31, 2028', 'Option notice · 139 days', 'amber'],
    ['LS-0158', 'Store 158 · Omaha, NE', 'Dodge Street Centers', 'Retail', '5,600', '$11,900', 'Sep 30, 2026', 'Expiration · 47 days', 'red'],
    ['LS-0190', 'Store 190 · Loveland, CO', 'Poudre Valley Retail', 'Retail', '7,800', '$17,550', 'Aug 31, 2032', 'Rent starts · Sep 1', 'violet'],
  ];
  const grid = 'grid grid-cols-[70px_minmax(0,1fr)_minmax(0,1fr)_66px_82px_96px_170px]';
  return (
    <Shell app="Lease Register" org="Corliss & Vane Outdoor Co." crumb={['Leases', 'Lease register']} search="Search leases, premises, landlords" action="New lease" alerts={4}
      nav={lsNav('Lease register')} side={lsSide}>
      <Main title="Lease register" sub="62 active leases · 612,400 sq ft · 14 states"
        tools={<><Seg items={['Active', 'In negotiation', 'Expired']} /><Btn icon="filter">Type: All</Btn><Btn icon="file">Export</Btn></>}>
        <div className="flex gap-3.5">
          <Kpi label="Active leases" value="62" delta="+2 this year" t="blue" sub="612,400 sq ft under lease" p={0.7} icon="file" />
          <Kpi label="Annual base rent" value="$9.41M" delta="+3.1%" sub="$784,200 per month" p={0.78} icon="dollar" />
          <Kpi label="Critical dates in 90 days" value="9" delta="2 in 47 days" t="red" sub="4 notices · 3 escalations" p={0.3} icon="cal" />
          <Kpi label="Expiring in 12 months" value="7" delta="3 no decision" t="amber" sub="$1.18M annual rent at stake" p={0.4} icon="flag" />
        </div>
        <Card className="flex-1" pad={false} title="Leases" right={<><Btn icon="filter">Next date: Soonest</Btn><span>1 to 8 of 62</span></>}>
          <div className={`${grid} ${head}`}><span>Lease</span><span>Premises</span><span>Landlord</span><span className="text-right">Sq ft</span><span className="text-right">Monthly</span><span className="pl-4">Expires</span><span>Next critical date</span></div>
          {rows.map(([id, prem, ll, , sf, rent, exp, next, t], i) => (
            <div key={id} className={`${grid} ${row} ${i === 0 ? 'bg-accent/[0.07]' : ''}`} style={{ animationDelay: `${i * 45}ms` }}>
              <span className="font-mono text-[11.5px] text-muted">{id}</span>
              <span className="truncate pr-3 font-medium text-white">{prem}</span>
              <span className="truncate pr-3 text-muted">{ll}</span>
              <span className="text-right tabular-nums text-muted">{sf}</span>
              <span className="text-right tabular-nums text-white">{rent}</span>
              <span className="whitespace-nowrap pl-4 text-muted">{exp}</span>
              <span><Tag t={t} dot>{next}</Tag></span>
            </div>
          ))}
        </Card>
        <div className="flex h-[168px] shrink-0 gap-3.5">
          <Card className="flex-1" pad={false} title="Expirations by year" right="62 leases">
            <Bars w={60} items={[['2026', 0.12, 'red', '2 · $0.34M'], ['2027', 0.41, 'amber', '7 · $1.21M'], ['2028', 0.65, 'blue', '11 · $1.52M'], ['2029', 0.82, 'blue', '14 · $1.87M'], ['2030 on', 1, 'blue', '28 · $4.47M']]} />
          </Card>
          <Card className="w-[400px] shrink-0" pad={false} title="Annual rent by type" right="$9.41M">
            <Bars w={84} items={[['Retail', 0.62, 'blue', '$5.86M'], ['Industrial', 0.25, 'violet', '$2.33M'], ['Office', 0.13, 'green', '$1.22M']]} />
          </Card>
        </div>
      </Main>
      <Rail>
        <RailTitle right={<Tag t="red" dot>47 days</Tag>}>LS-0114</RailTitle>
        <div className="rounded-[12px] border border-line bg-raised p-3">
          <div className="text-[13px] font-medium text-white">Store 114 · Plano, TX</div>
          <div className="mt-0.5 truncate text-[11px] text-dim">Meridian Crossing Retail LP · owner Dana Whitcombe</div>
          <div className="mt-3">
            <Pairs items={[['Term ends', 'Jun 30, 2027'], ['Renewal option', '1 x 5 years'], ['Notice deadline', 'Sep 30, 2026', true], ['Current base rent', '$22,400 / mo']]} />
          </div>
          <div className="mt-3 flex gap-2">
            <span className="inline-flex h-[30px] flex-1 items-center justify-center rounded-[9px] bg-accent text-[12px] font-medium text-white">Open lease</span>
            <Btn>Assign</Btn>
          </div>
        </div>
        <RailTitle right="Next 60 days">Upcoming</RailTitle>
        <div className="flex flex-col gap-1.5">
          {([['Sep 1', 'Rent commencement', 'LS-0190 · Loveland', 'violet'], ['Sep 30', 'Renewal notice deadline', 'LS-0114 · Plano', 'red'], ['Sep 30', 'Lease expiration', 'LS-0158 · Omaha', 'red']] as [string, string, string, Tone][]).map(([d, what, where, t]) => (
            <div key={what + where} className="flex items-center gap-2.5 rounded-[10px] border border-line bg-raised px-2.5 py-2">
              <span className="w-[42px] shrink-0 text-[11px] font-medium" style={{ color: solid[t] }}>{d}</span>
              <span className="min-w-0 flex-1"><span className="block truncate text-[12px] text-white">{what}</span><span className="block truncate text-[10.5px] text-dim">{where}</span></span>
            </div>
          ))}
        </div>
        <RailTitle right="This week">Activity</RailTitle>
        <Feed items={[
          ['red', 'Reminder', 'Today', 'Renewal notice for LS-0114 is due in 47 days and has no decision recorded.', 'Sent to real estate and finance'],
          ['blue', 'Amendment', 'Aug 12', 'Second amendment to LS-0009 uploaded and abstracted. Term extended to 2031.', 'Reviewed by Owen Baptiste'],
          ['green', 'Payment', 'Aug 3', 'August rent run approved: 62 leases, $1,012,640 including charges.', 'Exported to accounts payable'],
        ]} />
      </Rail>
    </Shell>
  );
}

function LeaseRecord() {
  const terms: [string, string][] = [
    ['Landlord', 'Meridian Crossing Retail LP'], ['Premises', '8,400 sq ft · Suite 120'], ['Lease type', 'Triple net (NNN)'], ['Use', 'Retail store'],
    ['Commencement', 'Jul 1, 2022'], ['Expiration', 'Jun 30, 2027'], ['Initial term', '60 months'], ['Renewal options', '1 x 5 years at market'],
    ['Base rent, year 5', '$32.00 / sq ft'], ['Escalation', '+$1.00 / sq ft each year'], ['Security deposit', '$39,200'], ['Guarantor', 'Parent company'],
  ];
  const sched: [string, string, string, string, string, string, Tone][] = [
    ['Year 1', 'Jul 2022 to Jun 2023', '$28.00', '$235,200', '$19,600', 'Paid', 'gray'],
    ['Year 2', 'Jul 2023 to Jun 2024', '$29.00', '$243,600', '$20,300', 'Paid', 'gray'],
    ['Year 3', 'Jul 2024 to Jun 2025', '$30.00', '$252,000', '$21,000', 'Paid', 'gray'],
    ['Year 4', 'Jul 2025 to Jun 2026', '$31.00', '$260,400', '$21,700', 'Paid', 'gray'],
    ['Year 5', 'Jul 2026 to Jun 2027', '$32.00', '$268,800', '$22,400', 'Current', 'green'],
    ['Option', 'Jul 2027 to Jun 2032', 'Market', 'To be set', 'To be set', 'Not exercised', 'amber'],
  ];
  const sg = 'grid grid-cols-[58px_minmax(0,1fr)_66px_80px_72px_118px]';
  const pg = 'grid grid-cols-[78px_minmax(0,1fr)_92px_92px_92px_100px_104px]';
  return (
    <Shell app="Lease Register" org="Corliss & Vane Outdoor Co." crumb={['Leases', 'Lease register', 'LS-0114']} search="Search leases, premises, landlords" action="New lease" alerts={4}
      nav={lsNav('Lease register')} side={lsSide}>
      <Main title="LS-0114 · Store 114, Plano, TX" sub="2301 Meridian Crossing Blvd, Suite 120 · owner Dana Whitcombe"
        tools={<><Tag t="red" dot>Notice due in 47 days</Tag><Btn icon="note">Add amendment</Btn><Btn icon="file">Abstract PDF</Btn></>}>
        <Card title="Key terms" right={<span>Source: lease, section references on each field</span>}>
          <div className="grid grid-cols-4 gap-x-5 gap-y-3.5">
            {terms.map(([l, v]) => (
              <span key={l} className="min-w-0">
                <span className="block text-[10.5px] uppercase tracking-[0.08em] text-dim">{l}</span>
                <span className="mt-0.5 block truncate text-[13px] font-medium text-white">{v}</span>
              </span>
            ))}
          </div>
        </Card>
        <div className="flex h-[296px] shrink-0 gap-3.5">
          <Card className="flex-1" pad={false} title="Base rent schedule" right={<span>Total for the initial term: $1,260,000</span>}>
            <div className={`${sg} ${head}`}><span>Period</span><span>Dates</span><span className="text-right">Per sq ft</span><span className="text-right">Annual</span><span className="text-right">Monthly</span><span className="pl-3">Status</span></div>
            {sched.map(([p, d, psf, yr, mo, s, t], i) => (
              <div key={p} className={`${sg} ${row} ${i === 4 ? 'bg-accent/[0.07]' : ''}`} style={{ animationDelay: `${i * 45}ms` }}>
                <span className="font-medium text-white">{p}</span>
                <span className="truncate text-muted">{d}</span>
                <span className="text-right tabular-nums text-muted">{psf}</span>
                <span className="text-right tabular-nums text-muted">{yr}</span>
                <span className="text-right tabular-nums text-white">{mo}</span>
                <span className="pl-3"><Tag t={t} dot>{s}</Tag></span>
              </div>
            ))}
          </Card>
          <Card className="w-[280px] shrink-0" pad={false} title="Clauses" right="5 of 18">
            {([['Renewal option', 'Sec. 3.2 · notice 9 months before end', 'red'], ['Operating expenses', 'Sec. 5.1 · pro rata share 6.4%', 'blue'], ['Assignment and sublease', 'Sec. 11 · landlord consent required', 'gray'], ['Co-tenancy', 'Sec. 14.3 · relief if the anchor closes', 'violet'], ['Surrender', 'Sec. 19 · remove signage and fixtures', 'gray']] as [string, string, Tone][]).map(([n, d, t]) => (
              <div key={n} className="flex items-center gap-2.5 border-t border-line px-4 py-[7px] first:border-t-0">
                <span className="h-7 w-[3px] shrink-0 rounded" style={{ backgroundColor: solid[t] }} />
                <span className="min-w-0 flex-1"><span className="block truncate text-[12.5px] font-medium text-white">{n}</span><span className="block truncate text-[11px] text-dim">{d}</span></span>
                <Ico n="right" s={13} className="text-dim" />
              </div>
            ))}
          </Card>
        </div>
        <Card className="flex-1" pad={false} title="Payments" right={<span>Monthly total from Jul 2026: $26,950</span>}>
          <div className={`${pg} ${head}`}><span>Due</span><span>Period</span><span className="text-right">Base rent</span><span className="text-right">CAM est.</span><span className="text-right">Total</span><span className="pl-5">Invoice</span><span>Status</span></div>
          {([['Sep 1', 'September 2026', '$22,400', '$4,550', '$26,950', 'Not received', 'Scheduled', 'gray'], ['Aug 1', 'August 2026', '$22,400', '$4,550', '$26,950', 'INV-8841', 'Paid Jul 30', 'green'], ['Jul 1', 'July 2026 · escalation applied', '$22,400', '$4,550', '$26,950', 'INV-8702', 'Paid Jun 29', 'green']] as [string, string, string, string, string, string, string, Tone][]).map(([due, per, base, cam, tot, inv, s, t]) => (
            <div key={due} className={`${pg} ${row}`}>
              <span className="text-white">{due}</span>
              <span className="truncate pr-3 text-muted">{per}</span>
              <span className="text-right tabular-nums text-muted">{base}</span>
              <span className="text-right tabular-nums text-muted">{cam}</span>
              <span className="text-right tabular-nums text-white">{tot}</span>
              <span className="truncate pl-5 font-mono text-[11.5px] text-dim">{inv}</span>
              <span><Tag t={t} dot>{s}</Tag></span>
            </div>
          ))}
        </Card>
      </Main>
      <Rail>
        <div className="flex items-center gap-3 rounded-[12px] border border-accent/30 bg-accent/10 p-3">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[9px] bg-accent text-white"><Ico n="bell" s={16} /></span>
          <span className="flex-1">
            <span className="block text-[12.5px] font-medium text-white">Renewal notice due Sep 30</span>
            <span className="block text-[11px] text-accent-soft">47 days · no decision recorded</span>
          </span>
        </div>
        <RailTitle right="5 dates">Critical dates</RailTitle>
        <div className="flex flex-col gap-1.5">
          {([['Jul 1, 2026', 'Rent escalation to $32.00', 'Applied', 'green'], ['Sep 30, 2026', 'Renewal notice deadline', '47 days', 'red'], ['Mar 31, 2027', 'CAM reconciliation due', '229 days', 'gray'], ['Jun 30, 2027', 'Lease expiration', '320 days', 'amber'], ['Jul 30, 2027', 'Surrender and restoration', 'If not renewed', 'gray']] as [string, string, string, Tone][]).map(([d, what, s, t]) => (
            <div key={what} className="flex items-center gap-2.5 rounded-[10px] border border-line bg-raised px-2.5 py-2">
              <span className="h-2.5 w-2.5 shrink-0 rotate-45" style={{ backgroundColor: solid[t] }} />
              <span className="min-w-0 flex-1"><span className="block truncate text-[12px] text-white">{what}</span><span className="block text-[10.5px] text-dim">{d}</span></span>
              <Tag t={t}>{s}</Tag>
            </div>
          ))}
        </div>
        <RailTitle right="6 files">Documents</RailTitle>
        <div className="flex flex-col">
          {[['Lease agreement, executed', 'Jun 14, 2022 · 64 pages'], ['First amendment', 'Feb 3, 2024 · signage'], ['Commencement letter', 'Jul 1, 2022'], ['CAM reconciliation 2025', 'Mar 28, 2026'], ['Certificate of insurance', 'Expires Jan 1, 2027']].map(([n, d]) => (
            <div key={n} className="flex items-center gap-2 border-t border-line py-[6px] text-[12px] first:border-t-0">
              <Ico n="file" s={13} className="text-dim" />
              <span className="min-w-0 flex-1 truncate text-white">{n}</span>
              <span className="shrink-0 text-[10.5px] text-dim">{d}</span>
            </div>
          ))}
        </div>
        <div className="mt-auto flex gap-2">
          <span className="inline-flex h-[34px] flex-1 items-center justify-center rounded-[10px] bg-accent text-[12.5px] font-medium text-white">Record decision</span>
          <Btn icon="users">Assign</Btn>
        </div>
      </Rail>
    </Shell>
  );
}

function LeaseCalendar() {
  /* Months run Aug 2026 (0) to Jul 2027 (11). Marker position is month index plus the day as a fraction of the month. */
  const months = ['Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'];
  const rows: [string, string, string, number, [number, 'notice' | 'esc' | 'exp' | 'start', string][]][] = [
    ['LS-0114', 'Store 114 · Plano, TX', '$22,400 / mo', 11, [[1.97, 'notice', 'Notice Sep 30'], [10.97, 'exp', 'Expires Jun 30']]],
    ['LS-0158', 'Store 158 · Omaha, NE', '$11,900 / mo', 2, [[1.97, 'exp', 'Expires Sep 30']]],
    ['LS-0203', 'Store 203 · Tempe, AZ', '$16,675 / mo', 6, [[5.97, 'exp', 'Expires Jan 31']]],
    ['LS-0190', 'Store 190 · Loveland, CO', '$17,550 / mo', 12, [[1.0, 'start', 'Rent starts Sep 1']]],
    ['LS-0131', 'Store 131 · Boise, ID', '$15,600 / mo', 12, [[3.0, 'esc', 'Escalation Nov 1']]],
    ['LS-0176', 'Store 176 · Tulsa, OK', '$18,958 / mo', 12, [[4.97, 'notice', 'Option notice Dec 31']]],
    ['LS-0009', 'Reno distribution center', '$88,750 / mo', 12, [[5.0, 'esc', 'Escalation Jan 1']]],
    ['LS-0002', 'Head office · Denver, CO', '$91,875 / mo', 12, [[9.0, 'esc', 'Escalation May 1']]],
  ];
  const kind: Record<string, [Tone, string]> = { notice: ['red', 'Notice deadline'], esc: ['blue', 'Rent escalation'], exp: ['amber', 'Expiration'], start: ['violet', 'Rent start'] };
  return (
    <Shell app="Lease Register" org="Corliss & Vane Outdoor Co." crumb={['Leases', 'Critical dates']} search="Search leases, premises, landlords" action="New reminder" alerts={4}
      nav={lsNav('Critical dates')} side={lsSide}>
      <Main title="Critical dates" sub="Next 12 months · 23 dates on 19 leases"
        tools={<><Seg items={['Timeline', 'List', 'Month']} /><Btn icon="filter">Kind: All</Btn><Btn icon="users">Owner: All</Btn></>}>
        <div className="flex gap-3.5">
          <Kpi label="Next 30 days" value="1" delta="Rent start" t="violet" sub="LS-0190 on Sep 1" p={0.1} icon="cal" />
          <Kpi label="Next 90 days" value="9" delta="4 notices" t="red" sub="2 without a recorded decision" p={0.4} icon="flag" />
          <Kpi label="Escalations in 12 months" value="31" delta="+$214k / yr" t="blue" sub="Fed to the payment schedule" p={0.5} icon="line" />
          <Kpi label="Reminders acknowledged" value="96%" delta="1 overdue" t="amber" sub="Sent at 180, 90 and 30 days" p={0.96} icon="bell" />
        </div>
        <Card className="flex-1" pad={false}>
          <div className="relative flex h-full flex-col">
            <div className="flex h-[40px] shrink-0 border-b border-line text-[11px] text-dim">
              <span className="flex w-[250px] shrink-0 items-center gap-2.5 px-4">
                {(['notice', 'esc', 'exp'] as const).map((k) => <span key={k} className="flex items-center gap-1.5 whitespace-nowrap"><span className="h-2 w-2 rotate-45" style={{ backgroundColor: solid[kind[k][0]] }} />{k === 'notice' ? 'Notice' : k === 'esc' ? 'Escalation' : 'Expiry'}</span>)}
              </span>
              <span className="flex flex-1">
                {months.map((m, i) => (
                  <span key={m} className="flex flex-1 flex-col justify-center border-l border-line px-2"><span className="text-[10px] uppercase tracking-[0.08em]">{i < 5 ? '2026' : '2027'}</span><span className={i === 0 ? 'text-white' : ''}>{m}</span></span>
                ))}
              </span>
            </div>
            <div className="relative flex min-h-0 flex-1 flex-col">
              <div className="pointer-events-none absolute inset-y-0 left-[250px] right-0 flex">
                {months.map((m, i) => <span key={m} className={`flex-1 border-l border-line ${i === 0 ? 'bg-accent/[0.05]' : ''}`} />)}
              </div>
              <div className="pointer-events-none absolute inset-y-0 z-10 w-px bg-accent" style={{ left: 'calc(250px + (100% - 250px) * 0.0376)' }}>
                <span className="absolute -left-[22px] -top-[9px] rounded-full bg-accent px-2 text-[10px] font-medium leading-[18px] text-white">Today</span>
              </div>
              {rows.map(([id, prem, rent, end, marks], i) => (
                <div key={id} className="relative flex flex-1 items-center border-b border-line last:border-b-0">
                  <span className="flex w-[250px] shrink-0 items-center gap-2.5 px-4">
                    <span className="grid h-[26px] w-[26px] shrink-0 place-items-center rounded-[7px] bg-white/[0.07] text-dim"><Ico n="building" s={13} /></span>
                    <span className="min-w-0"><span className="block truncate text-[12.5px] font-medium text-white">{prem}</span><span className="block truncate text-[11px] text-dim">{id} · {rent}</span></span>
                  </span>
                  <span className="relative h-[26px] flex-1">
                    <span className="sc-growx absolute inset-y-[9px] left-0 rounded-full bg-white/[0.12]" style={{ width: `${(end / 12) * 100}%`, animationDelay: `${i * 60}ms` }} />
                    {marks.map(([x, k, label]) => (
                      <span key={label} className="absolute top-1/2 flex -translate-y-1/2 items-center gap-1.5" style={x > 8.5 ? { right: `${100 - (x / 12) * 100}%`, flexDirection: 'row-reverse' } : { left: `${(x / 12) * 100}%` }}>
                        <span className="h-3 w-3 shrink-0 rotate-45 border-2 border-white" style={{ backgroundColor: solid[kind[k][0]], marginLeft: x > 8.5 ? 0 : -6, marginRight: x > 8.5 ? -6 : 0 }} />
                        <span className="whitespace-nowrap rounded-full px-2 text-[10.5px] font-medium leading-[19px]" style={{ color: '#fff', backgroundColor: `${solid[kind[k][0]]}55` }}>{label}</span>
                      </span>
                    ))}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </Main>
      <Rail>
        <RailTitle right="2 need a decision">Decisions due</RailTitle>
        <div className="flex flex-col gap-1.5">
          {([['Renew Store 114, Plano?', 'Notice by Sep 30 · owner Dana Whitcombe', 'Open', 'red'], ['Exit Store 158, Omaha', 'Expires Sep 30 · surrender plan approved', 'Decided', 'green'], ['Renew Store 203, Tempe?', 'Expires Jan 31 · landlord proposal received', 'Open', 'amber'], ['Exercise option, Store 176?', 'Notice by Dec 31 · sales review in October', 'Planned', 'gray']] as [string, string, string, Tone][]).map(([n, d, s, t]) => (
            <div key={n} className="flex items-center gap-2.5 rounded-[10px] border border-line bg-raised px-2.5 py-2">
              <span className="h-8 w-[3px] shrink-0 rounded" style={{ backgroundColor: solid[t] }} />
              <span className="min-w-0 flex-1"><span className="block truncate text-[12px] text-white">{n}</span><span className="block truncate text-[10.5px] text-dim">{d}</span></span>
              <Tag t={t}>{s}</Tag>
            </div>
          ))}
        </div>
        <RailTitle right="Due Sep 1">September rent run</RailTitle>
        <div className="rounded-[12px] border border-line bg-raised p-3">
          <Pairs items={[['Leases in the run', '62'], ['Base rent', '$801,750'], ['Operating charges, est.', '$228,440'], ['Total to pay', '$1,030,190', true], ['Change from August', '+$17,550 · LS-0190']]} />
          <div className="mt-3"><Meter p={0.35} t="blue" h={4} /></div>
          <div className="mt-2 text-[11px] text-dim">22 of 62 landlord invoices matched</div>
        </div>
        <RailTitle right="Rules">Reminders</RailTitle>
        <Feed items={[
          ['red', 'Notice deadlines', '180 / 90 / 30 d', 'Lease owner and real estate director, then the CFO at 30 days.', 'Escalates until acknowledged'],
          ['blue', 'Escalations', '45 d', 'Finance confirms the new amount before the payment schedule changes.', 'Fixed, percentage or index'],
          ['amber', 'Expirations', '12 months', 'Opens a renew or exit decision with the store results attached.', 'Owner: real estate'],
        ]} />
      </Rail>
    </Shell>
  );
}

/* ================================== Real estate transaction management */

const txNav = (on: string): { title: string; items: NavItem[] }[] => {
  const it = (l: string, i: string, b?: string, bt?: Tone): NavItem => ({ l, i, b, bt, on: l === on });
  return [
    { title: 'Transactions', items: [it('Open files', 'file', '34'), it('Deadlines', 'cal', '14', 'red'), it('Closings', 'flag', '11'), it('Listings', 'building', '19')] },
    { title: 'Broker', items: [it('Compliance review', 'shield', '8', 'amber'), it('Commissions', 'dollar', '4'), it('Checklists', 'checkSq')] },
    { title: 'Office', items: [it('Agents', 'users', '27'), it('Contacts', 'phone'), it('Documents', 'box')] },
    { title: 'Insights', items: [it('Reports', 'chart'), it('Settings', 'cog')] },
  ];
};
const txSide = <SidePlan label="Files approved before closing" value="97%" p={0.97} note="Last 90 days · 2 of 71 closed late" />;

function TxPipeline() {
  const rows: [string, string, string, string, Tone, string, string, Tone, string, string, number, string, Tone][] = [
    ['TX-2418', '1418 Wren Hollow Dr', 'Cary, NC · single family', 'Buyer', 'blue', 'Elena Marchetti', 'EM', 'violet', '$486,000', 'Aug 28', 0.5, 'Appraisal ordered', 'blue'],
    ['TX-2421', '77 Kestrel Ridge Ct', 'Apex, NC · single family', 'Seller', 'violet', 'Jonah Whitaker', 'JW', 'green', '$615,000', 'Aug 21', 0.94, 'Clear to close', 'green'],
    ['TX-2425', '302 Alder Mill Rd, Unit 4', 'Raleigh, NC · condo', 'Buyer', 'blue', 'Sasha Okonkwo', 'SO', 'amber', '$274,500', 'Sep 12', 0.38, 'Due diligence', 'amber'],
    ['TX-2409', '9 Foxglove Terrace', 'Durham, NC · townhome', 'Seller', 'violet', 'Elena Marchetti', 'EM', 'violet', '$352,000', 'Aug 19', 0.88, 'Compliance hold', 'red'],
    ['TX-2427', '2650 Tanager Pointe Ln', 'Wake Forest, NC · single family', 'Both', 'green', 'Miles Castellan', 'MC', 'blue', '$729,000', 'Sep 26', 0.21, 'Under contract', 'gray'],
    ['TX-2416', '415 Sorrel Bend Way', 'Holly Springs, NC · single family', 'Buyer', 'blue', 'Priscilla Vaughn', 'PV', 'red', '$438,900', 'Sep 4', 0.61, 'In underwriting', 'blue'],
    ['TX-2430', '18 Larkmoor Close', 'Chapel Hill, NC · single family', 'Seller', 'violet', 'Jonah Whitaker', 'JW', 'green', '$892,000', 'Oct 2', 0.12, 'Under contract', 'gray'],
    ['TX-2412', '5120 Quillfeather Ave', 'Garner, NC · single family', 'Buyer', 'blue', 'Sasha Okonkwo', 'SO', 'amber', '$318,000', 'Aug 25', 0.81, 'Repairs negotiated', 'amber'],
  ];
  const grid = 'grid grid-cols-[70px_minmax(0,1fr)_62px_142px_82px_64px_100px_150px] items-center';
  return (
    <Shell app="Transactions" org="Harlan & Pryce Realty" crumb={['Transactions', 'Open files']} search="Search addresses, clients, agents" action="New transaction" alerts={8}
      nav={txNav('Open files')} side={txSide}>
      <Main title="Open transactions" sub="34 under contract · 11 closing in 30 days"
        tools={<><Seg items={['All', 'Buyer side', 'Seller side']} /><Btn icon="users">Agent: All</Btn><Btn icon="cal">Close date</Btn></>}>
        <div className="flex gap-3.5">
          <Kpi label="Under contract" value="34" delta="+5 this month" t="blue" sub="$15.9M in sale price" p={0.68} icon="file" />
          <Kpi label="Closing in 30 days" value="11" delta="$5.2M" sub="7 clear to close or scheduled" p={0.64} icon="flag" />
          <Kpi label="Deadlines this week" value="14" delta="2 today" t="red" sub="1 overdue: TX-2409 disclosure" p={0.5} icon="cal" />
          <Kpi label="Pending commission" value="$412,600" delta="34 files" t="amber" sub="Gross, before agent splits" p={0.58} icon="dollar" />
        </div>
        <Card className="flex-1" pad={false} title="Files" right={<><Btn icon="filter">Stage: All</Btn><span>1 to 8 of 34</span></>}>
          <div className={`${grid} px-4 py-2 text-[11px] uppercase tracking-[0.08em] text-dim`}>
            <span>File</span><span>Property</span><span>Side</span><span>Agent</span><span className="text-right">Price</span><span className="pl-4">Close</span><span className="pl-2">Checklist</span><span className="pl-3">Stage</span>
          </div>
          {rows.map(([id, addr, city, side, sdt, agent, ini, at, price, close, p, s, t], i) => (
            <div key={id} className={`sc-pop ${grid} border-t border-line px-4 py-[6px] text-[12.5px] ${i === 0 ? 'bg-accent/[0.07]' : ''}`} style={{ animationDelay: `${i * 45}ms` }}>
              <span className="font-mono text-[11.5px] text-muted">{id}</span>
              <span className="min-w-0 pr-3"><span className="block truncate font-medium leading-tight text-white">{addr}</span><span className="block truncate text-[10.5px] leading-tight text-dim">{city}</span></span>
              <span><Tag t={sdt}>{side}</Tag></span>
              <span className="flex min-w-0 items-center gap-2 text-muted"><Av i={ini} t={at} s={20} /><span className="truncate">{agent}</span></span>
              <span className="text-right tabular-nums text-white">{price}</span>
              <span className={`whitespace-nowrap pl-4 ${t === 'red' ? 'text-accent-soft' : 'text-muted'}`}>{close}</span>
              <span className="flex items-center gap-2 pl-2"><Meter p={p} t={t === 'gray' ? 'blue' : t} delay={i * 45} /><span className="w-7 shrink-0 text-right text-[11px] text-dim tabular-nums">{Math.round(p * 100)}%</span></span>
              <span className="pl-3"><Tag t={t} dot>{s}</Tag></span>
            </div>
          ))}
        </Card>
        <div className="flex h-[168px] shrink-0 gap-3.5">
          <Card className="flex-1" pad={false} title="Files by stage" right="34 open">
            <Bars w={128} items={[['Under contract', 0.5, 'gray', '6 files'], ['Due diligence', 0.75, 'amber', '9 files'], ['Appraisal and loan', 1, 'blue', '12 files'], ['Clear to close', 0.42, 'green', '5 files'], ['Compliance hold', 0.17, 'red', '2 files']]} />
          </Card>
          <Card className="w-[400px] shrink-0" pad={false} title="Deadlines this week" right="14 dates">
            <Bars w={128} items={[['Due diligence ends', 0.6, 'red', '3'], ['Earnest money due', 0.4, 'amber', '2'], ['Appraisal due', 0.6, 'blue', '3'], ['Loan commitment', 0.4, 'blue', '2'], ['Closings', 0.8, 'green', '4']]} />
          </Card>
        </div>
      </Main>
      <Rail>
        <RailTitle right="2 today">Deadlines</RailTitle>
        <div className="flex flex-col gap-1.5">
          {([['Overdue', 'Seller disclosure, signed copy', 'TX-2409 · 9 Foxglove Terrace', 'red'], ['Today', 'Due diligence period ends, 5:00 PM', 'TX-2425 · 302 Alder Mill Rd', 'red'], ['Today', 'Appraisal report due from lender', 'TX-2418 · 1418 Wren Hollow Dr', 'amber'], ['Aug 15', 'Earnest money deposit due', 'TX-2427 · 2650 Tanager Pointe', 'amber'], ['Aug 17', 'Loan commitment date', 'TX-2416 · 415 Sorrel Bend Way', 'blue'], ['Aug 19', 'Closing, 2:00 PM', 'TX-2409 · 9 Foxglove Terrace', 'green']] as [string, string, string, Tone][]).map(([d, what, where, t]) => (
            <div key={what} className="flex items-center gap-2.5 rounded-[10px] border border-line bg-raised px-2.5 py-2">
              <span className="w-[48px] shrink-0 text-[11px] font-medium" style={{ color: solid[t] }}>{d}</span>
              <span className="min-w-0 flex-1"><span className="block truncate text-[12px] text-white">{what}</span><span className="block truncate text-[10.5px] text-dim">{where}</span></span>
            </div>
          ))}
        </div>
        <RailTitle right="Live">Activity</RailTitle>
        <Feed items={[
          ['green', 'Clear to close', '11:05 AM', 'Lender issued clear to close on 77 Kestrel Ridge Ct.', 'TX-2421 · closing Aug 21'],
          ['red', 'Compliance hold', '9:30 AM', 'Broker returned the disclosure on TX-2409. One signature is missing.', 'Reviewed by Laura Bennett'],
          ['blue', 'Document signed', '8:48 AM', 'Repair addendum signed by both parties on 5120 Quillfeather Ave.', 'TX-2412 · e-signature'],
          ['amber', 'New file', 'Aug 13', 'Contract accepted on 18 Larkmoor Close. Checklist created.', 'TX-2430 · 31 items'],
        ]} />
      </Rail>
    </Shell>
  );
}

function TxFile() {
  const steps: [string, string, string, 'done' | 'now' | 'next'][] = [
    ['Contract accepted', 'Jul 24', 'Effective date', 'done'],
    ['Earnest money', 'Jul 29', '$10,000 received', 'done'],
    ['Due diligence', 'Aug 7', 'Ended, repairs agreed', 'done'],
    ['Appraisal', 'Aug 14', 'Report due today', 'now'],
    ['Loan commitment', 'Aug 20', 'In underwriting', 'next'],
    ['Closing', 'Aug 28', 'Tolland Title, 10:00 AM', 'next'],
  ];
  const docs: [string, string, string, string, string, string, Tone][] = [
    ['Buyer agency agreement', 'Contract', 'Before offer', 'Elena Marchetti', 'Jul 18', 'Approved', 'green'],
    ['Purchase contract, fully executed', 'Contract', 'Jul 24', 'Elena Marchetti', 'Jul 24', 'Approved', 'green'],
    ['Earnest money receipt', 'Funds', 'Jul 29', 'Tolland Title', 'Jul 29', 'Approved', 'green'],
    ['Seller property disclosure', 'Disclosure', 'Jul 26', 'Listing agent', 'Jul 25', 'Approved', 'green'],
    ['Lead-based paint disclosure', 'Disclosure', 'Jul 26', 'Not required', 'Built 2004', 'Not applicable', 'gray'],
    ['Home inspection report', 'Due diligence', 'Aug 5', 'Elena Marchetti', 'Aug 3', 'Approved', 'green'],
    ['Repair addendum', 'Due diligence', 'Aug 7', 'Elena Marchetti', 'Aug 7', 'In review', 'amber'],
    ['Appraisal report', 'Lender', 'Aug 14', 'Lender', 'Waiting', 'Due today', 'red'],
    ['Loan commitment letter', 'Lender', 'Aug 20', 'Lender', 'Waiting', 'Open', 'gray'],
    ['Homeowner insurance binder', 'Closing', 'Aug 24', 'Buyer', 'Waiting', 'Open', 'gray'],
    ['Settlement statement', 'Closing', 'Aug 26', 'Tolland Title', 'Waiting', 'Open', 'gray'],
    ['Commission disbursement form', 'Closing', 'Aug 26', 'Coordinator', 'Draft', 'Draft', 'blue'],
  ];
  const grid = 'grid grid-cols-[22px_minmax(0,1fr)_104px_84px_140px_78px_120px]';
  return (
    <Shell app="Transactions" org="Harlan & Pryce Realty" crumb={['Transactions', 'Open files', 'TX-2418']} search="Search addresses, clients, agents" action="Upload document" alerts={8}
      nav={txNav('Open files')} side={txSide}>
      <Main title="1418 Wren Hollow Dr, Cary, NC" sub="TX-2418 · buyer side · $486,000 · agent Elena Marchetti"
        tools={<><Tag t="blue" dot>Appraisal ordered</Tag><Btn icon="mail">Email parties</Btn><Btn icon="file">File summary</Btn></>}>
        <Card title="Key dates" right={<span>Calculated from the effective date, Jul 24 · 14 days to closing</span>}>
          <div className="relative flex">
            <span className="absolute left-[8.33%] right-[8.33%] top-[10px] h-[2px] bg-white/10" />
            <span className="absolute left-[8.33%] top-[10px] h-[2px] bg-accent" style={{ width: '50%' }} />
            {steps.map(([n, d, note, st]) => (
              <span key={n} className="relative flex flex-1 flex-col items-center text-center">
                <span className={`grid h-[22px] w-[22px] place-items-center rounded-full border-2 ${st === 'done' ? 'border-accent bg-accent text-white' : st === 'now' ? 'border-accent bg-surface text-accent-soft' : 'border-white/20 bg-surface text-dim'}`}>
                  {st === 'done' ? <Ico n="check" s={12} /> : <span className={`h-1.5 w-1.5 rounded-full ${st === 'now' ? 'bg-accent' : 'bg-white/30'}`} />}
                </span>
                <span className={`mt-2 text-[12.5px] font-medium ${st === 'next' ? 'text-muted' : 'text-white'}`}>{n}</span>
                <span className={`text-[12px] tabular-nums ${st === 'now' ? 'text-accent-soft' : 'text-muted'}`}>{d}</span>
                <span className="mt-0.5 text-[10.5px] text-dim">{note}</span>
              </span>
            ))}
          </div>
        </Card>
        <Card className="flex-1" pad={false} title="Checklist: documents and tasks" right={<><span>6 of 12 complete</span><Btn icon="filter">Open items</Btn></>}>
          <div className={`${grid} ${head}`}><span /><span>Item</span><span>Group</span><span>Due</span><span>Responsible</span><span>Received</span><span>Broker review</span></div>
          {docs.map(([n, g, due, who, rec, s, t], i) => {
            const done = s === 'Approved' || s === 'Not applicable';
            return (
              <div key={n} className={`${grid} sc-pop items-center border-t border-line px-4 py-[8.5px] text-[12.5px] ${t === 'red' ? 'bg-accent/[0.07]' : ''}`} style={{ animationDelay: `${i * 35}ms` }}>
                <span className={`grid h-[15px] w-[15px] place-items-center rounded-[4px] border ${done ? 'border-transparent bg-accent text-white' : 'border-white/25'}`}>{done && <Ico n="check" s={10} />}</span>
                <span className={`truncate pr-3 ${done ? 'text-muted' : 'font-medium text-white'}`}>{n}</span>
                <span className="truncate text-muted">{g}</span>
                <span className={`whitespace-nowrap ${t === 'red' ? 'text-accent-soft' : 'text-muted'}`}>{due}</span>
                <span className="truncate pr-3 text-muted">{who}</span>
                <span className="truncate text-dim">{rec}</span>
                <span><Tag t={t} dot>{s}</Tag></span>
              </div>
            );
          })}
        </Card>
      </Main>
      <Rail>
        <RailTitle right="5 of 7">Parties</RailTitle>
        <div className="flex flex-col">
          {([['Buyers', 'Nathan and Corinne Albright', 'NA', 'blue'], ['Sellers', 'Douglas Erikson', 'DE', 'gray'], ['Listing agent', 'Renata Solis · Bayberry Homes', 'RS', 'violet'], ['Lender', 'Camille Jorgensen · Lakemont Home Loans', 'CJ', 'green'], ['Closing attorney', 'Tolland Title & Escrow', 'TT', 'amber']] as [string, string, string, Tone][]).map(([role, n, ini, t]) => (
            <div key={role} className="flex items-center gap-2.5 border-t border-line py-[6px] first:border-t-0">
              <Av i={ini} t={t} s={24} />
              <span className="min-w-0 flex-1"><span className="block truncate text-[12px] text-white">{n}</span><span className="block text-[10.5px] text-dim">{role}</span></span>
              <Ico n="mail" s={13} className="text-dim" />
            </div>
          ))}
        </div>
        <RailTitle right="Estimate">Commission</RailTitle>
        <div className="rounded-[12px] border border-line bg-raised p-3">
          <Pairs items={[['Sale price', '$486,000'], ['Buyer side, 2.5%', '$12,150', true], ['Agent split, 80%', '$9,720'], ['Brokerage, 20%', '$2,430'], ['Transaction fee', '-$395'], ['Agent net', '$9,325', true]]} />
          <div className="mt-3 border-t border-line pt-2.5 text-[11px] text-dim">Standard 80 / 20 plan · paid after broker approval.</div>
        </div>
        <RailTitle right="Today">Latest</RailTitle>
        <Feed items={[
          ['red', 'Deadline', '8:00 AM', 'Appraisal report is due today. Reminder sent to the lender and the agent.', 'Rule · due date reached'],
        ]} />
        <span className="mt-auto flex h-[36px] items-center justify-center gap-1.5 rounded-[10px] bg-accent text-[12.5px] font-medium text-white"><Ico n="shield" s={14} />Submit file for review</span>
      </Rail>
    </Shell>
  );
}

function TxCompliance() {
  const rows: [string, string, string, string, string, Tone, string, string, string, Tone][] = [
    ['TX-2409', 'Seller property disclosure', '9 Foxglove Terrace · closes Aug 19', 'Elena Marchetti', 'EM', 'violet', 'Aug 13', '1 day', 'Returned', 'red'],
    ['TX-2418', 'Repair addendum', '1418 Wren Hollow Dr · closes Aug 28', 'Elena Marchetti', 'EM', 'violet', 'Aug 13', '1 day', 'In review', 'amber'],
    ['TX-2421', 'Settlement statement', '77 Kestrel Ridge Ct · closes Aug 21', 'Jonah Whitaker', 'JW', 'green', 'Aug 14', 'Today', 'Submitted', 'blue'],
    ['TX-2412', 'Repair addendum', '5120 Quillfeather Ave · closes Aug 25', 'Sasha Okonkwo', 'SO', 'amber', 'Aug 14', 'Today', 'Submitted', 'blue'],
    ['TX-2427', 'Dual agency consent', '2650 Tanager Pointe Ln · closes Sep 26', 'Miles Castellan', 'MC', 'blue', 'Aug 14', 'Today', 'Submitted', 'blue'],
    ['TX-2430', 'Listing agreement', '18 Larkmoor Close · closes Oct 2', 'Jonah Whitaker', 'JW', 'green', 'Aug 13', '1 day', 'Submitted', 'blue'],
    ['TX-2416', 'Buyer agency agreement', '415 Sorrel Bend Way · closes Sep 4', 'Priscilla Vaughn', 'PV', 'red', 'Aug 12', '2 days', 'In review', 'amber'],
  ];
  const grid = 'grid grid-cols-[70px_minmax(0,1fr)_150px_78px_62px_106px] items-center';
  const cg = 'grid grid-cols-[70px_minmax(0,1fr)_112px_84px_60px_80px_84px_132px]';
  return (
    <Shell app="Transactions" org="Harlan & Pryce Realty" crumb={['Broker', 'Compliance review']} search="Search addresses, clients, agents" action="New transaction" alerts={8}
      nav={txNav('Compliance review')} side={txSide}>
      <Main title="Compliance review" sub="8 documents in the queue · 2 files on hold"
        tools={<><Seg items={['Queue', 'Returned', 'Approved']} /><Btn icon="users">Agent: All</Btn><Btn icon="cal">Closing soonest</Btn></>}>
        <div className="flex gap-3.5">
          <Kpi label="Waiting for review" value="8" delta="Oldest 2 d" t="amber" sub="Target: 1 business day" p={0.4} icon="shield" />
          <Kpi label="Files on hold" value="2" delta="1 closes Aug 19" t="red" sub="Commission held until cleared" p={0.12} icon="flag" />
          <Kpi label="Review time" value="0.7 days" delta="-0.2 d" sub="Median · 212 documents" p={0.35} icon="clock" />
          <Kpi label="Returned on first review" value="11%" delta="-3 pt" t="blue" sub="Mostly missing signatures" p={0.11} icon="swap" />
        </div>
        <Card className="flex-1" pad={false} title="Review queue" right={<span>1 to 7 of 8 · sorted by closing date</span>}>
          <div className={`${grid} px-4 py-2 text-[11px] uppercase tracking-[0.08em] text-dim`}><span>File</span><span>Document</span><span>Agent</span><span>Submitted</span><span>Age</span><span>Status</span></div>
          {rows.map(([id, doc, prop, agent, ini, at, sub, age, s, t], i) => (
            <div key={id + doc} className={`sc-pop ${grid} border-t border-line px-4 py-[5px] text-[12.5px] ${i === 0 ? 'bg-accent/[0.07]' : ''}`} style={{ animationDelay: `${i * 45}ms` }}>
              <span className="font-mono text-[11.5px] text-muted">{id}</span>
              <span className="min-w-0 pr-3"><span className="block truncate font-medium leading-tight text-white">{doc}</span><span className="block truncate text-[10.5px] leading-tight text-dim">{prop}</span></span>
              <span className="flex min-w-0 items-center gap-2 text-muted"><Av i={ini} t={at} s={20} /><span className="truncate">{agent}</span></span>
              <span className="whitespace-nowrap text-muted">{sub}</span>
              <span className="whitespace-nowrap text-dim">{age}</span>
              <span><Tag t={t} dot>{s}</Tag></span>
            </div>
          ))}
        </Card>
        <Card className="h-[208px] shrink-0" pad={false} title="Commission disbursements" right={<span>Released only when the file is approved</span>}>
          <div className={`${cg} ${head}`}><span>File</span><span>Property</span><span>Agent</span><span className="text-right">Gross</span><span className="text-right">Split</span><span className="text-right">Brokerage</span><span className="text-right">Agent net</span><span className="pl-3">Status</span></div>
          {([['TX-2421', '77 Kestrel Ridge Ct · $615,000', 'Jonah Whitaker', '$15,375.00', '90 / 10', '$1,537.50', '$13,442.50', 'Ready to approve', 'green'], ['TX-2409', '9 Foxglove Terrace · $352,000', 'Elena Marchetti', '$10,560.00', '70 / 30', '$3,168.00', '$6,997.00', 'On hold', 'red'], ['TX-2412', '5120 Quillfeather Ave · $318,000', 'Sasha Okonkwo', '$7,950.00', '70 / 30', '$2,385.00', '$5,170.00', 'File in review', 'amber'], ['TX-2418', '1418 Wren Hollow Dr · $486,000', 'Elena Marchetti', '$12,150.00', '80 / 20', '$2,430.00', '$9,325.00', 'Draft', 'gray']] as [string, string, string, string, string, string, string, string, Tone][]).map(([id, prop, agent, gross, split, brk, net, s, t]) => (
            <div key={id} className={`${cg} items-center border-t border-line px-4 py-[5.5px] text-[12.5px]`}>
              <span className="font-mono text-[11.5px] text-muted">{id}</span>
              <span className="truncate pr-3 text-white">{prop}</span>
              <span className="truncate text-muted">{agent}</span>
              <span className="text-right tabular-nums text-muted">{gross}</span>
              <span className="text-right tabular-nums text-dim">{split}</span>
              <span className="text-right tabular-nums text-muted">{brk}</span>
              <span className="text-right tabular-nums text-white">{net}</span>
              <span className="pl-3"><Tag t={t} dot>{s}</Tag></span>
            </div>
          ))}
        </Card>
      </Main>
      <Rail>
        <RailTitle right={<Tag t="red" dot>Returned</Tag>}>TX-2409</RailTitle>
        <div className="rounded-[12px] border border-line bg-raised p-3">
          <div className="text-[13px] font-medium text-white">Seller property disclosure</div>
          <div className="mt-0.5 text-[11px] text-dim">9 Foxglove Terrace · seller side · closes Aug 19</div>
          <div className="mt-3 flex h-[76px] items-center gap-3 rounded-[9px] border border-line bg-base/60 px-3">
            <span className="grid h-[56px] w-[44px] shrink-0 place-items-center rounded-[5px] border border-line bg-white/[0.05] text-dim"><Ico n="file" s={20} /></span>
            <span className="min-w-0 text-[11px] text-dim">
              <span className="block truncate text-[12px] text-white">disclosure-foxglove.pdf</span>
              <span className="block">4 pages · version 2</span>
              <span className="block">Uploaded Aug 13 by the agent</span>
            </span>
          </div>
        </div>
        <RailTitle right="4 of 5 pass">Review checks</RailTitle>
        <div className="flex flex-col">
          {([['Correct form and current version', true], ['Property address matches the file', true], ['All pages present and legible', true], ['Signed and dated by every seller', false], ['Acknowledged by the buyers', true]] as [string, boolean][]).map(([c, ok]) => (
            <div key={c} className="flex items-center gap-2.5 border-t border-line py-[7px] text-[12px] first:border-t-0">
              <span className={`grid h-[16px] w-[16px] shrink-0 place-items-center rounded-full ${ok ? 'bg-white/10 text-white' : 'bg-accent text-white'}`}>{ok ? <Ico n="check" s={10} /> : <span className="text-[10px] font-medium leading-none">!</span>}</span>
              <span className={`min-w-0 flex-1 truncate ${ok ? 'text-muted' : 'font-medium text-white'}`}>{c}</span>
            </div>
          ))}
        </div>
        <div className="rounded-[10px] border border-accent/30 bg-accent/10 p-3 text-[11.5px] leading-[1.45] text-muted">
          <span className="block text-[11px] font-medium text-accent-soft">Note to agent</span>
          The second seller has not signed page 4. Please send it for signature and upload the complete copy before closing.
        </div>
        <RailTitle right="Today">History</RailTitle>
        <Feed items={[
          ['red', 'Returned', 'Today, 9:30 AM', 'Returned with one failed check. File placed on hold.', 'Laura Bennett · broker'],
          ['amber', 'Requested', 'Today, 9:42 AM', 'Signature request sent to the second seller by e-signature.', 'Waiting for signature'],
        ]} />
        <div className="mt-auto flex gap-2">
          <span className="inline-flex h-[34px] flex-1 items-center justify-center rounded-[10px] bg-accent text-[12.5px] font-medium text-white">Approve</span>
          <Btn icon="swap">Return</Btn>
        </div>
      </Rail>
    </Shell>
  );
}

export const industryScreensA: Record<string, { Screen: ComponentType; caption: string }> = {
  'property-management-software': { Screen: PmPortfolio, caption: 'Portfolio overview with occupancy, rent billed and collected by property, delinquency, lease expirations and owner statements.' },
  'property-management-software-rent-roll': { Screen: PmRentRoll, caption: 'Rent roll for one property, unit by unit, with the ledger and collection steps of a late tenant.' },
  'property-management-software-maintenance': { Screen: PmMaintenance, caption: 'Maintenance requests on a board from new to completed, with the detail and history of one urgent request.' },
  'lease-management-software': { Screen: LeaseRegister, caption: 'Lease register with premises, landlord, monthly rent, expiration and the next critical date of each lease.' },
  'lease-management-software-lease': { Screen: LeaseRecord, caption: 'One lease record with its key terms, base rent schedule, clauses, payments, critical dates and documents.' },
  'lease-management-software-calendar': { Screen: LeaseCalendar, caption: 'Critical dates over the next twelve months, with notice deadlines, rent escalations and expirations by lease.' },
  'real-estate-transaction-management': { Screen: TxPipeline, caption: 'Open transactions with side, agent, price, closing date, checklist progress and stage, next to the deadlines of the week.' },
  'real-estate-transaction-management-file': { Screen: TxFile, caption: 'One transaction file with its key dates from contract to closing, the document checklist, the parties and the commission estimate.' },
  'real-estate-transaction-management-compliance': { Screen: TxCompliance, caption: 'Broker compliance review queue with the checks on one returned document and the commission disbursements waiting for approval.' },
};
