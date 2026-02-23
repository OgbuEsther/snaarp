import StatCard from "../ui/StatCard";
import EmailAreaChart from "../charts/EmailAreaChart";
import { PRODUCTIVITY_STATS } from "../../data/dashboardData";

function EmailDonutChart() {
  // The email donut: sent=blue, received=yellow-orange, unsent=light gray
  const cx = 80, cy = 80, r = 65, inner = 42;
  // Approximate: sent~50%, received~35%, unsent~15%
  const slices = [
    { color: "#3B82F6", dash: 204, offset: 0,    label: "Sent" },
    { color: "#F59E0B", dash: 143, offset: -204,  label: "Received" },
    { color: "#E5E7EB", dash: 61,  offset: -347,  label: "Unsent" },
  ];
  const circ = 2 * Math.PI * r; // ~408

  return (
    <div>
      <svg width="160" height="160" viewBox="0 0 160 160" style={{ display: "block", margin: "0 auto" }}>
        {/* Dotted outer ring effect */}
        <circle cx={cx} cy={cy} r={r + 8} fill="none" stroke="#E5E7EB" strokeWidth="1" strokeDasharray="3 3"/>
        {slices.map(s => (
          <circle
            key={s.label}
            cx={cx} cy={cy} r={r}
            fill="none"
            stroke={s.color}
            strokeWidth="20"
            strokeDasharray={`${s.dash} ${circ - s.dash}`}
            strokeDashoffset={s.offset}
            transform={`rotate(-90 ${cx} ${cy})`}
          />
        ))}
        {/* Inner hole */}
        <circle cx={cx} cy={cy} r={inner} fill="#fff"/>
        <text x={cx} y={cy - 6} textAnchor="middle" fontSize="10" fill="#9CA3AF">Emails</text>
        <text x={cx} y={cy + 8} textAnchor="middle" fontSize="10" fill="#9CA3AF">Chart</text>
      </svg>
      {/* Legend */}
      <div style={{ display: "flex", justifyContent: "center", gap: 14, marginTop: 10, fontSize: 11, color: "#6B7280" }}>
        {[{ color: "#F59E0B", label: "Sent" }, { color: "#3B82F6", label: "Received" }, { color: "#E5E7EB", label: "Unsent" }].map(s => (
          <span key={s.label} style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: s.color, display: "inline-block" }}/>
            {s.label}
          </span>
        ))}
      </div>
      <div style={{ textAlign: "center", marginTop: 12 }}>
        <div style={{ fontSize: 11, color: "#9CA3AF", textTransform: "uppercase", letterSpacing: 0.5 }}>TOTAL EMAILS SENT</div>
        <div style={{ fontSize: 20, fontWeight: 700, color: "#111827" }}>5,421</div>
      </div>
    </div>
  );
}

export default function ProductivityReportSection() {
  return (
    <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #F1F3F5", overflow: "hidden" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 20px", borderBottom: "1px solid #F3F4F6" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="1.8"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
          <span style={{ fontSize: 13.5, fontWeight: 600, color: "#111827" }}>Productivity Report</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <button style={{ background: "linear-gradient(135deg,#6366F1,#8B5CF6)", color: "#fff", border: "none", borderRadius: 6, padding: "5px 12px", fontSize: 11.5, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 5 }}>
            <span>✦</span> Upgrade Plan
          </button>
          <button style={{ background: "none", border: "none", cursor: "pointer", color: "#9CA3AF" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="6 9 12 15 18 9"/></svg>
          </button>
        </div>
      </div>

      <div style={{ padding: "16px 20px" }}>
        {/* 4 KPI cards */}
        <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
          {PRODUCTIVITY_STATS.map(s => <StatCard key={s.label} {...s} />)}
        </div>

        {/* Email Chart + Total Email */}
        <div style={{ display: "flex", gap: 16 }}>
          {/* Email Donut */}
          <div style={{ width: 220, flexShrink: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 12 }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="1.8"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              <span style={{ fontSize: 13, fontWeight: 600, color: "#111827" }}>Email Chart</span>
            </div>
            <EmailDonutChart />
          </div>

          <div style={{ width: 1, background: "#F3F4F6" }}/>

          {/* Area chart */}
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="1.8"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                <span style={{ fontSize: 13, fontWeight: 600, color: "#111827" }}>Total Email</span>
              </div>
              <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                <button style={{ background: "none", border: "none", cursor: "pointer", color: "#9CA3AF" }}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
                </button>
                <button style={{ background: "none", border: "none", cursor: "pointer", color: "#9CA3AF" }}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
                </button>
                <button style={{ background: "none", border: "none", cursor: "pointer", color: "#6B7280", fontSize: 11.5, display: "flex", alignItems: "center", gap: 2 }}>
                  Month <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="6 9 12 15 18 9"/></svg>
                </button>
              </div>
            </div>
            {/* Tooltip preview like design */}
            <div style={{ position: "relative" }}>
              <div style={{ position: "absolute", top: 10, right: 160, background: "#fff", border: "1px solid #E5E7EB", borderRadius: 6, padding: "6px 10px", fontSize: 10, zIndex: 1, boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 4, marginBottom: 2 }}><span style={{ width: 6, height: 6, borderRadius: "50%", background: "#3B82F6", display: "inline-block" }}/> Sent <strong>502</strong></div>
                <div style={{ display: "flex", alignItems: "center", gap: 4, marginBottom: 2 }}><span style={{ width: 6, height: 6, borderRadius: "50%", background: "#22C55E", display: "inline-block" }}/> Received <strong>332</strong></div>
                <div style={{ display: "flex", alignItems: "center", gap: 4 }}><span style={{ width: 6, height: 6, borderRadius: "50%", background: "#F59E0B", display: "inline-block" }}/> Unsent <strong>10</strong></div>
              </div>
              <EmailAreaChart />
            </div>
            <div style={{ display: "flex", gap: 16, marginTop: 8, fontSize: 11, color: "#6B7280" }}>
              {[{ color: "#3B82F6", label: "Sent" }, { color: "#22C55E", label: "Received" }, { color: "#F59E0B", label: "Unsent" }].map(s => (
                <span key={s.label} style={{ display: "flex", alignItems: "center", gap: 5 }}>
                  <span style={{ display: "inline-block", width: 20, height: 8, background: s.color, borderRadius: 2, opacity: 0.7 }}/>{s.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
