import ProgressBar from "../ui/ProgressBar";
import { APP_ACTIVITY, WEB_ACTIVITY } from "../../data/dashboardData";

const TABLE_COLS = ["Application", "Total Users", "Total Hours", "Date"];

/**
 * AppActivitySection — app usage table (left) + web activity bars (right).
 */
export default function AppActivitySection() {
  return (
    <div style={{ display:"flex", gap:24, flexWrap:"wrap" }}>
      {/* App table */}
      <div style={{ flex:1, minWidth:300, overflowX:"auto" }}>
        <table style={{ width:"100%", borderCollapse:"collapse", fontSize:12 }}>
          <thead>
            <tr style={{ borderBottom:"1px solid #f3f4f6", color:"#6b7280", fontSize:11 }}>
              {TABLE_COLS.map((col) => (
                <th key={col} style={{ padding:"8px 12px", textAlign:"left", fontWeight:500 }}>{col} ↕</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {APP_ACTIVITY.map((app) => (
              <tr key={app.name} style={{ borderBottom:"1px solid #f9fafb" }}>
                <td style={{ padding:"8px 12px" }}><span style={{ marginRight:6 }}>{app.icon}</span>{app.name}</td>
                <td style={{ padding:"8px 12px", color:"#6b7280" }}>{app.users}</td>
                <td style={{ padding:"8px 12px", color:"#6b7280" }}>{app.hours}</td>
                <td style={{ padding:"8px 12px", color:"#6b7280", whiteSpace:"nowrap" }}>{app.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Web activity */}
      <div style={{ flex:1, minWidth:220 }}>
        <div style={{ fontWeight:600, color:"#111827", marginBottom:12, fontSize:14 }}>🌐 Web Activity</div>
        {WEB_ACTIVITY.map((site) => (
          <ProgressBar key={site.name} label={site.name} pct={site.pct} color={site.color} icon={site.icon} />
        ))}
      </div>
    </div>
  );
}
