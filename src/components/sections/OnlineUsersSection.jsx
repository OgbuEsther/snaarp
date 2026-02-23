import { ONLINE_USERS } from "../../data/dashboardData";

function DeviceBadge({ device }) {
  const configs = {
    Windows: { color: "#0078D4", bg: "#EFF6FF", label: "Windows", icon: "🪟" },
    Mac:     { color: "#555",    bg: "#F5F5F5", label: "Mac",     icon: "🍎" },
    Linux:   { color: "#F59E0B", bg: "#FFFBEB", label: "Linux",   icon: "🐧" },
  };
  const c = configs[device] || configs.Windows;
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, background: c.bg, color: c.color, fontSize: 10.5, borderRadius: 4, padding: "2px 7px", fontWeight: 500 }}>
      {c.icon} {c.label}
    </span>
  );
}

function ActivityBadge({ activity }) {
  const iconMap = {
    "Google Chrome":  "🌐",
    "Instagram":      "📷",
    "Microsoft Teams":"💼",
    "YouTube":        "▶",
    "Opera Mini":     "🔴",
    "WhatsApp":       "💬",
  };
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 11.5, color: "#374151" }}>
      <span>{iconMap[activity] || "🌐"}</span>
      {activity}
    </span>
  );
}

const COLS = ["Name", "Location", "Organization", "Device", "Current Activity", "Time Usage"];

export default function OnlineUsersSection() {
  return (
    <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #F1F3F5", overflow: "hidden" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 20px", borderBottom: "1px solid #F3F4F6" }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="1.8"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            <span style={{ fontSize: 13.5, fontWeight: 600, color: "#111827" }}>Online Users</span>
          </div>
          <div style={{ fontSize: 11, color: "#9CA3AF", marginTop: 2, marginLeft: 22 }}>View your comprehensive online users</div>
        </div>
        <button style={{ background: "none", border: "1px solid #E5E7EB", borderRadius: 6, color: "#6B7280", fontSize: 11.5, padding: "4px 10px", cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}>
          All Organization
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="6 9 12 15 18 9"/></svg>
        </button>
      </div>

      {/* Table */}
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid #F3F4F6" }}>
              {COLS.map(col => (
                <th key={col} style={{ padding: "10px 16px", textAlign: "left", fontSize: 11, fontWeight: 600, color: "#9CA3AF", whiteSpace: "nowrap" }}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 3 }}>
                    {col}
                    <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M7 15l5 5 5-5M7 9l5-5 5 5"/>
                    </svg>
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ONLINE_USERS.map((user, idx) => (
              <tr key={idx} style={{ borderBottom: "1px solid #F9FAFB" }}>
                {/* Name */}
                <td style={{ padding: "10px 16px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{
                      width: 7, height: 7, borderRadius: "50%", flexShrink: 0,
                      background: user.online ? "#22C55E" : "#D1D5DB",
                    }}/>
                    <div style={{
                      width: 26, height: 26, borderRadius: "50%", flexShrink: 0,
                      background: `hsl(${(user.name.charCodeAt(0) * 40) % 360}, 60%, 85%)`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 9.5, fontWeight: 700,
                      color: `hsl(${(user.name.charCodeAt(0) * 40) % 360}, 60%, 30%)`,
                    }}>
                      {user.name.split(" ").map(n => n[0]).join("")}
                    </div>
                    <span style={{ fontSize: 12, fontWeight: 500, color: "#111827", whiteSpace: "nowrap" }}>{user.name}</span>
                  </div>
                </td>
                <td style={{ padding: "10px 16px", fontSize: 11.5, color: "#6B7280", whiteSpace: "nowrap" }}>{user.loc}</td>
                <td style={{ padding: "10px 16px", fontSize: 11.5, color: "#6B7280", whiteSpace: "nowrap" }}>{user.org}</td>
                <td style={{ padding: "10px 16px" }}><DeviceBadge device={user.device} /></td>
                <td style={{ padding: "10px 16px" }}><ActivityBadge activity={user.activity} /></td>
                <td style={{ padding: "10px 16px", fontSize: 11.5, color: "#374151", whiteSpace: "nowrap" }}>{user.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
