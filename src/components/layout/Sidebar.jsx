import { useState } from "react";
import { NAV_ITEMS } from "../../data/dashboardData";

/**
 * Sidebar — left navigation with active state tracking.
 */
export default function Sidebar() {
  const [active, setActive] = useState("Dashboard");

  return (
    <aside style={{
      width: 200, background: "#fff", borderRight: "1px solid #f3f4f6",
      display: "flex", flexDirection: "column", padding: "20px 0",
      minHeight: "100vh", position: "sticky", top: 0, flexShrink: 0,
    }}>
      {/* Logo */}
      <div style={{ padding:"0 20px 24px", fontSize:20, fontWeight:800, color:"#111827", fontFamily:"'DM Serif Display', Georgia, serif", letterSpacing:-1 }}>
        Snaarp
      </div>

      {/* Nav links */}
      <nav style={{ flex: 1 }} aria-label="Main navigation">
        {NAV_ITEMS.map((item) => {
          const isActive = active === item.label;
          return (
            <button
              key={item.label}
              onClick={() => setActive(item.label)}
              aria-current={isActive ? "page" : undefined}
              style={{
                display: "flex", alignItems: "center", gap: 10,
                padding: "10px 20px", width: "100%", border: "none",
                cursor: "pointer", textAlign: "left",
                background:   isActive ? "#eff6ff" : "transparent",
                color:        isActive ? "#3b82f6" : "#6b7280",
                fontSize:     13,
                fontWeight:   isActive ? 600 : 400,
                borderLeft:   isActive ? "3px solid #3b82f6" : "3px solid transparent",
                transition:   "all 0.15s",
              }}
            >
              <span style={{ fontSize: 15 }}>{item.icon}</span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* User profile */}
      <div style={{ padding:"16px 20px", borderTop:"1px solid #f3f4f6" }}>
        <div style={{ display:"flex", alignItems:"center", gap:8 }}>
          <div style={{ width:32, height:32, borderRadius:"50%", background:"#3b82f6", display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontWeight:700, fontSize:13, flexShrink:0 }}>
            C
          </div>
          <div>
            <div style={{ fontSize:13, fontWeight:600, color:"#111827" }}>Chidinma Snaarp</div>
            <div style={{ fontSize:11, color:"#9ca3af" }}>chidinma@example.com</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
