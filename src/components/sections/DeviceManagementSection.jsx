import StatCard from "../ui/StatCard";
import { DEVICE_STATS } from "../../data/dashboardData";

const DEVICE_PAIRS = [
  { pairs: [{ label:"🔌 Plugged", value:"1,923" }, { label:"🔋 Unplugged", value:"1,913" }] },
  { pairs: [{ label:"🟢 Active",  value:"592"   }, { label:"🔴 Offline",   value:"3,836" }] },
  { pairs: [{ label:"↗ Sent",    value:"592"   }, { label:"↙ Received",   value:"3,836" }] },
];

/**
 * DeviceManagementSection — device stats, plugged/active/sent counters.
 */
export default function DeviceManagementSection() {
  return (
    <div>
      {/* Top stat cards */}
      <div style={{ display:"flex", gap:12, flexWrap:"wrap", marginBottom:20 }}>
        {DEVICE_STATS.map((s) => <StatCard key={s.label} {...s} />)}
      </div>

      {/* Pair counters */}
      <div style={{ display:"flex", gap:32, flexWrap:"wrap" }}>
        {DEVICE_PAIRS.map(({ pairs }, idx) => (
          <div key={idx} style={{ display:"flex", gap:24 }}>
            {pairs.map(({ label, value }) => (
              <div key={label}>
                <div style={{ fontSize:11, color:"#6b7280", marginBottom:4 }}>{label}</div>
                <div style={{ fontSize:22, fontWeight:700, color:"#111827", fontFamily:"'DM Serif Display', Georgia, serif" }}>
                  {value}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
