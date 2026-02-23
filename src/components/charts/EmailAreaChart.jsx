import { MONTHS, EMAIL_CHART_DATA } from "../../data/dashboardData";

const W = 700, H = 140, MAX_V = 6000;
const toY = (v) => H - (v / MAX_V) * H;
const toX = (i) => (i / (MONTHS.length - 1)) * W;

const buildLinePath = (arr) =>
  arr.map((v, i) => `${i === 0 ? "M" : "L"}${toX(i)},${toY(v)}`).join(" ");

const buildAreaPath = (arr) =>
  `${buildLinePath(arr)} L${W},${H} L0,${H} Z`;

const SERIES = [
  { key: "sent",     color: "#3b82f6", label: "Sent" },
  { key: "received", color: "#22c55e", label: "Received" },
  { key: "unsent",   color: "#f59e0b", label: "Unsent" },
];

/**
 * EmailAreaChart — stacked area/line chart for email volume over time.
 */
export default function EmailAreaChart() {
  return (
    <div style={{ overflowX: "auto" }}>
      <svg width="100%" viewBox={`0 0 ${W} ${H + 20}`} style={{ minWidth: 400 }}>
        <defs>
          {SERIES.map(({ key, color }) => (
            <linearGradient key={key} id={`grad-${key}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%"   stopColor={color} stopOpacity="0.3" />
              <stop offset="100%" stopColor={color} stopOpacity="0"   />
            </linearGradient>
          ))}
        </defs>

        {/* Areas */}
        {SERIES.map(({ key, color }) => (
          <path key={`area-${key}`} d={buildAreaPath(EMAIL_CHART_DATA[key])} fill={`url(#grad-${key})`} />
        ))}

        {/* Lines */}
        {SERIES.map(({ key, color }) => (
          <path key={`line-${key}`} d={buildLinePath(EMAIL_CHART_DATA[key])} fill="none" stroke={color} strokeWidth="2" />
        ))}

        {/* Month labels */}
        {MONTHS.map((m, i) => (
          <text key={m} x={toX(i)} y={H + 16} textAnchor="middle" fontSize="8" fill="#9ca3af">{m}</text>
        ))}
      </svg>

      {/* Legend */}
      <div style={{ display:"flex", gap:16, fontSize:11, color:"#6b7280", marginTop:6 }}>
        {SERIES.map(({ color, label }) => (
          <span key={label} style={{ display:"flex", alignItems:"center", gap:4 }}>
            <span style={{ display:"inline-block", width:10, height:10, background:color, borderRadius:2 }} />
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}
