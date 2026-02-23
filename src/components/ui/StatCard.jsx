import { getIcon } from "../../icons/Icons";

// Tiny sparkline paths
function Sparkline({ up }) {
  const color = up ? "#22C55E" : "#EF4444";
  const pts = up
    ? "0,18 12,14 24,12 36,8 48,10 60,6 72,4 84,7 96,3 108,5 120,1"
    : "0,2 12,4 24,8 36,5 48,10 60,14 72,16 84,15 96,18 108,16 120,20";

  return (
    <div style={{ position: "relative", height: 36, width: 80, overflow: "hidden" }}>
      <svg width="120" height="36" viewBox="0 0 120 36" preserveAspectRatio="none" style={{ position: "absolute", bottom: 0, left: 0 }}>
        <defs>
          <linearGradient id={`sg-${up}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.3"/>
            <stop offset="100%" stopColor={color} stopOpacity="0.05"/>
          </linearGradient>
        </defs>
        <polyline points={pts} fill="none" stroke={color} strokeWidth="1.5"/>
        <polyline points={`${pts} 120,36 0,36`} fill={`url(#sg-${up})`} stroke="none"/>
      </svg>
    </div>
  );
}

export default function StatCard({ iconType, label, value, change, up }) {
  const arrowColor = up ? "#22C55E" : "#EF4444";
  const arrowChar  = up ? "↑" : "↓";

  return (
    <div style={{
      background: "#FFFFFF",
      borderRadius: 10,
      padding: "14px 16px",
      flex: 1,
      minWidth: 130,
      border: "1px solid #F3F4F6",
    }}>
      {/* Label row */}
      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
        <span style={{ color: "#9CA3AF" }}>{getIcon(iconType, 13, "#9CA3AF")}</span>
        <span style={{ fontSize: 11.5, color: "#6B7280", fontWeight: 500 }}>{label}</span>
      </div>

      {/* Value */}
      <div style={{ fontSize: 22, fontWeight: 700, color: "#111827", lineHeight: 1.2, marginBottom: 2 }}>
        {value}
      </div>

      {/* Change + sparkline */}
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginTop: 4 }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 3 }}>
            <span style={{ fontSize: 11, color: arrowColor, fontWeight: 600 }}>{arrowChar} {change}</span>
          </div>
          <div style={{ fontSize: 10, color: "#9CA3AF", marginTop: 1 }}>Compared to last week</div>
        </div>
        <Sparkline up={up} />
      </div>
    </div>
  );
}
