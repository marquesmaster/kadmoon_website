/**
 * Product screens for the home showcase, drawn in SVG so they scale with the
 * frame. They show the kind of system Kadmoon builds. All names, companies
 * and figures in them are sample data, not clients or results.
 */
import type { ReactNode } from 'react';

const C = {
  base: '#0A0E1D',
  surface: '#10152A',
  raised: '#161C36',
  line: 'rgba(255,255,255,0.09)',
  soft2: 'rgba(255,255,255,0.05)',
  muted: '#A7AEC6',
  dim: '#7A829D',
  accent: '#E11D48',
  soft: '#FF5C7A',
  blue: '#6C7CFF',
  green: '#34D399',
  amber: '#FBBF24',
};

type TP = {
  x: number; y: number; children: ReactNode; s?: number; f?: string; w?: number; a?: 'start' | 'middle' | 'end';
};
function T({ x, y, children, s = 13, f = C.muted, w = 400, a }: TP) {
  return <text x={x} y={y} fontSize={s} fill={f} fontWeight={w} textAnchor={a}>{children}</text>;
}
const W = (p: TP) => <T f="#fff" {...p} />;

function Box({ x, y, w, h, fill = C.raised, r = 12 }: { x: number; y: number; w: number; h: number; fill?: string; r?: number }) {
  return <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} stroke={C.line} />;
}

function Pill({ x, y, label, color, w }: { x: number; y: number; label: string; color: string; w?: number }) {
  const width = w ?? label.length * 6.6 + 22;
  return (
    <g>
      <rect x={x} y={y} width={width} height={22} rx={11} fill={color} opacity={0.16} />
      <T x={x + width / 2} y={y + 15} s={11.5} f={color} w={500} a="middle">{label}</T>
    </g>
  );
}

function Avatar({ x, y, i, color = C.blue, r = 12 }: { x: number; y: number; i: string; color?: string; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={color} opacity={0.28} />
      <T x={x} y={y + r * 0.33} s={r * 0.82} f="#fff" w={500} a="middle">{i}</T>
    </g>
  );
}

function Frame({
  app, path, nav, active, title, sub, action, children,
}: {
  app: string; path: string; nav: string[]; active: number; title: string; sub: string; action: string; children: ReactNode;
}) {
  return (
    <svg viewBox="0 0 1120 700" className="block h-auto w-full" role="img" aria-label={`${app}: ${title}. Sample data.`}>
      <rect width="1120" height="700" rx="16" fill={C.surface} />
      {/* Window bar */}
      <path d="M16 0H1104A16 16 0 0 1 1120 16V40H0V16A16 16 0 0 1 16 0Z" fill="#070A16" />
      {['#FF5F57', '#FEBC2E', '#28C840'].map((c, i) => <circle key={c} cx={22 + i * 18} cy={20} r={5.5} fill={c} opacity={0.85} />)}
      <rect x={390} y={9} width={340} height={22} rx={11} fill={C.surface} />
      <T x={560} y={24.5} s={11.5} f={C.dim} a="middle">app.yourcompany.com/{path}</T>
      {/* Sidebar */}
      <path d="M0 40H200V700H16A16 16 0 0 1 0 684Z" fill={C.base} />
      <line x1={200} y1={40} x2={200} y2={700} stroke={C.line} />
      <g transform="translate(20 58) scale(0.56)">
        <path d="M20.12 23 27.66 15.8 41.5 42H30.6Z" fill={C.accent} />
        <path d="M17 15.6 27.4 6h12.2L17 27.6Z" fill={C.soft} />
        <rect x="7.5" y="6" width="9.5" height="36" rx="2.2" fill="#fff" />
      </g>
      <W x={54} y={77} s={16} w={500}>{app}</W>
      {nav.map((n, i) => (
        <g key={n}>
          {i === active && <rect x={12} y={104 + i * 38} width={176} height={32} rx={9} fill={C.raised} />}
          <rect x={24} y={114 + i * 38} width={12} height={12} rx={3.5} fill={i === active ? C.soft : 'rgba(255,255,255,0.16)'} />
          <T x={46} y={125 + i * 38} s={13.5} f={i === active ? '#fff' : C.muted} w={i === active ? 500 : 400}>{n}</T>
        </g>
      ))}
      <line x1={12} y1={642} x2={188} y2={642} stroke={C.line} />
      <Avatar x={32} y={670} i="LB" color={C.soft} r={13} />
      <W x={54} y={667} s={12.5} w={500}>Laura Bennett</W>
      <T x={54} y={682} s={11} f={C.dim}>Operations lead</T>
      {/* Header */}
      <W x={228} y={84} s={22} w={500}>{title}</W>
      <T x={228} y={105} s={12.5} f={C.dim}>{sub}</T>
      <rect x={760} y={66} width={200} height={34} rx={17} fill={C.base} stroke={C.line} />
      <circle cx={780} cy={83} r={5.5} fill="none" stroke={C.dim} strokeWidth={1.6} />
      <line x1={784} y1={87} x2={788} y2={91} stroke={C.dim} strokeWidth={1.6} strokeLinecap="round" />
      <T x={796} y={87.5} s={12.5} f={C.dim}>Search</T>
      <rect x={972} y={66} width={120} height={34} rx={17} fill={C.accent} />
      <W x={1032} y={87.5} s={12.5} w={500} a="middle">{action}</W>
      {children}
    </svg>
  );
}

function Crm() {
  const cols = [
    { name: 'New lead', total: '$126,000', color: C.blue, deals: [
      ['Brightline Dental', 'Annual service plan', '$38,000', 'MH', '2d'],
      ['Cedar Ridge Homes', 'HVAC units, 14 homes', '$52,000', 'PN', '4d'],
      ['Oakfield Foods', 'Cold room upgrade', '$36,000', 'DO', '6d'],
    ] },
    { name: 'Qualified', total: '$141,500', color: C.amber, deals: [
      ['Summit Roofing', 'Warehouse retrofit', '$45,500', 'MH', '1d'],
      ['Pinecrest Clinics', 'Service contract, 6 sites', '$96,000', 'EC', '3d'],
    ] },
    { name: 'Proposal sent', total: '$118,000', color: C.soft, deals: [
      ['Harper & Lane Legal', 'Office fit-out', '$41,000', 'PN', '5d'],
      ['Bluewater Marine', 'Dock ventilation', '$29,000', 'DO', '8d'],
      ['Northgate Freight', 'Depot maintenance', '$48,000', 'EC', '9d'],
    ] },
    { name: 'Won', total: '$74,000', color: C.green, deals: [
      ['Alder Street Bakery', 'Oven extraction', '$22,000', 'MH', 'Signed'],
      ['Ridgeview Fitness', 'Air handling, 2 gyms', '$52,000', 'PN', 'Signed'],
    ] },
  ];
  return (
    <Frame app="CRM" path="pipeline" nav={['Dashboard', 'Pipeline', 'Accounts', 'Contacts', 'Tasks', 'Reports']} active={1}
      title="Sales pipeline" sub="10 open deals · $459,500 in pipeline · Q3" action="+ New deal">
      {cols.map((c, i) => {
        const x = 228 + i * 218;
        return (
          <g key={c.name}>
            <rect x={x} y={128} width={210} height={548} rx={12} fill={C.base} opacity={0.6} />
            <circle cx={x + 18} cy={152} r={4.5} fill={c.color} />
            <W x={x + 30} y={156.5} s={13.5} w={500}>{c.name}</W>
            <T x={x + 196} y={156.5} s={12} f={C.dim} a="end">{c.total}</T>
            {c.deals.map(([co, deal, val, who, age], j) => (
              <g key={co} className="sc-pop" style={{ animationDelay: `${i * 70 + j * 90}ms` }}>
                <g transform={`translate(${x + 10} ${174 + j * 124})`}>
                  <rect width={190} height={114} rx={10} fill={C.raised} stroke={C.line} />
                  <W x={14} y={28} s={13.5} w={500}>{co}</W>
                  <T x={14} y={48} s={12}>{deal}</T>
                  <W x={14} y={92} s={16} w={500}>{val}</W>
                  <T x={132} y={92} s={11.5} f={age === 'Signed' ? C.green : C.dim} a="end">{age}</T>
                  <Avatar x={164} y={87} i={who} color={c.color} />
                </g>
              </g>
            ))}
          </g>
        );
      })}
    </Frame>
  );
}

function Erp() {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const bars = [48, 62, 40, 74, 58, 86, 66, 92, 70, 104, 84, 112];
  const inv = [
    ['INV-1048', 'Oakfield Foods', '$12,480.00', 'Paid', C.green],
    ['INV-1047', 'Summit Roofing', '$8,950.00', 'Open', C.amber],
    ['INV-1046', 'Bluewater Marine', '$21,300.00', 'Paid', C.green],
    ['INV-1045', 'Cedar Ridge Homes', '$4,120.00', 'Overdue', C.soft],
    ['INV-1044', 'Pinecrest Clinics', '$16,700.00', 'Open', C.amber],
    ['INV-1043', 'Northgate Freight', '$9,860.00', 'Paid', C.green],
  ];
  const kpis = [
    ['Revenue, year to date', '$842,300', '+12.4% vs last year', C.green],
    ['Receivables', '$196,120', '14 invoices open', C.amber],
    ['Payables', '$88,460', '9 bills due this week', C.soft],
    ['Cash on hand', '$312,900', 'Reconciled today', C.dim],
  ];
  return (
    <Frame app="ERP" path="finance" nav={['Overview', 'Invoices', 'Purchasing', 'Inventory', 'Orders', 'Reports']} active={0}
      title="Finance overview" sub="Fiscal year · all entities · updated 2 minutes ago" action="+ New invoice">
      {kpis.map(([l, v, d, c], i) => (
        <g key={l} transform={`translate(${228 + i * 218} 128)`}>
          <Box x={0} y={0} w={210} h={98} />
          <T x={16} y={28} s={12}>{l}</T>
          <W x={16} y={62} s={26} w={300}>{v}</W>
          <T x={16} y={83} s={11.5} f={c}>{d}</T>
        </g>
      ))}
      <Box x={228} y={238} w={430} h={438} />
      <W x={246} y={268} s={14} w={500}>Revenue by month</W>
      <T x={640} y={268} s={12} f={C.dim} a="end">USD, thousands</T>
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <line x1={282} x2={640} y1={300 + i * 80} y2={300 + i * 80} stroke={C.line} />
          <T x={272} y={304 + i * 80} s={10.5} f={C.dim} a="end">{120 - i * 30}</T>
        </g>
      ))}
      {bars.map((h, i) => (
        <g key={i}>
          <rect className="sc-grow" style={{ animationDelay: `${i * 45}ms` }} x={290 + i * 29.5} y={620 - h * 2.667} width={17} height={h * 2.667} rx={4}
            fill={i === 11 ? C.accent : i > 7 ? C.soft : 'rgba(255,255,255,0.18)'} />
          <T x={298.5 + i * 29.5} y={642} s={10.5} f={C.dim} a="middle">{months[i]}</T>
        </g>
      ))}
      <Box x={666} y={238} w={426} h={438} />
      <W x={684} y={268} s={14} w={500}>Recent invoices</W>
      <T x={1074} y={268} s={12} f={C.soft} a="end">View all</T>
      {['Invoice', 'Customer', 'Amount', 'Status'].map((h, i) => (
        <T key={h} x={[684, 768, 986, 1074][i]} y={302} s={11} f={C.dim} a={i > 1 ? 'end' : 'start'}>{h}</T>
      ))}
      {inv.map(([n, c, a, s, col], i) => (
        <g key={n} transform={`translate(0 ${316 + i * 58})`}>
          <line x1={684} x2={1074} y1={0} y2={0} stroke={C.line} />
          <W x={684} y={34} s={12.5} w={500}>{n}</W>
          <T x={768} y={34} s={12.5}>{c}</T>
          <W x={986} y={34} s={12.5} a="end">{a}</W>
          <Pill x={1074 - (s.length * 6.6 + 22)} y={19} label={s} color={col} />
        </g>
      ))}
    </Frame>
  );
}

function Management() {
  const line = 'M246 520 L304 492 L362 504 L420 452 L478 462 L536 408 L594 420 L652 364 L700 348';
  const approvals = [
    ['Purchase request', 'Facilities · $4,200', 'MH', 'Pending', C.amber],
    ['New hire: field technician', 'Service · starts Aug 12', 'PN', 'Approved', C.green],
    ['Vendor contract renewal', 'Procurement · 12 months', 'DO', 'Pending', C.amber],
    ['Travel request', 'Sales · Denver, 3 days', 'EC', 'Approved', C.green],
    ['Discount above 15%', 'Sales · Pinecrest Clinics', 'JW', 'Pending', C.amber],
  ];
  const teams = [['Service', 0.86, C.accent], ['Sales', 0.64, C.blue], ['Finance', 0.41, C.green], ['Warehouse', 0.72, C.amber]] as const;
  return (
    <Frame app="Operations" path="dashboard" nav={['Dashboard', 'Requests', 'Approvals', 'Teams', 'Documents', 'Settings']} active={0}
      title="Operations dashboard" sub="This week · all departments" action="+ New request">
      <Box x={228} y={128} w={496} h={420} />
      <T x={246} y={158} s={12}>Requests handled per week</T>
      <W x={246} y={198} s={34} w={300}>1,284</W>
      <T x={346} y={198} s={12.5} f={C.green} w={500}>+8% vs last week</T>
      <defs>
        <linearGradient id="sc-mg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={C.accent} stopOpacity="0.45" />
          <stop offset="1" stopColor={C.accent} stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0, 1, 2, 3].map((i) => <line key={i} x1={246} x2={706} y1={340 + i * 60} y2={340 + i * 60} stroke={C.line} />)}
      {['Wk 22', 'Wk 23', 'Wk 24', 'Wk 25', 'Wk 26', 'Wk 27', 'Wk 28', 'Wk 29'].map((w, i) => (
        <T key={w} x={246 + i * 58} y={538} s={10.5} f={C.dim} a="middle">{w}</T>
      ))}
      <path d={`${line} L700 520 L246 520 Z`} fill="url(#sc-mg)" className="sc-fade" />
      <path d={line} fill="none" stroke={C.soft} strokeWidth={2.5} strokeLinejoin="round" strokeLinecap="round" pathLength={1} className="sc-draw" />
      <circle cx={652} cy={364} r={5.5} fill="#fff" stroke={C.accent} strokeWidth={2.5} />
      <g transform="translate(596 312)">
        <rect width={112} height={34} rx={8} fill="#070A16" stroke={C.line} />
        <W x={56} y={22} s={12} w={500} a="middle">Wk 29 · 1,284</W>
      </g>
      {[['Open', '42'], ['In review', '17'], ['Done this week', '318'], ['Avg. time to close', '1.4 days']].map(([l, v], i) => (
        <g key={l} transform={`translate(${228 + i * 126} 560)`}>
          <Box x={0} y={0} w={118} h={116} />
          <T x={14} y={30} s={11.5}>{l}</T>
          <W x={14} y={76} s={24} w={300}>{v}</W>
        </g>
      ))}
      <Box x={736} y={128} w={356} h={330} />
      <W x={754} y={158} s={14} w={500}>Approvals</W>
      <T x={1074} y={158} s={12} f={C.dim} a="end">3 waiting on you</T>
      {approvals.map(([t, d, who, s, c], i) => (
        <g key={t} transform={`translate(0 ${176 + i * 55})`}>
          <line x1={754} x2={1074} y1={0} y2={0} stroke={C.line} />
          <Avatar x={768} y={28} i={who} color={c} r={13} />
          <W x={790} y={24} s={12.5} w={500}>{t}</W>
          <T x={790} y={41} s={11.5} f={C.dim}>{d}</T>
          <Pill x={1074 - (s.length * 6.6 + 22)} y={17} label={s} color={c} />
        </g>
      ))}
      <Box x={736} y={470} w={356} h={206} />
      <W x={754} y={500} s={14} w={500}>Workload by team</W>
      {teams.map(([n, p, c], i) => (
        <g key={n} transform={`translate(754 ${522 + i * 37})`}>
          <T x={0} y={14} s={12.5}>{n}</T>
          <rect x={90} y={6} width={190} height={8} rx={4} fill={C.soft2} />
          <rect className="sc-growx" style={{ animationDelay: `${i * 80}ms` }} x={90} y={6} width={190 * p} height={8} rx={4} fill={c} />
          <W x={320} y={14} s={12} a="end">{Math.round(p * 100)}%</W>
        </g>
      ))}
    </Frame>
  );
}

function Logistics() {
  const stops: [number, number, string][] = [
    [282, 560, 'Houston'], [396, 452, 'Austin'], [500, 500, 'Dallas'], [588, 348, 'Oklahoma City'], [668, 250, 'Kansas City'],
  ];
  const rows = [
    ['SH-2041', 'Houston → Kansas City', 'ETA today, 4:20 PM', 'In transit', C.blue, 0.66],
    ['SH-2044', 'Dallas → Memphis', 'Delivered 9:12 AM', 'Delivered', C.green, 1],
    ['SH-2047', 'Austin → Denver', 'ETA tomorrow, +3 h', 'Delayed', C.soft, 0.43],
    ['SH-2050', 'Houston → Atlanta', 'ETA Thu, 11:00 AM', 'In transit', C.blue, 0.52],
    ['SH-2053', 'San Antonio → Phoenix', 'Dock 4 · loading', 'Loading', C.amber, 0.12],
    ['SH-2056', 'Dallas → St. Louis', 'Delivered yesterday', 'Delivered', C.green, 1],
  ] as const;
  const d = `M${stops.map(([x, y]) => `${x} ${y}`).join(' L')}`;
  return (
    <Frame app="Logistics" path="shipments" nav={['Overview', 'Orders', 'Shipments', 'Fleet', 'Drivers', 'Billing']} active={2}
      title="Shipments" sub="24 active · 6 arriving today · 1 delayed" action="+ New shipment">
      <rect x={228} y={128} width={496} height={548} rx={12} fill={C.base} stroke={C.line} />
      <defs>
        <pattern id="sc-lg" width="36" height="36" patternUnits="userSpaceOnUse">
          <path d="M36 0H0V36" fill="none" stroke="rgba(255,255,255,0.05)" />
        </pattern>
        <clipPath id="sc-lc"><rect x={228} y={128} width={496} height={548} rx={12} /></clipPath>
      </defs>
      <g clipPath="url(#sc-lc)">
        <rect x={228} y={128} width={496} height={548} fill="url(#sc-lg)" />
        <path d="M228 470 C330 400 390 610 510 560 S660 420 724 500 V676 H228Z" fill="rgba(108,124,255,0.07)" />
        <path d="M228 250 C340 300 420 190 540 226 S680 170 724 200" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={16} />
        <path d="M430 128 C410 260 470 380 440 676" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth={12} />
        <path d={d} fill="none" stroke="rgba(255,92,122,0.25)" strokeWidth={3} />
        <path d={d} fill="none" stroke={C.soft} strokeWidth={3} strokeLinecap="round" pathLength={1} className="sc-draw" />
        {stops.map(([x, y, n], i) => (
          <g key={n}>
            {i === 3 && <circle cx={x} cy={y} r={20} fill={C.accent} opacity={0.25} className="sc-ping" />}
            <circle cx={x} cy={y} r={i === 3 ? 9 : 6.5} fill={i < 3 ? C.soft : i === 3 ? C.accent : C.surface} stroke="#fff" strokeWidth={2} />
            <T x={i === 4 ? x - 16 : x + 16} y={y + 5} s={12} f={i === 3 ? '#fff' : C.muted} w={i === 3 ? 500 : 400} a={i === 4 ? 'end' : 'start'}>{n}</T>
          </g>
        ))}
      </g>
      <g transform="translate(246 146)">
        <rect width={206} height={84} rx={10} fill={C.raised} stroke={C.line} />
        <T x={16} y={28} s={12}>On time this week</T>
        <W x={16} y={64} s={28} w={300}>96%</W>
        <T x={190} y={64} s={12} f={C.green} w={500} a="end">128 loads</T>
      </g>
      <g transform="translate(486 586)">
        <rect width={220} height={72} rx={10} fill={C.raised} stroke={C.line} />
        <Avatar x={30} y={36} i="JW" color={C.blue} r={15} />
        <W x={56} y={31} s={12.5} w={500}>SH-2041 · James W.</W>
        <T x={56} y={49} s={11.5} f={C.dim}>62 mph · 184 mi to go</T>
      </g>
      <Box x={736} y={128} w={356} h={548} />
      <W x={754} y={158} s={14} w={500}>Active shipments</W>
      <T x={1074} y={158} s={12} f={C.soft} a="end">Filter</T>
      {rows.map(([id, route, eta, s, c, p], i) => (
        <g key={id} transform={`translate(754 ${178 + i * 82})`}>
          <line x1={0} x2={320} y1={0} y2={0} stroke={C.line} />
          <W x={0} y={28} s={13} w={500}>{id}</W>
          <T x={66} y={28} s={12.5}>{route}</T>
          <T x={0} y={48} s={11.5} f={C.dim}>{eta}</T>
          <Pill x={320 - (s.length * 6.6 + 22)} y={34} label={s} color={c} />
          <rect x={0} y={62} width={320} height={5} rx={2.5} fill={C.soft2} />
          <rect className="sc-growx" style={{ animationDelay: `${i * 70}ms` }} x={0} y={62} width={320 * p} height={5} rx={2.5} fill={c} />
        </g>
      ))}
    </Frame>
  );
}

function Projects() {
  const rows = [
    ['Discovery and scope', 'Laura B.', 'LB', 0, 150, 1, C.blue],
    ['Interface design', 'Priya N.', 'PN', 90, 190, 0.85, C.soft],
    ['Data migration', 'Daniel O.', 'DO', 230, 170, 0.45, C.amber],
    ['Core modules', 'Marcus H.', 'MH', 150, 330, 0.5, C.green],
    ['Integrations', 'Emily C.', 'EC', 330, 210, 0.2, C.accent],
    ['User testing', 'Priya N.', 'PN', 470, 150, 0, C.blue],
    ['Training and go-live', 'Laura B.', 'LB', 560, 110, 0, C.soft],
  ] as const;
  return (
    <Frame app="Projects" path="timeline" nav={['Portfolio', 'Timeline', 'Tasks', 'Team', 'Budget', 'Client portal']} active={1}
      title="Delivery timeline" sub="Pinecrest Clinics · Scheduling system · 62% complete" action="+ New task">
      <Box x={228} y={128} w={864} h={548} />
      {['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6', 'Week 7', 'Week 8'].map((w, i) => (
        <g key={w}>
          <T x={470 + i * 78} y={160} s={11.5} f={C.dim} a="middle">{w}</T>
          <line x1={431 + i * 78} x2={431 + i * 78} y1={176} y2={660} stroke={C.line} />
        </g>
      ))}
      <T x={246} y={160} s={11.5} f={C.dim}>Task</T>
      <line x1={228} x2={1092} y1={176} y2={176} stroke={C.line} />
      {rows.map(([n, who, ini, x, w, p, c], i) => (
        <g key={n} transform={`translate(0 ${192 + i * 66})`}>
          <Avatar x={260} y={24} i={ini} color={c} r={13} />
          <W x={282} y={21} s={13} w={500}>{n}</W>
          <T x={282} y={38} s={11.5} f={C.dim}>{who}</T>
          <rect x={436 + x} y={8} width={w} height={32} rx={9} fill={c} opacity={0.2} />
          {p > 0 && <rect className="sc-growx" style={{ animationDelay: `${i * 70}ms` }} x={436 + x} y={8} width={w * p} height={32} rx={9} fill={c} opacity={0.9} />}
          <W x={446 + x} y={29} s={11.5} w={500}>{p === 1 ? 'Done' : p === 0 ? 'Planned' : `${Math.round(p * 100)}%`}</W>
          <line x1={246} x2={1074} y1={56} y2={56} stroke={C.line} />
        </g>
      ))}
      <line x1={802} x2={802} y1={176} y2={660} stroke={C.accent} strokeWidth={2} />
      <rect x={774} y={166} width={56} height={20} rx={10} fill={C.accent} />
      <W x={802} y={180} s={11} w={500} a="middle">Today</W>
    </Frame>
  );
}

function Inventory() {
  const rows = [
    ['BRK-4010', 'Steel bracket 40 mm', 'Austin, TX', '4,820', 0.82, 'In stock', C.green],
    ['HNG-2204', 'Door hinge, brushed', 'Austin, TX', '310', 0.18, 'Low', C.amber],
    ['SCR-0832', 'Wood screw 8 x 32', 'Reno, NV', '12,400', 0.64, 'In stock', C.green],
    ['SLD-1150', 'Drawer slide 500 mm', 'Reno, NV', '42', 0.05, 'Reorder', C.soft],
    ['PNL-7781', 'MDF panel 18 mm', 'Columbus, OH', '1,960', 0.47, 'In stock', C.green],
    ['HDL-3306', 'Cabinet handle, matte', 'Columbus, OH', '6,150', 0.91, 'In stock', C.green],
    ['GLU-0045', 'Wood glue 1 gal', 'Austin, TX', '128', 0.22, 'Low', C.amber],
  ] as const;
  return (
    <Frame app="Inventory" path="stock" nav={['Overview', 'Receiving', 'Transfers', 'Stock', 'Suppliers', 'Reports']} active={3}
      title="Stock by warehouse" sub="3 warehouses · last count synced 5 minutes ago" action="+ Receive stock">
      {[['SKUs', '2,410', 'Across 3 warehouses'], ['Units on hand', '58,120', '+1,240 received today'], ['Low stock', '37', '5 need a reorder now'], ['Inbound', '12 orders', 'Next arrival Tue']].map(([l, v, d], i) => (
        <g key={l} transform={`translate(${228 + i * 218} 128)`}>
          <Box x={0} y={0} w={210} h={98} />
          <T x={16} y={28} s={12}>{l}</T>
          <W x={16} y={62} s={26} w={300}>{v}</W>
          <T x={16} y={83} s={11.5} f={C.dim}>{d}</T>
        </g>
      ))}
      <Box x={228} y={238} w={864} h={438} />
      {['SKU', 'Item', 'Warehouse', 'On hand', 'Level', 'Status'].map((h, i) => (
        <T key={h} x={[246, 340, 560, 760, 790, 1074][i]} y={268} s={11} f={C.dim} a={i === 3 || i === 5 ? 'end' : 'start'}>{h}</T>
      ))}
      {rows.map(([sku, item, wh, qty, p, s, c], i) => (
        <g key={sku} transform={`translate(0 ${282 + i * 55})`}>
          <line x1={246} x2={1074} y1={0} y2={0} stroke={C.line} />
          <T x={246} y={33} s={12.5}>{sku}</T>
          <W x={340} y={33} s={13} w={500}>{item}</W>
          <T x={560} y={33} s={12.5}>{wh}</T>
          <W x={760} y={33} s={13} a="end">{qty}</W>
          <rect x={790} y={25} width={170} height={8} rx={4} fill={C.soft2} />
          <rect className="sc-growx" style={{ animationDelay: `${i * 60}ms` }} x={790} y={25} width={170 * p} height={8} rx={4} fill={c} />
          <Pill x={1074 - (s.length * 6.6 + 22)} y={18} label={s} color={c} />
        </g>
      ))}
    </Frame>
  );
}

export const screens = [
  { key: 'crm', label: 'CRM', line: 'Pipeline, accounts and follow-ups in one screen.', href: '/services/crm', Screen: Crm },
  { key: 'erp', label: 'ERP', line: 'Revenue, receivables, payables and invoices in one system.', href: '/services/erp', Screen: Erp },
  { key: 'management', label: 'Management', line: 'Requests, approvals and team workload in one dashboard.', href: '/services/internal-tools', Screen: Management },
  { key: 'logistics', label: 'Logistics', line: 'Every shipment on the map, with status and arrival time.', href: '/services/erp', Screen: Logistics },
  { key: 'projects', label: 'Projects', line: 'Tasks, owners and progress on one delivery timeline.', href: '/services/project-platforms', Screen: Projects },
  { key: 'inventory', label: 'Inventory', line: 'Stock by warehouse, with levels and reorder status.', href: '/services/erp', Screen: Inventory },
];
