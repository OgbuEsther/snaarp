import { APP_ACTIVITY, WEB_ACTIVITY } from "../../data/dashboardData";

function AppIcon({ name, color }) {
  const initials = name.split(" ").map(w => w[0]).join("").slice(0, 2);
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", justifyContent: "center",
      width: 22, height: 22, borderRadius: 5, background: color,
      color: "#fff", fontSize: 9, fontWeight: 700, flexShrink: 0,
    }}>
      {initials}
    </span>
  );
}

export default function AppActivitySection() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
      {/* App Activity Report */}
      <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #F1F3F5", overflow: "hidden" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 20px", borderBottom: "1px solid #F3F4F6" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="1.8"><rect x="2" y="2" width="9" height="9" rx="1"/><rect x="13" y="2" width="9" height="9" rx="1"/><rect x="2" y="13" width="9" height="9" rx="1"/><rect x="13" y="13" width="9" height="9" rx="1"/></svg>
              <span style={{ fontSize: 13.5, fontWeight: 600, color: "#111827" }}>App Activity Report</span>
            </div>
            <div style={{ fontSize: 11, color: "#9CA3AF", marginTop: 2, marginLeft: 22 }}>View your comprehensive organizational app report</div>
          </div>
          <div style={{ display: "flex", gap: 6 }}>
            <button style={{ background: "none", border: "1px solid #E5E7EB", borderRadius: 6, color: "#6B7280", fontSize: 11.5, padding: "4px 8px", cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}>
              All Organization <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="6 9 12 15 18 9"/></svg>
            </button>
            <button style={{ background: "none", border: "1px solid #E5E7EB", borderRadius: 6, color: "#6B7280", fontSize: 11.5, padding: "4px 8px", cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}>
              Month <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="6 9 12 15 18 9"/></svg>
            </button>
          </div>
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid #F3F4F6" }}>
              {["Application", "Total Users", "Total Number of Hours", "Date"].map(col => (
                <th key={col} style={{ padding: "9px 16px", textAlign: "left", fontSize: 11, fontWeight: 600, color: "#9CA3AF", whiteSpace: "nowrap" }}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 3 }}>
                    {col}
                    <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M7 15l5 5 5-5M7 9l5-5 5 5"/></svg>
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {APP_ACTIVITY.map((app, i) => (
              <tr key={i} style={{ borderBottom: "1px solid #F9FAFB" }}>
                <td style={{ padding: "9px 16px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <AppIcon name={app.name} color={app.color} />
                    <span style={{ fontSize: 11.5, color: "#111827", fontWeight: 500 }}>{app.name}</span>
                  </div>
                </td>
                <td style={{ padding: "9px 16px", fontSize: 11.5, color: "#6B7280" }}>{app.users}</td>
                <td style={{ padding: "9px 16px", fontSize: 11.5, color: "#6B7280" }}>{app.hours}</td>
                <td style={{ padding: "9px 16px", fontSize: 11, color: "#9CA3AF", whiteSpace: "nowrap" }}>{app.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Web Activity */}
      <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #F1F3F5", overflow: "hidden" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 20px", borderBottom: "1px solid #F3F4F6" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="1.8"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
              <span style={{ fontSize: 13.5, fontWeight: 600, color: "#111827" }}>Web Activity</span>
            </div>
            <div style={{ fontSize: 11, color: "#9CA3AF", marginTop: 2, marginLeft: 22 }}>View your comprehensive organizational web report</div>
          </div>
          <button style={{ background: "none", border: "1px solid #E5E7EB", borderRadius: 6, color: "#6B7280", fontSize: 11.5, padding: "4px 8px", cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}>
            Month <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="6 9 12 15 18 9"/></svg>
          </button>
        </div>
        <div style={{ padding: "16px 20px" }}>
          {WEB_ACTIVITY.map((site, i) => {
            const icons = { Chrome: "🌐", Gmail: "📧", Firefox: "🦊", Instagram: "📷", "X.com": "✖", Facebook: "📘" };
            return (
              <div key={i} style={{ marginBottom: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 5 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 12, color: "#374151", fontWeight: 500 }}>
                    <span style={{ fontSize: 14 }}>{icons[site.name] || "🌐"}</span>
                    {site.name}
                  </div>
                  <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                    <span style={{ fontSize: 11, color: "#6B7280" }}>{site.pct}%</span>
                    <span style={{ fontSize: 11, color: "#9CA3AF" }}>{site.time}</span>
                  </div>
                </div>
                <div style={{ background: "#F3F4F6", borderRadius: 999, height: 6 }}>
                  <div style={{ background: site.color, borderRadius: 999, height: 6, width: `${site.pct}%`, transition: "width 0.4s" }}/>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
