import StatCard      from "../ui/StatCard";
import EmailAreaChart from "../charts/EmailAreaChart";
import { PRODUCTIVITY_STATS } from "../../data/dashboardData";

/**
 * EmailDonut — small inline donut for the email chart panel.
 */
function EmailDonut() {
  return (
    <div style={{ textAlign:"center" }}>
      <svg width="160" height="160" viewBox="0 0 160 160" style={{ display:"block", margin:"0 auto" }}>
        <circle cx="80" cy="80" r="65" fill="none" stroke="#3b82f6" strokeWidth="20" strokeDasharray="200 207" />
        <circle cx="80" cy="80" r="65" fill="none" stroke="#f59e0b" strokeWidth="20" strokeDasharray="100 307" strokeDashoffset="-200" />
        <circle cx="80" cy="80" r="65" fill="none" stroke="#e5e7eb" strokeWidth="20" strokeDasharray="107 300" strokeDashoffset="-300" />
        <text x="80" y="76" textAnchor="middle" fontSize="10" fill="#6b7280">Emails</text>
        <text x="80" y="90" textAnchor="middle" fontSize="10" fill="#6b7280">Chart</text>
      </svg>
      <div style={{ display:"flex", justifyContent:"center", gap:12, fontSize:11, color:"#6b7280", marginTop:8 }}>
        <span>🟡 Sent</span><span>🔵 Received</span><span style={{ color:"#d1d5db" }}>⬜ Unsent</span>
      </div>
      <div style={{ fontWeight:700, fontSize:13, color:"#111827", marginTop:10 }}>
        TOTAL EMAILS SENT<br />
        <span style={{ fontSize:22 }}>5,421</span>
      </div>
    </div>
  );
}

/**
 * ProductivityReportSection — KPI cards + email donut + total email area chart.
 */
export default function ProductivityReportSection() {
  return (
    <div>
      {/* KPI row */}
      <div style={{ display:"flex", gap:12, flexWrap:"wrap", marginBottom:20 }}>
        {PRODUCTIVITY_STATS.map((s) => <StatCard key={s.label} {...s} />)}
      </div>

      {/* Email charts row */}
      <div style={{ display:"flex", gap:20, flexWrap:"wrap" }}>
        <div style={{ flex:1, minWidth:200 }}>
          <div style={{ fontWeight:600, color:"#111827", marginBottom:12, fontSize:14 }}>✉ Email Chart</div>
          <EmailDonut />
        </div>
        <div style={{ flex:2, minWidth:300 }}>
          <div style={{ fontWeight:600, color:"#111827", marginBottom:12, fontSize:14 }}>✉ Total Email</div>
          <EmailAreaChart />
        </div>
      </div>
    </div>
  );
}
