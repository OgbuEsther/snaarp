import { useDragDrop } from "./hooks/useDragDrop";
import { INITIAL_ORDER } from "./data/dashboardData";
import Sidebar from "./components/layout/Sidebar";
import DraggableSection from "./components/layout/DraggableSection";
import CloudNetworkSection from "./components/sections/CloudNetworkSection";
import DeviceManagementSection from "./components/sections/DeviceManagementSection";
import ProductivityReportSection from "./components/sections/ProductivityReportSection";
import OnlineUsersSection from "./components/sections/OnlineUsersSection";
import AppActivitySection from "./components/sections/AppActivitySection";
import { IconSearch, IconBell, IconChevronDown } from "./icons/Icons";

const SECTIONS = {
  cloudNetwork:       { component: <CloudNetworkSection /> },
  deviceManagement:   { component: <DeviceManagementSection /> },
  productivityReport: { component: <ProductivityReportSection /> },
  onlineUsers:        { component: <OnlineUsersSection /> },
  appActivity:        { component: <AppActivitySection /> },
};

function Topbar() {
  return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "0 28px", height: 54, background: "#fff",
      borderBottom: "1px solid #F1F3F5", flexShrink: 0,
      position: "sticky", top: 0, zIndex: 100,
    }}>
      {/* Search */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, background: "#F9FAFB", border: "1px solid #F1F3F5", borderRadius: 8, padding: "7px 14px", width: 300 }}>
        <IconSearch size={13} color="#9CA3AF" />
        <input
          placeholder="Search for users, groups or settings"
          style={{ border: "none", background: "transparent", outline: "none", fontSize: 12.5, color: "#374151", width: "100%", fontFamily: "inherit" }}
        />
      </div>

      {/* Right side */}
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <span style={{ fontSize: 11.5, color: "#6B7280" }}>
          Agent Code: <span style={{ color: "#374151", fontWeight: 600 }}>G3B5o2j37742y3b38</span>
        </span>
        <button style={{ background: "none", border: "none", cursor: "pointer", color: "#9CA3AF", display: "flex", alignItems: "center" }}>
          <IconBell size={17} />
        </button>
        <div style={{
          width: 32, height: 32, borderRadius: "50%",
          background: "linear-gradient(135deg,#6366F1,#818CF8)",
          display: "flex", alignItems: "center", justifyContent: "center",
          color: "#fff", fontWeight: 700, fontSize: 12, cursor: "pointer", flexShrink: 0,
        }}>CS</div>
      </div>
    </div>
  );
}

export default function App() {
  const { order, dragging, dragOver, onDragStart, onDragEnter, onDrop, onDragEnd } = useDragDrop(INITIAL_ORDER);

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#F8FAFC", fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" }}>
      <style>{`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #F8FAFC; }
        button { font-family: inherit; }
        ::-webkit-scrollbar { width: 5px; height: 5px; }
        ::-webkit-scrollbar-track { background: #F1F5F9; }
        ::-webkit-scrollbar-thumb { background: #CBD5E1; border-radius: 3px; }
        [draggable] { user-select: none; }
        [draggable]:active { cursor: grabbing; }
      `}</style>

      <Sidebar />

      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <Topbar />

        <main style={{ flex: 1, padding: "20px 28px", overflowY: "auto" }}>
          {/* Drag hint */}
          <div style={{
            background: "#EEF2FF", border: "1px solid #C7D2FE", borderRadius: 8,
            padding: "7px 14px", marginBottom: 16, fontSize: 11.5, color: "#4F46E5",
            display: "flex", alignItems: "center", gap: 7,
          }}>
            <span style={{ fontSize: 15 }}>⠿</span>
            <strong>Drag &amp; Drop enabled</strong> — drag any section to reorder your dashboard
          </div>

          {order.map(id => {
            const section = SECTIONS[id];
            if (!section) return null;
            return (
              <DraggableSection
                key={id}
                id={id}
                dragging={dragging}
                dragOver={dragOver}
                onDragStart={onDragStart}
                onDragEnter={onDragEnter}
                onDrop={onDrop}
                onDragEnd={onDragEnd}
              >
                {section.component}
              </DraggableSection>
            );
          })}
        </main>
      </div>
    </div>
  );
}
