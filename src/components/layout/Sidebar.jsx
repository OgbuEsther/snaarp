import { useState } from "react";

const NAV = [
  { label: "Dashboard",           icon: DashIcon },
  { label: "Organization & Reg.", icon: OrgIcon  },
  { label: "Reporting",           icon: RepIcon  },
  { label: "Billing",             icon: BillIcon },
  { label: "Account",             icon: AccIcon  },
  { label: "Storage",             icon: StoreIcon},
  { label: "Settings",            icon: SetIcon  },
  { label: "Device Management",   icon: DevIcon  },
  { label: "Productivity Report", icon: ProdIcon },
];

const BOTTOM_NAV = [
  { label: "User Panel", icon: UserPIcon },
  { label: "Support",    icon: SuppIcon  },
];

function NavIcon({ d, size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

function DashIcon()  { return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>; }
function OrgIcon()   { return <NavIcon d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 7a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>; }
function RepIcon()   { return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>; }
function BillIcon()  { return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>; }
function AccIcon()   { return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>; }
function StoreIcon() { return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>; }
function SetIcon()   { return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>; }
function DevIcon()   { return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>; }
function ProdIcon()  { return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>; }
function UserPIcon() { return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>; }
function SuppIcon()  { return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>; }

export default function Sidebar() {
  const [active, setActive] = useState("Dashboard");

  return (
    <aside style={{
      width: 195,
      background: "#FFFFFF",
      borderRight: "1px solid #F1F3F5",
      display: "flex",
      flexDirection: "column",
      minHeight: "100vh",
      position: "sticky",
      top: 0,
      flexShrink: 0,
      overflowY: "auto",
    }}>
      {/* Logo */}
      <div style={{ padding: "18px 20px 14px", borderBottom: "1px solid #F1F3F5" }}>
        <div style={{ fontSize: 20, fontWeight: 800, color: "#111827", letterSpacing: "-0.5px", fontFamily: "sans-serif" }}>
          Snaarp
        </div>
      </div>

      {/* Main nav */}
      <nav style={{ flex: 1, paddingTop: 8 }}>
        {NAV.map(({ label, icon: Icon }) => {
          const isActive = active === label;
          return (
            <button
              key={label}
              onClick={() => setActive(label)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 9,
                padding: "9px 16px",
                width: "100%",
                border: "none",
                cursor: "pointer",
                textAlign: "left",
                background: isActive ? "#EEF2FF" : "transparent",
                color: isActive ? "#4F46E5" : "#6B7280",
                fontSize: 12.5,
                fontWeight: isActive ? 600 : 400,
                borderLeft: isActive ? "3px solid #4F46E5" : "3px solid transparent",
                transition: "all 0.12s",
                fontFamily: "inherit",
              }}
            >
              <Icon />
              <span>{label}</span>
            </button>
          );
        })}
      </nav>

      {/* Bottom nav */}
      <div style={{ borderTop: "1px solid #F1F3F5", paddingTop: 8 }}>
        {BOTTOM_NAV.map(({ label, icon: Icon }) => (
          <button
            key={label}
            style={{
              display: "flex", alignItems: "center", gap: 9,
              padding: "9px 16px", width: "100%", border: "none",
              cursor: "pointer", textAlign: "left", background: "transparent",
              color: "#6B7280", fontSize: 12.5, fontFamily: "inherit",
            }}
          >
            <Icon /><span>{label}</span>
          </button>
        ))}
      </div>

      {/* User profile */}
      <div style={{ padding: "12px 16px", borderTop: "1px solid #F1F3F5", display: "flex", alignItems: "center", gap: 9 }}>
        <div style={{
          width: 30, height: 30, borderRadius: "50%",
          background: "linear-gradient(135deg,#6366F1,#818CF8)",
          display: "flex", alignItems: "center", justifyContent: "center",
          color: "#fff", fontWeight: 700, fontSize: 11, flexShrink: 0,
        }}>CS</div>
        <div>
          <div style={{ fontSize: 12, fontWeight: 600, color: "#111827", lineHeight: 1.3 }}>Chidinma Snaarp</div>
          <div style={{ fontSize: 10.5, color: "#9CA3AF" }}>chidinma@example.com</div>
        </div>
      </div>
    </aside>
  );
}
