/**
 * Illustrative product screens drawn in SVG, used by the home showcase.
 * They show the kind of interface Kadmoon builds, with sample data only.
 * No client names and no real figures.
 */
import type { ReactNode } from 'react';

const C = {
  base: '#0A0E1D',
  surface: '#10152A',
  raised: '#161C36',
  line: 'rgba(255,255,255,0.10)',
  bar: 'rgba(255,255,255,0.16)',
  barSoft: 'rgba(255,255,255,0.08)',
  muted: '#A7AEC6',
  dim: '#7A829D',
  accent: '#E11D48',
  soft: '#FF5C7A',
  blue: '#6C7CFF',
  green: '#34D399',
  amber: '#FBBF24',
};

function T({
  x, y, children, size = 10, fill = C.muted, weight = 400, anchor,
}: {
  x: number; y: number; children: ReactNode; size?: number; fill?: string; weight?: number;
  anchor?: 'start' | 'middle' | 'end';
}) {
  return (
    <text x={x} y={y} fontSize={size} fill={fill} fontWeight={weight} textAnchor={anchor}>
      {children}
    </text>
  );
}

/** A placeholder text line. */
function Bar({ x, y, w, h = 6, fill = C.bar }: { x: number; y: number; w: number; h?: number; fill?: string }) {
  return <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={fill} />;
}

function Pill({ x, y, w, label, color }: { x: number; y: number; w: number; label: string; color: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={16} rx={8} fill={color} opacity={0.16} />
      <T x={x + w / 2} y={y + 11.5} size={8.5} fill={color} weight={500} anchor="middle">{label}</T>
    </g>
  );
}

function Frame({ title, section, active, children }: { title: string; section: string; active: number; children: ReactNode }) {
  return (
    <svg viewBox="0 0 640 400" className="block h-auto w-full" role="img" aria-label={`${title} screen, sample data`}>
      <rect width="640" height="400" rx="14" fill={C.surface} />
      <rect x="0.5" y="0.5" width="639" height="399" rx="13.5" fill="none" stroke={C.line} />
      {/* Sidebar */}
      <path d="M14 0H120V400H14A14 14 0 0 1 0 386V14A14 14 0 0 1 14 0Z" fill={C.base} />
      <line x1="120" y1="0" x2="120" y2="400" stroke={C.line} />
      <g transform="translate(18 20) scale(0.36)">
        <path d="M20.12 23 27.66 15.8 41.5 42H30.6Z" fill={C.accent} />
        <path d="M17 15.6 27.4 6h12.2L17 27.6Z" fill={C.soft} />
        <rect x="7.5" y="6" width="9.5" height="36" rx="2.2" fill="#fff" />
      </g>
      <T x={40} y={34} size={11} fill="#fff" weight={500}>{title}</T>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={i}>
          {i === active && <rect x={10} y={58 + i * 30} width={100} height={24} rx={7} fill={C.raised} />}
          <rect x={20} y={65 + i * 30} width={10} height={10} rx={3} fill={i === active ? C.soft : C.bar} />
          <Bar x={38} y={67 + i * 30} w={i === active ? 54 : 36 + ((i * 13) % 22)} fill={i === active ? '#fff' : C.bar} />
        </g>
      ))}
      <circle cx={28} cy={372} r={9} fill={C.raised} />
      <Bar x={44} y={369} w={52} />
      {/* Top bar */}
      <T x={140} y={34} size={15} fill="#fff" weight={500}>{section}</T>
      <rect x={430} y={20} width={130} height={22} rx={11} fill={C.base} stroke={C.line} />
      <circle cx={444} cy={31} r={4} fill="none" stroke={C.dim} strokeWidth={1.4} />
      <Bar x={456} y={28} w={56} fill={C.barSoft} />
      <rect x={570} y={20} width={50} height={22} rx={11} fill={C.accent} />
      <T x={595} y={34.5} size={9} fill="#fff" weight={500} anchor="middle">+ New</T>
      {children}
    </svg>
  );
}

function Crm() {
  const cols = [
    { name: 'Lead', n: 12, cards: [38, 30, 44], color: C.blue },
    { name: 'Qualified', n: 8, cards: [42, 34], color: C.amber },
    { name: 'Proposal', n: 5, cards: [36, 46, 30], color: C.soft },
    { name: 'Won', n: 3, cards: [40], color: C.green },
  ];
  return (
    <Frame title="CRM" section="Sales pipeline" active={1}>
      {cols.map((c, i) => {
        const x = 140 + i * 122;
        return (
          <g key={c.name}>
            <circle cx={x + 5} cy={70} r={3.5} fill={c.color} />
            <T x={x + 14} y={73.5} size={10} fill="#fff" weight={500}>{c.name}</T>
            <T x={x + 110} y={73.5} size={9} fill={C.dim} anchor="end">{c.n}</T>
            <rect x={x} y={84} width={114} height={296} rx={10} fill={C.base} opacity={0.55} />
            {c.cards.map((w, j) => (
              <g key={j} transform={`translate(${x + 7} ${92 + j * 78})`}>
                <rect width={100} height={70} rx={8} fill={C.raised} stroke={C.line} />
                <Bar x={10} y={12} w={w + 30} fill="rgba(255,255,255,0.55)" />
                <Bar x={10} y={25} w={w} fill={C.barSoft} />
                <T x={10} y={56} size={10} fill="#fff" weight={500}>${(18 + ((i * 7 + j * 11) % 40)).toFixed(0)}k</T>
                <circle cx={84} cy={52} r={7} fill={c.color} opacity={0.35} />
              </g>
            ))}
          </g>
        );
      })}
    </Frame>
  );
}

function Erp() {
  const kpis = [
    { l: 'Revenue', v: '$842k', d: '+12%', c: C.green },
    { l: 'Receivables', v: '$196k', d: '14 open', c: C.amber },
    { l: 'Payables', v: '$88k', d: '9 due', c: C.soft },
  ];
  const bars = [48, 62, 40, 74, 58, 86, 66, 92, 70, 104, 84, 112];
  return (
    <Frame title="ERP" section="Finance overview" active={0}>
      {kpis.map((k, i) => (
        <g key={k.l} transform={`translate(${140 + i * 162} 58)`}>
          <rect width={154} height={64} rx={10} fill={C.raised} stroke={C.line} />
          <T x={14} y={22} size={9.5}>{k.l}</T>
          <T x={14} y={48} size={20} fill="#fff" weight={300}>{k.v}</T>
          <T x={140} y={48} size={9} fill={k.c} weight={500} anchor="end">{k.d}</T>
        </g>
      ))}
      <rect x={140} y={134} width={300} height={246} rx={10} fill={C.raised} stroke={C.line} />
      <T x={154} y={156} size={10} fill="#fff" weight={500}>Revenue by month</T>
      {[0, 1, 2, 3].map((i) => (
        <line key={i} x1={154} x2={426} y1={190 + i * 44} y2={190 + i * 44} stroke={C.line} />
      ))}
      {bars.map((h, i) => (
        <rect key={i} x={158 + i * 22.5} y={362 - h * 1.5} width={13} height={h * 1.5} rx={3} fill={i === 11 ? C.accent : i > 7 ? C.soft : C.bar} />
      ))}
      <rect x={452} y={134} width={168} height={246} rx={10} fill={C.raised} stroke={C.line} />
      <T x={466} y={156} size={10} fill="#fff" weight={500}>Invoices</T>
      {['Paid', 'Open', 'Paid', 'Overdue', 'Open', 'Paid'].map((s, i) => (
        <g key={i} transform={`translate(466 ${172 + i * 33})`}>
          <Bar x={0} y={4} w={56 + ((i * 17) % 24)} fill="rgba(255,255,255,0.5)" />
          <Bar x={0} y={15} w={36} fill={C.barSoft} />
          <Pill x={96} y={2} w={44} label={s} color={s === 'Paid' ? C.green : s === 'Open' ? C.amber : C.soft} />
          <line x1={0} x2={140} y1={28} y2={28} stroke={C.line} />
        </g>
      ))}
    </Frame>
  );
}

function Management() {
  const line = 'M154 300 L190 282 L226 290 L262 258 L298 264 L334 232 L370 240 L406 204 L426 196';
  return (
    <Frame title="Management" section="Operations dashboard" active={0}>
      <rect x={140} y={58} width={300} height={196 + 68} rx={10} fill={C.raised} stroke={C.line} />
      <T x={154} y={80} size={10} fill="#fff" weight={500}>Requests handled per week</T>
      <T x={154} y={112} size={24} fill="#fff" weight={300}>1,284</T>
      <T x={232} y={112} size={9.5} fill={C.green} weight={500}>+8% vs last week</T>
      <defs>
        <linearGradient id="mg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={C.accent} stopOpacity="0.45" />
          <stop offset="1" stopColor={C.accent} stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0, 1, 2].map((i) => (
        <line key={i} x1={154} x2={426} y1={190 + i * 50} y2={190 + i * 50} stroke={C.line} />
      ))}
      <path d={`${line} L426 308 L154 308 Z`} fill="url(#mg)" />
      <path d={line} fill="none" stroke={C.soft} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={406} cy={204} r={4} fill="#fff" stroke={C.accent} strokeWidth={2} />
      <rect x={452} y={58} width={168} height={150} rx={10} fill={C.raised} stroke={C.line} />
      <T x={466} y={80} size={10} fill="#fff" weight={500}>By team</T>
      <circle cx={506} cy={140} r={32} fill="none" stroke={C.barSoft} strokeWidth={12} />
      <circle cx={506} cy={140} r={32} fill="none" stroke={C.accent} strokeWidth={12} strokeDasharray="92 201" transform="rotate(-90 506 140)" />
      <circle cx={506} cy={140} r={32} fill="none" stroke={C.blue} strokeWidth={12} strokeDasharray="56 201" strokeDashoffset={-92} transform="rotate(-90 506 140)" />
      {[C.accent, C.blue, C.bar].map((c, i) => (
        <g key={i}>
          <rect x={556} y={118 + i * 18} width={8} height={8} rx={2} fill={c} />
          <Bar x={570} y={119 + i * 18} w={36 - i * 6} />
        </g>
      ))}
      <rect x={452} y={220} width={168} height={160} rx={10} fill={C.raised} stroke={C.line} />
      <T x={466} y={242} size={10} fill="#fff" weight={500}>Approvals</T>
      {['Pending', 'Approved', 'Pending', 'Approved'].map((s, i) => (
        <g key={i} transform={`translate(466 ${256 + i * 30})`}>
          <circle cx={7} cy={9} r={7} fill={C.surface} />
          <Bar x={22} y={6} w={52 + ((i * 11) % 18)} fill="rgba(255,255,255,0.5)" />
          <Pill x={90} y={1} w={50} label={s} color={s === 'Approved' ? C.green : C.amber} />
        </g>
      ))}
      <rect x={140} y={334} width={300} height={46} rx={10} fill={C.raised} stroke={C.line} />
      {['Open', 'In review', 'Done'].map((l, i) => (
        <g key={l}>
          <T x={156 + i * 98} y={354} size={8.5} fill={C.dim}>{l}</T>
          <T x={156 + i * 98} y={370} size={12} fill="#fff" weight={500}>{[42, 17, 318][i]}</T>
        </g>
      ))}
    </Frame>
  );
}

function Logistics() {
  const stops = [
    [168, 300], [232, 232], [300, 262], [352, 176], [414, 148],
  ];
  const rows = [
    ['In transit', C.blue], ['Delivered', C.green], ['Delayed', C.soft], ['In transit', C.blue], ['Loading', C.amber], ['Delivered', C.green],
  ] as const;
  return (
    <Frame title="Logistics" section="Shipments" active={2}>
      <rect x={140} y={58} width={300} height={322} rx={10} fill={C.base} stroke={C.line} />
      <defs>
        <pattern id="lg" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0H0V24" fill="none" stroke="rgba(255,255,255,0.05)" />
        </pattern>
        <clipPath id="lc"><rect x={140} y={58} width={300} height={322} rx={10} /></clipPath>
      </defs>
      <g clipPath="url(#lc)">
        <rect x={140} y={58} width={300} height={322} fill="url(#lg)" />
        <path d="M140 250 C200 210 240 330 310 300 S400 220 440 260 V380 H140Z" fill="rgba(108,124,255,0.07)" />
        <path d="M140 120 C210 150 260 90 330 110 S410 80 440 100" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth={10} />
        <path d={`M${stops.map((s) => s.join(' ')).join(' L')}`} fill="none" stroke={C.soft} strokeWidth={2} strokeDasharray="5 5" />
        {stops.map(([x, y], i) => (
          <g key={i}>
            {i === 3 && <circle cx={x} cy={y} r={13} fill={C.accent} opacity={0.25} />}
            <circle cx={x} cy={y} r={i === 3 ? 6 : 4.5} fill={i < 3 ? C.soft : i === 3 ? C.accent : C.surface} stroke="#fff" strokeWidth={1.5} />
          </g>
        ))}
      </g>
      <g transform="translate(152 70)">
        <rect width={132} height={50} rx={8} fill={C.raised} stroke={C.line} />
        <T x={12} y={19} size={8.5} fill={C.dim}>On time this week</T>
        <T x={12} y={39} size={16} fill="#fff" weight={300}>96%</T>
        <T x={120} y={39} size={9} fill={C.green} weight={500} anchor="end">128 loads</T>
      </g>
      <rect x={452} y={58} width={168} height={322} rx={10} fill={C.raised} stroke={C.line} />
      <T x={466} y={80} size={10} fill="#fff" weight={500}>Active shipments</T>
      {rows.map(([s, c], i) => (
        <g key={i} transform={`translate(466 ${96 + i * 46})`}>
          <T x={0} y={10} size={9} fill="#fff" weight={500}>SH-{2041 + i * 3}</T>
          <Pill x={84} y={-1} w={56} label={s} color={c} />
          <rect x={0} y={22} width={140} height={4} rx={2} fill={C.barSoft} />
          <rect x={0} y={22} width={[92, 140, 60, 74, 18, 140][i]} height={4} rx={2} fill={c} />
          <line x1={0} x2={140} y1={36} y2={36} stroke={C.line} />
        </g>
      ))}
    </Frame>
  );
}

function Projects() {
  const rows = [
    { x: 0, w: 120, c: C.blue }, { x: 60, w: 150, c: C.soft }, { x: 150, w: 110, c: C.amber },
    { x: 30, w: 90, c: C.green }, { x: 190, w: 130, c: C.accent }, { x: 110, w: 170, c: C.blue }, { x: 240, w: 90, c: C.soft },
  ];
  return (
    <Frame title="Projects" section="Delivery timeline" active={3}>
      <rect x={140} y={58} width={480} height={322} rx={10} fill={C.raised} stroke={C.line} />
      {['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'].map((w, i) => (
        <g key={w}>
          <T x={278 + i * 56} y={80} size={8.5} fill={C.dim}>{w}</T>
          <line x1={270 + i * 56} x2={270 + i * 56} y1={90} y2={368} stroke={C.line} />
        </g>
      ))}
      <line x1={140} x2={620} y1={90} y2={90} stroke={C.line} />
      <line x1={438} x2={438} y1={90} y2={368} stroke={C.accent} strokeWidth={1.5} />
      <rect x={420} y={84} width={36} height={13} rx={6.5} fill={C.accent} />
      <T x={438} y={93.5} size={7.5} fill="#fff" weight={500} anchor="middle">Today</T>
      {rows.map((r, i) => (
        <g key={i} transform={`translate(0 ${106 + i * 38})`}>
          <circle cx={162} cy={12} r={7} fill={r.c} opacity={0.3} />
          <Bar x={176} y={5} w={58 + ((i * 19) % 26)} fill="rgba(255,255,255,0.5)" />
          <Bar x={176} y={16} w={40} fill={C.barSoft} />
          <rect x={272 + r.x} y={2} width={r.w} height={20} rx={6} fill={r.c} opacity={0.22} />
          <rect x={272 + r.x} y={2} width={r.w * [1, 0.8, 0.45, 1, 0.2, 0.6, 0.1][i]} height={20} rx={6} fill={r.c} opacity={0.85} />
          <line x1={152} x2={608} y1={31} y2={31} stroke={C.line} />
        </g>
      ))}
    </Frame>
  );
}

function Inventory() {
  const rows = [
    [0.82, 'In stock', C.green], [0.18, 'Low', C.amber], [0.64, 'In stock', C.green], [0.05, 'Reorder', C.soft],
    [0.47, 'In stock', C.green], [0.91, 'In stock', C.green], [0.22, 'Low', C.amber],
  ] as const;
  return (
    <Frame title="Inventory" section="Stock by warehouse" active={4}>
      {[['SKUs', '2,410'], ['Units on hand', '58,120'], ['Low stock', '37'], ['Inbound', '12 orders']].map(([l, v], i) => (
        <g key={l} transform={`translate(${140 + i * 122} 58)`}>
          <rect width={114} height={56} rx={10} fill={C.raised} stroke={C.line} />
          <T x={12} y={21} size={9}>{l}</T>
          <T x={12} y={43} size={16} fill="#fff" weight={300}>{v}</T>
        </g>
      ))}
      <rect x={140} y={126} width={480} height={254} rx={10} fill={C.raised} stroke={C.line} />
      {['Item', 'Warehouse', 'On hand', 'Status'].map((h, i) => (
        <T key={h} x={[156, 290, 392, 548][i]} y={147} size={8.5} fill={C.dim}>{h}</T>
      ))}
      <line x1={140} x2={620} y1={156} y2={156} stroke={C.line} />
      {rows.map(([p, s, c], i) => (
        <g key={i} transform={`translate(0 ${166 + i * 30})`}>
          <rect x={156} y={0} width={16} height={16} rx={4} fill={C.surface} />
          <Bar x={180} y={5} w={64 + ((i * 23) % 30)} fill="rgba(255,255,255,0.5)" />
          <Bar x={290} y={5} w={46 + ((i * 7) % 20)} fill={C.barSoft} />
          <rect x={392} y={5} width={130} height={6} rx={3} fill={C.barSoft} />
          <rect x={392} y={5} width={130 * p} height={6} rx={3} fill={c} />
          <Pill x={548} y={0} w={56} label={s} color={c} />
          <line x1={152} x2={608} y1={23} y2={23} stroke={C.line} />
        </g>
      ))}
    </Frame>
  );
}

export const screens = [
  { key: 'crm', label: 'CRM', href: '/services/crm', Screen: Crm },
  { key: 'erp', label: 'ERP', href: '/services/erp', Screen: Erp },
  { key: 'management', label: 'Management', href: '/services/internal-tools', Screen: Management },
  { key: 'logistics', label: 'Logistics', href: '/services/erp', Screen: Logistics },
  { key: 'projects', label: 'Projects', href: '/services/project-platforms', Screen: Projects },
  { key: 'inventory', label: 'Inventory', href: '/services/erp', Screen: Inventory },
];
