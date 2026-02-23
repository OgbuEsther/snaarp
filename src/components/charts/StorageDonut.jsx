import { STORAGE_SEGMENTS } from "../../data/dashboardData";

function buildArc(cx, cy, r, startAngle, endAngle) {
  const toRad = deg => (deg * Math.PI) / 180;
  const x1 = cx + r * Math.cos(toRad(startAngle));
  const y1 = cy + r * Math.sin(toRad(startAngle));
  const x2 = cx + r * Math.cos(toRad(endAngle));
  const y2 = cy + r * Math.sin(toRad(endAngle));
  const large = endAngle - startAngle > 180 ? 1 : 0;
  return `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} Z`;
}

export default function StorageDonut() {
  const cx = 70, cy = 70, r = 58, innerR = 38;
  let angle = -90;

  const slices = STORAGE_SEGMENTS.map(seg => {
    const startAngle = angle;
    const sweep = (seg.pct / 100) * 360;
    angle += sweep;
    return { ...seg, path: buildArc(cx, cy, r, startAngle, angle - 0.5) };
  });

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
      {/* Donut */}
      <div style={{ flexShrink: 0 }}>
        <svg width="140" height="140" viewBox="0 0 140 140">
          {slices.map(s => <path key={s.label} d={s.path} fill={s.color}/>)}
          {/* Inner hole */}
          <circle cx={cx} cy={cy} r={innerR} fill="#fff"/>
          {/* Dotted border on hole */}
          <circle cx={cx} cy={cy} r={innerR} fill="none" stroke="#E5E7EB" strokeWidth="1" strokeDasharray="3 2"/>
          {/* Center text */}
          <text x={cx} y={cy - 6} textAnchor="middle" fontSize="17" fontWeight="700" fill="#111827">80%</text>
          <text x={cx} y={cy + 12} textAnchor="middle" fontSize="9" fill="#6B7280">Used</text>
        </svg>
      </div>

      {/* Legend - 2 columns */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4px 12px" }}>
        {STORAGE_SEGMENTS.map(({ label, color }) => (
          <div key={label} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 10.5, color: "#374151" }}>
            <span style={{ width: 9, height: 9, borderRadius: 2, background: color, flexShrink: 0 }}/>
            {label}
          </div>
        ))}
      </div>
    </div>
  );
}
