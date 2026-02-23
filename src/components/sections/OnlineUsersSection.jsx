import { ONLINE_USERS } from "../../data/dashboardData";

const COLUMNS = ["Name", "Location", "Organization", "Device", "Current Activity", "Time Usage"];

/**
 * OnlineUsersSection — sortable-header table of currently online users.
 */
export default function OnlineUsersSection() {
  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ width:"100%", borderCollapse:"collapse", fontSize:13 }}>
        <thead>
          <tr style={{ borderBottom:"1px solid #f3f4f6", color:"#6b7280", fontSize:11 }}>
            {COLUMNS.map((col) => (
              <th key={col} style={{ padding:"8px 12px", textAlign:"left", fontWeight:500, whiteSpace:"nowrap" }}>
                {col} ↕
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ONLINE_USERS.map((user) => (
            <tr key={user.name} style={{ borderBottom:"1px solid #f9fafb" }}>
              {/* Name + avatar */}
              <td style={{ padding:"10px 12px" }}>
                <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                  <span style={{ width:8, height:8, borderRadius:"50%", background: user.online ? "#22c55e" : "#d1d5db", flexShrink:0 }} />
                  <div style={{ width:28, height:28, borderRadius:"50%", background:"#e0e7ff", display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:600, color:"#4f46e5", flexShrink:0 }}>
                    {user.name[0]}
                  </div>
                  <span style={{ color:"#111827", fontWeight:500 }}>{user.name}</span>
                </div>
              </td>
              <td style={{ padding:"10px 12px", color:"#6b7280" }}>{user.loc}</td>
              <td style={{ padding:"10px 12px", color:"#6b7280" }}>{user.org}</td>
              <td style={{ padding:"10px 12px", color:"#374151" }}>{user.device}</td>
              <td style={{ padding:"10px 12px", color:"#374151" }}>{user.activity}</td>
              <td style={{ padding:"10px 12px", color:"#374151" }}>{user.time}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
