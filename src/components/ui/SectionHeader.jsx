import { IconBarChart, IconLineChart, IconChevronDown } from "../../icons/Icons";

export default function SectionHeader({ icon, title, showChartToggle = false, showMonthDropdown = false, showUpgrade = false, collapsible = false }) {
  return (
    <div style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "14px 20px",
      borderBottom: "1px solid #F3F4F6",
    }}>
      {/* Left: icon + title */}
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        {icon && <span style={{ color: "#6B7280" }}>{icon}</span>}
        <span style={{ fontSize: 13.5, fontWeight: 600, color: "#111827" }}>{title}</span>
      </div>

      {/* Right: controls */}
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        {showChartToggle && (
          <div style={{ display: "flex", gap: 6 }}>
            <button style={{ background: "none", border: "none", cursor: "pointer", color: "#9CA3AF", padding: 2 }}>
              <IconBarChart size={14} />
            </button>
            <button style={{ background: "none", border: "none", cursor: "pointer", color: "#9CA3AF", padding: 2 }}>
              <IconLineChart size={14} />
            </button>
          </div>
        )}
        {showMonthDropdown && (
          <button style={{
            background: "none", border: "none", cursor: "pointer",
            color: "#6B7280", fontSize: 12, display: "flex", alignItems: "center", gap: 3
          }}>
            Month <IconChevronDown size={11} />
          </button>
        )}
        {showUpgrade && (
          <button style={{
            background: "linear-gradient(135deg,#6366F1,#8B5CF6)",
            color: "#fff", border: "none", borderRadius: 6,
            padding: "5px 12px", fontSize: 11.5, fontWeight: 600,
            cursor: "pointer", display: "flex", alignItems: "center", gap: 5,
          }}>
            <span>✦</span> Upgrade Plan
          </button>
        )}
        {collapsible && (
          <button style={{ background: "none", border: "none", cursor: "pointer", color: "#9CA3AF" }}>
            <IconChevronDown size={14} />
          </button>
        )}
      </div>
    </div>
  );
}
