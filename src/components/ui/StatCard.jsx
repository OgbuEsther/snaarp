import Sparkline from "./Sparkline";

/**
 * StatCard — displays a metric with label, value, trend % and a mini sparkline.
 */
export default function StatCard({ icon, label, value, change, up }) {
  const color = up ? "#22c55e" : "#ef4444";

  return (
    <div style={{
      background: "#fff", borderRadius: 12, padding: "16px 20px",
      flex: 1, minWidth: 140, boxShadow: "0 1px 4px rgba(0,0,0,0.07)",
    }}>
      <div style={{ display:"flex", alignItems:"center", gap:6, color:"#6b7280", fontSize:12, marginBottom:8 }}>
        <span>{icon}</span>
        <span>{label}</span>
      </div>

      <div style={{ fontSize:24, fontWeight:700, color:"#111827", fontFamily:"'DM Serif Display', Georgia, serif" }}>
        {value}
      </div>

      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end", marginTop:8 }}>
        <span style={{ fontSize:11, color }}>{up ? "▲" : "▼"} {change}%</span>
        <Sparkline color={color} up={up} />
      </div>

      <div style={{ fontSize:10, color:"#9ca3af", marginTop:4 }}>Compared to last week</div>
    </div>
  );
}
