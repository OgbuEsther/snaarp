import StatCard from "../ui/StatCard";
import SectionHeader from "../ui/SectionHeader";
import FileSharingChart from "../charts/FileSharingChart";
import StorageDonut from "../charts/StorageDonut";
import { CLOUD_STATS, ACTIVE_COUNTRIES } from "../../data/dashboardData";
import { IconCloud, IconChevronDown } from "../../icons/Icons";

function MapPlaceholder() {
  // Mimics the map section from the design
  return (
    <div style={{ position: "relative", background: "#EDF2F7", borderRadius: 8, height: 160, overflow: "hidden", marginBottom: 16 }}>
      {/* Fake map grid lines */}
      {[...Array(6)].map((_, i) => (
        <div key={`h-${i}`} style={{ position: "absolute", top: i * 28, left: 0, right: 0, height: 1, background: "#D1D5DB", opacity: 0.4 }}/>
      ))}
      {[...Array(8)].map((_, i) => (
        <div key={`v-${i}`} style={{ position: "absolute", left: i * 40, top: 0, bottom: 0, width: 1, background: "#D1D5DB", opacity: 0.4 }}/>
      ))}
      {/* Map pins */}
      <div style={{ position: "absolute", top: 60, left: "35%", transform: "translate(-50%,-50%)" }}>
        <div style={{ background: "#3B82F6", color: "#fff", fontSize: 8, borderRadius: 4, padding: "2px 6px", whiteSpace: "nowrap" }}>Snaarp</div>
        <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#3B82F6", margin: "0 auto" }}/>
      </div>
      <div style={{ position: "absolute", top: 100, left: "55%", transform: "translate(-50%,-50%)" }}>
        <div style={{ background: "#EF4444", color: "#fff", fontSize: 8, borderRadius: 4, padding: "2px 6px", whiteSpace: "nowrap" }}>Summit</div>
        <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#EF4444", margin: "0 auto" }}/>
      </div>
    </div>
  );
}

function ProgressRow({ flag, name, pct }) {
  return (
    <div style={{ marginBottom: 11 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11.5, color: "#374151" }}>
          <span style={{ fontSize: 14 }}>{flag}</span>
          <span>{name}</span>
        </div>
        <span style={{ fontSize: 11, color: "#6B7280" }}>{pct}%</span>
      </div>
      <div style={{ background: "#F3F4F6", borderRadius: 999, height: 5 }}>
        <div style={{ background: "#22C55E", borderRadius: 999, height: 5, width: `${pct}%` }}/>
      </div>
    </div>
  );
}

export default function CloudNetworkSection({ dndProps }) {
  return (
    <div>
      {/* Section 1: Cloud Network */}
      <div style={{ background: "#fff", borderRadius: 12, marginBottom: 16, border: "1px solid #F1F3F5", overflow: "hidden", ...dndProps }}>
        <SectionHeader
          icon={<IconCloud size={15} color="#6B7280" />}
          title="Cloud Network"
          collapsible
        />
        <div style={{ padding: "16px 20px" }}>
          {/* 4 stat cards */}
          <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
            {CLOUD_STATS.map(s => <StatCard key={s.label} {...s} />)}
          </div>

          {/* File Sharing + Storage side by side */}
          <div style={{ display: "flex", gap: 16 }}>
            {/* File Sharing */}
            <div style={{ flex: 1.4, minWidth: 0 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="1.8"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                    <span style={{ fontSize: 13, fontWeight: 600, color: "#111827" }}>File Sharing</span>
                  </div>
                  <div style={{ fontSize: 10.5, color: "#9CA3AF", marginTop: 2, marginLeft: 19 }}>Keep track of files and how they're shared</div>
                </div>
                <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                  <button style={{ background: "none", border: "none", cursor: "pointer", color: "#9CA3AF" }}>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
                  </button>
                  <button style={{ background: "none", border: "none", cursor: "pointer", color: "#9CA3AF" }}>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
                  </button>
                  <button style={{ background: "none", border: "none", cursor: "pointer", color: "#6B7280", fontSize: 11.5, display: "flex", alignItems: "center", gap: 2 }}>
                    Month
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="6 9 12 15 18 9"/></svg>
                  </button>
                </div>
              </div>
              <FileSharingChart />
            </div>

            {/* Vertical divider */}
            <div style={{ width: 1, background: "#F3F4F6", flexShrink: 0 }}/>

            {/* Storage */}
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 10 }}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="1.8"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>
                <span style={{ fontSize: 13, fontWeight: 600, color: "#111827" }}>Storage</span>
              </div>
              {/* Yellow note */}
              <div style={{ background: "#FFFBEB", border: "1px solid #FDE68A", borderRadius: 8, padding: "8px 10px", marginBottom: 12, fontSize: 11 }}>
                <div style={{ display: "flex", alignItems: "flex-start", gap: 5 }}>
                  <span style={{ color: "#F59E0B", fontSize: 12, marginTop: 1 }}>●</span>
                  <div>
                    <div style={{ fontWeight: 600, color: "#92400E", marginBottom: 2 }}>Note</div>
                    <div style={{ color: "#78350F", lineHeight: 1.4 }}>
                      You've almost reached your limit.<br/>
                      You have used 80% of your available storage. Upgrade plan to access more space.
                    </div>
                  </div>
                </div>
              </div>
              <StorageDonut />
              {/* Upgrade button */}
              <div style={{ textAlign: "right", marginTop: 12 }}>
                <button style={{
                  background: "none", border: "1px solid #6366F1", borderRadius: 6,
                  color: "#6366F1", fontSize: 11.5, fontWeight: 600, padding: "5px 14px",
                  cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 5,
                }}>
                  <span>✦</span> Upgrade Plan
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Section 2: File Sharing + Active Users (row) */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
        {/* File sharing sub-panel is above, Active Users here */}
        {/* Active Users */}
        <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #F1F3F5", overflow: "hidden", gridColumn: "1 / -1" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 20px", borderBottom: "1px solid #F3F4F6" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="1.8"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              <span style={{ fontSize: 13.5, fontWeight: 600, color: "#111827" }}>Active Users</span>
            </div>
            <button style={{ background: "none", border: "none", cursor: "pointer", color: "#6B7280", fontSize: 11.5, display: "flex", alignItems: "center", gap: 2 }}>
              Month <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="6 9 12 15 18 9"/></svg>
            </button>
          </div>
          <div style={{ padding: "16px 20px", display: "flex", gap: 20 }}>
            <MapPlaceholder />
            <div style={{ flex: 1 }}>
              {ACTIVE_COUNTRIES.map(c => (
                <ProgressRow key={c.name} flag={c.flag} name={c.name} pct={c.pct} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
