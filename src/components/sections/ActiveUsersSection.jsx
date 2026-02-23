import ProgressBar from "../ui/ProgressBar";
import { ACTIVE_COUNTRIES } from "../../data/dashboardData";

/**
 * ActiveUsersSection — world map placeholder + per-country breakdown bars.
 */
export default function ActiveUsersSection() {
  return (
    <div style={{ display:"flex", gap:20, flexWrap:"wrap" }}>
      {/* Map placeholder */}
      <div style={{
        background:"#e8f4f8", borderRadius:12, flex:1, minHeight:160,
        display:"flex", alignItems:"center", justifyContent:"center",
        color:"#9ca3af", fontSize:13, minWidth:200,
      }}>
        🗺 Map View
      </div>

      {/* Country breakdown */}
      <div style={{ flex:1, minWidth:220 }}>
        {ACTIVE_COUNTRIES.map((c) => (
          <ProgressBar key={c.name} label={c.name} pct={c.pct} icon={c.flag} color="#3b82f6" />
        ))}
      </div>
    </div>
  );
}
