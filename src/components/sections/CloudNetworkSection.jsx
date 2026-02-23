import StatCard from "../ui/StatCard";
import BarChart  from "../charts/BarChart";
import DonutChart from "../charts/DonutChart";
import { CLOUD_STATS } from "../../data/dashboardData";

/**
 * CloudNetworkSection — top-level stats, file-sharing bar chart, and storage donut.
 */
export default function CloudNetworkSection() {
  return (
    <div>
      {/* Stat row */}
      <div style={{ display:"flex", gap:12, flexWrap:"wrap", marginBottom:16 }}>
        {CLOUD_STATS.map((s) => <StatCard key={s.label} {...s} />)}
      </div>

      {/* Charts row */}
      <div style={{ display:"flex", gap:16, flexWrap:"wrap" }}>
        {/* File Sharing */}
        <div style={{ flex:2, minWidth:300 }}>
          <div style={{ fontSize:13, fontWeight:600, color:"#111827", marginBottom:4 }}>📁 File Sharing</div>
          <div style={{ fontSize:12, color:"#6b7280", marginBottom:10 }}>Keep track of files and how they're shared</div>
          <BarChart />
        </div>

        {/* Storage */}
        <div style={{ flex:1, minWidth:260 }}>
          <div style={{ background:"#fffbeb", border:"1px solid #fde68a", borderRadius:10, padding:"10px 14px", marginBottom:12, fontSize:12 }}>
            <strong>📌 Note</strong>
            <p style={{ margin:"4px 0 6px", color:"#92400e" }}>
              You've almost reached your limit. You've used 80% of available storage.
            </p>
            <button style={{ background:"#3b82f6", color:"#fff", border:"none", borderRadius:6, padding:"4px 12px", fontSize:11, cursor:"pointer" }}>
              ✦ Upgrade Plan
            </button>
          </div>
          <DonutChart />
        </div>
      </div>
    </div>
  );
}
