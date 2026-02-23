import { EMAIL_DATA, MONTHS_EMAIL } from "../../data/dashboardData";

const W = 560, H = 120, MAX = 6000;
const toX = i => 30 + (i / (MONTHS_EMAIL.length - 1)) * (W - 40);
const toY = v => H - (v / MAX) * H;
const line = arr => arr.map((v, i) => `${i === 0 ? "M" : "L"}${toX(i)},${toY(v)}`).join(" ");
const area = arr => `${line(arr)} L${toX(MONTHS_EMAIL.length-1)},${H} L${toX(0)},${H} Z`;

const SERIES = [
  { key: "sent",     label: "Sent",     color: "#3B82F6" },
  { key: "received", label: "Received", color: "#22C55E" },
  { key: "unsent",   label: "Unsent",   color: "#F59E0B" },
];

export default function EmailAreaChart() {
  return (
    <div style={{ overflowX: "auto" }}>
      <svg width="100%" viewBox={`0 0 ${W} ${H + 28}`} style={{ minWidth: 400, display: "block" }}>
        <defs>
          {SERIES.map(({ key, color }) => (
            <linearGradient key={key} id={`eg-${key}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity="0.25"/>
              <stop offset="100%" stopColor={color} stopOpacity="0.02"/>
            </linearGradient>
          ))}
        </defs>
        {/* Y grid */}
        {[0, 1000, 2000, 3000, 4000, 5000, 6000].map(v => (
          <line key={v} x1="30" y1={toY(v)} x2={W} y2={toY(v)} stroke="#F3F4F6" strokeWidth="1"/>
        ))}
        {/* Areas */}
        {SERIES.map(({ key, color }) => (
          <path key={`a-${key}`} d={area(EMAIL_DATA[key])} fill={`url(#eg-${key})`}/>
        ))}
        {/* Lines */}
        {SERIES.map(({ key, color }) => (
          <path key={`l-${key}`} d={line(EMAIL_DATA[key])} fill="none" stroke={color} strokeWidth="1.8"/>
        ))}
        {/* X labels */}
        {MONTHS_EMAIL.map((m, i) => (
          <text key={m} x={toX(i)} y={H + 16} textAnchor="middle" fontSize="8" fill="#9CA3AF">{m}</text>
        ))}
        {/* Y labels */}
        {[0, 1000, 2000, 3000, 4000, 5000, 6000].map(v => (
          <text key={`y-${v}`} x="26" y={toY(v) + 3} textAnchor="end" fontSize="7" fill="#D1D5DB">{v > 0 ? v/1000 + "k" : "0"}</text>
        ))}
      </svg>
    </div>
  );
}
