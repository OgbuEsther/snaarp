import { MONTHS, FILE_SHARING_DATA } from "../../data/dashboardData";

const LEGEND = [
  { label: "Public",            color: "#3b82f6" },
  { label: "Anyone with link",  color: "#93c5fd" },
  { label: "Within Organisation", color: "#bfdbfe" },
];

/**
 * BarChart — grouped bar chart showing monthly file-sharing breakdown.
 */
export default function BarChart() {
  const { public: pub, link, org } = FILE_SHARING_DATA;

  return (
    <div style={{ overflowX: "auto" }}>
      <svg width="100%" viewBox="0 0 780 170" style={{ minWidth: 560 }}>
        {/* Grid lines */}
        {[0, 20, 40, 60, 80, 100].map((v) => (
          <line key={v} x1="0" y1={150 - v * 1.4} x2="780" y2={150 - v * 1.4} stroke="#f3f4f6" strokeWidth="1" />
        ))}

        {/* Bars */}
        {MONTHS.map((month, i) => {
          const x = i * 64 + 10;
          return (
            <g key={month}>
              <rect x={x}    y={150 - pub[i]  * 1.4} width="18" height={pub[i]  * 1.4} fill="#3b82f6" rx="3" />
              <rect x={x+19} y={150 - link[i] * 1.4} width="18" height={link[i] * 1.4} fill="#93c5fd" rx="3" />
              <rect x={x+38} y={150 - org[i]  * 1.4} width="18" height={org[i]  * 1.4} fill="#bfdbfe" rx="3" />
              <text x={x+18} y="164" textAnchor="middle" fontSize="9" fill="#9ca3af">{month}</text>
            </g>
          );
        })}
      </svg>

      {/* Legend */}
      <div style={{ display:"flex", gap:16, marginTop:8, fontSize:11, color:"#6b7280" }}>
        {LEGEND.map(({ label, color }) => (
          <span key={label} style={{ display:"flex", alignItems:"center", gap:4 }}>
            <span style={{ display:"inline-block", width:10, height:10, background:color, borderRadius:2 }} />
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}
