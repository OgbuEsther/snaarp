import { STORAGE_SEGMENTS } from "../../data/dashboardData";

const CX = 80, CY = 80, R = 60;

function buildPath(startAngle, pct, cx, cy, r) {
  const endAngle = startAngle + pct * 3.6;
  const toRad = (deg) => (deg * Math.PI) / 180;
  const x1 = cx + r * Math.cos(toRad(startAngle));
  const y1 = cy + r * Math.sin(toRad(startAngle));
  const x2 = cx + r * Math.cos(toRad(endAngle));
  const y2 = cy + r * Math.sin(toRad(endAngle));
  const large = pct > 50 ? 1 : 0;
  return { d: `M${cx},${cy} L${x1},${y1} A${r},${r} 0 ${large},1 ${x2},${y2} Z`, endAngle };
}

/**
 * DonutChart — pie/donut chart for storage usage breakdown.
 */
export default function DonutChart() {
  let angle = -90;
  const paths = STORAGE_SEGMENTS.map((seg) => {
    const { d, endAngle } = buildPath(angle, seg.pct, CX, CY, R);
    angle = endAngle;
    return { ...seg, d };
  });

  return (
    <div style={{ display:"flex", alignItems:"center", gap:20 }}>
      <svg width="160" height="160" viewBox="0 0 160 160" aria-label="Storage usage chart">
        {paths.map((p) => <path key={p.label} d={p.d} fill={p.color} />)}
        {/* Donut hole */}
        <circle cx={CX} cy={CY} r="40" fill="#fff" />
        <text x={CX} y={CY - 6} textAnchor="middle" fontSize="18" fontWeight="700" fill="#111827">80%</text>
        <text x={CX} y={CY + 10} textAnchor="middle" fontSize="9" fill="#6b7280">Used</text>
      </svg>

      {/* Legend */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"4px 16px", fontSize:11 }}>
        {STORAGE_SEGMENTS.map(({ label, color }) => (
          <div key={label} style={{ display:"flex", alignItems:"center", gap:5, color:"#4b5563" }}>
            <span style={{ width:10, height:10, borderRadius:2, background:color, flexShrink:0 }} />
            {label}
          </div>
        ))}
      </div>
    </div>
  );
}
