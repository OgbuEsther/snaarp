import StatCard from "../ui/StatCard";
import { DEVICE_STATS } from "../../data/dashboardData";

function MiniSparkRed() {
  return (
    <svg width="70" height="28" viewBox="0 0 70 28">
      <defs>
        <linearGradient id="red-g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#EF4444" stopOpacity="0.3"/>
          <stop offset="100%" stopColor="#EF4444" stopOpacity="0.02"/>
        </linearGradient>
      </defs>
      <polyline points="0,5 12,8 24,12 36,9 48,16 60,20 70,22" fill="none" stroke="#EF4444" strokeWidth="1.5"/>
      <polyline points="0,5 12,8 24,12 36,9 48,16 60,20 70,22 70,28 0,28" fill="url(#red-g)"/>
    </svg>
  );
}

function MiniSparkGreen() {
  return (
    <svg width="70" height="28" viewBox="0 0 70 28">
      <defs>
        <linearGradient id="green-g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#22C55E" stopOpacity="0.3"/>
          <stop offset="100%" stopColor="#22C55E" stopOpacity="0.02"/>
        </linearGradient>
      </defs>
      <polyline points="0,22 12,18 24,14 36,16 48,10 60,7 70,4" fill="none" stroke="#22C55E" strokeWidth="1.5"/>
      <polyline points="0,22 12,18 24,14 36,16 48,10 60,7 70,4 70,28 0,28" fill="url(#green-g)"/>
    </svg>
  );
}

export default function DeviceManagementSection() {
  return (
    <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #F1F3F5", overflow: "hidden" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 20px", borderBottom: "1px solid #F3F4F6" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="1.8"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
          <span style={{ fontSize: 13.5, fontWeight: 600, color: "#111827" }}>Device Management Dashboard</span>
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
        {/* Row 1: 4 main stat cards + downloads */}
        <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
          {DEVICE_STATS.map(s => <StatCard key={s.label} {...s} />)}
          {/* Number of Downloads */}
          <div style={{ background: "#fff", borderRadius: 10, padding: "14px 16px", flex: 1, minWidth: 130, border: "1px solid #F3F4F6" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="1.8"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              <span style={{ fontSize: 11.5, color: "#6B7280", fontWeight: 500 }}>Number of Downloads</span>
            </div>
            <div style={{ fontSize: 22, fontWeight: 700, color: "#111827", marginBottom: 2 }}>316</div>
            <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginTop: 4 }}>
              <div>
                <div style={{ fontSize: 11, color: "#22C55E", fontWeight: 600 }}>↑ 20%</div>
                <div style={{ fontSize: 10, color: "#9CA3AF", marginTop: 1 }}>Compared to last week</div>
              </div>
              <MiniSparkGreen />
            </div>
          </div>
        </div>

        {/* Row 2: Plugged/Unplugged | Active/Offline | Sent/Received */}
        <div style={{ display: "flex", gap: 0, borderTop: "1px solid #F3F4F6", paddingTop: 14 }}>
          {/* Plugged / Unplugged */}
          <div style={{ flex: 1, paddingRight: 16 }}>
            <div style={{ display: "flex", gap: 24 }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 5, color: "#6B7280", fontSize: 11, marginBottom: 3 }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><line x1="8" y1="6" x2="8" y2="2"/><line x1="16" y1="6" x2="16" y2="2"/><path d="M5 6h14v6a7 7 0 0 1-14 0V6z"/><line x1="12" y1="18" x2="12" y2="22"/></svg>
                  Plugged
                </div>
                <div style={{ fontSize: 20, fontWeight: 700, color: "#111827" }}>1,923</div>
              </div>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 5, color: "#6B7280", fontSize: 11, marginBottom: 3 }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><line x1="2" y1="2" x2="22" y2="22"/><path d="M16 6h-1V2"/><path d="M8 6H7V2"/><path d="M7 6v2a5 5 0 0 0 7.54 4.31"/><path d="M14.73 14.73A5 5 0 0 0 17 12V8"/><line x1="12" y1="18" x2="12" y2="22"/></svg>
                  Unplugged
                </div>
                <div style={{ fontSize: 20, fontWeight: 700, color: "#111827" }}>1,913</div>
              </div>
            </div>
            {/* Sub-labels */}
            <div style={{ display: "flex", gap: 12, marginTop: 8, fontSize: 10, color: "#9CA3AF" }}>
              <span>🟦 Windows <strong style={{ color: "#374151" }}>1,403 devices</strong></span>
              <span>🍎 Mac <strong style={{ color: "#374151" }}>632 devices</strong></span>
              <span>🐧 Linux <strong style={{ color: "#374151" }}>1,801 devices</strong></span>
            </div>
          </div>

          <div style={{ width: 1, background: "#F3F4F6", margin: "0 16px" }}/>

          {/* Active / Offline */}
          <div style={{ flex: 1, paddingRight: 16 }}>
            <div style={{ display: "flex", gap: 24 }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 5, color: "#6B7280", fontSize: 11, marginBottom: 3 }}>
                  <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#22C55E", display: "inline-block" }}/>
                  Active
                </div>
                <div style={{ fontSize: 20, fontWeight: 700, color: "#111827" }}>592</div>
              </div>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 5, color: "#6B7280", fontSize: 11, marginBottom: 3 }}>
                  <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#EF4444", display: "inline-block" }}/>
                  Offline
                </div>
                <div style={{ fontSize: 20, fontWeight: 700, color: "#111827" }}>3,836</div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 12, marginTop: 8, fontSize: 10, color: "#9CA3AF" }}>
              <span>🏢 Organisations <strong style={{ color: "#374151" }}>1,403 users</strong></span>
              <span>🏬 Departments <strong style={{ color: "#374151" }}>632 users</strong></span>
              <span>👥 Groups <strong style={{ color: "#374151" }}>1,801 users</strong></span>
            </div>
          </div>

          <div style={{ width: 1, background: "#F3F4F6", margin: "0 16px" }}/>

          {/* Sent / Received */}
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", gap: 24 }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 5, color: "#6B7280", fontSize: 11, marginBottom: 3 }}>
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
                  Sent
                </div>
                <div style={{ fontSize: 20, fontWeight: 700, color: "#111827" }}>592</div>
              </div>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 5, color: "#6B7280", fontSize: 11, marginBottom: 3 }}>
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="16 16 12 20 8 16"/><line x1="12" y1="4" x2="12" y2="20"/></svg>
                  Received
                </div>
                <div style={{ fontSize: 20, fontWeight: 700, color: "#111827" }}>3,836</div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 12, marginTop: 8, fontSize: 10, color: "#9CA3AF" }}>
              <span>📧 Read <strong style={{ color: "#374151" }}>1,403 emails</strong></span>
              <span>📩 Unread <strong style={{ color: "#374151" }}>632 emails</strong></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
