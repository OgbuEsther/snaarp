import { MONTHS, FILE_SHARING } from "../../data/dashboardData";

export default function FileSharingChart() {
  const { public: pub, link, org } = FILE_SHARING;
  const maxVal = 100;
  const H = 120;
  const barW = 8;
  const gap = 2;
  const groupW = barW * 3 + gap * 2;
  const totalW = MONTHS.length * (groupW + 12);

  return (
    <div style={{ overflowX: "auto" }}>
      <svg width={totalW} height={H + 30} viewBox={`0 0 ${totalW} ${H + 30}`} style={{ display: "block", minWidth: "100%" }}>
        {/* Y axis grid lines */}
        {[0, 25, 50, 75, 100].map(v => {
          const y = H - (v / maxVal) * H;
          return (
            <g key={v}>
              <line x1="0" y1={y} x2={totalW} y2={y} stroke="#F3F4F6" strokeWidth="1"/>
              <text x="0" y={y - 2} fontSize="7" fill="#D1D5DB">{v}</text>
            </g>
          );
        })}

        {/* Bars */}
        {MONTHS.map((m, i) => {
          const x = i * (groupW + 12) + 12;
          const pH = (pub[i] / maxVal) * H;
          const lH = (link[i] / maxVal) * H;
          const oH = (org[i] / maxVal) * H;
          return (
            <g key={m}>
              {/* Public - dark blue */}
              <rect x={x} y={H - pH} width={barW} height={pH} fill="#1E40AF" rx="2"/>
              {/* Link - medium blue */}
              <rect x={x + barW + gap} y={H - lH} width={barW} height={lH} fill="#3B82F6" rx="2"/>
              {/* Org - light blue */}
              <rect x={x + (barW + gap) * 2} y={H - oH} width={barW} height={oH} fill="#93C5FD" rx="2"/>
              {/* Month label */}
              <text x={x + groupW / 2} y={H + 14} textAnchor="middle" fontSize="7.5" fill="#9CA3AF">{m}</text>
            </g>
          );
        })}
      </svg>

      {/* Legend */}
      <div style={{ display: "flex", gap: 16, marginTop: 8, fontSize: 11, color: "#6B7280", paddingLeft: 4 }}>
        {[
          { color: "#1E40AF", label: "Public" },
          { color: "#3B82F6", label: "Anyone with link" },
          { color: "#93C5FD", label: "Within Organisation" },
        ].map(({ color, label }) => (
          <span key={label} style={{ display: "flex", alignItems: "center", gap: 5 }}>
            <span style={{ display: "inline-block", width: 20, height: 8, background: color, borderRadius: 2 }}/>
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}
