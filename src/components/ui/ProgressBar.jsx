/**
 * ProgressBar — a labelled horizontal progress bar.
 */
export default function ProgressBar({ label, pct, color, icon, showPct = true }) {
  return (
    <div style={{ marginBottom: 10 }}>
      <div style={{ display:"flex", justifyContent:"space-between", fontSize:12, color:"#374151", marginBottom:3 }}>
        <span>{icon && <span style={{ marginRight:4 }}>{icon}</span>}{label}</span>
        {showPct && <span style={{ color:"#6b7280" }}>{pct}%</span>}
      </div>
      <div style={{ background:"#e5e7eb", borderRadius:999, height:6 }}>
        <div style={{ background: color || "#3b82f6", borderRadius:999, height:6, width:`${pct}%`, transition:"width 0.5s" }} />
      </div>
    </div>
  );
}
