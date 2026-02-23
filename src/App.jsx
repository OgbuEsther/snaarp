import { useDragDrop } from "./hooks/useDragDrop";
import { INITIAL_SECTION_ORDER } from "./data/dashboardData";

import Sidebar               from "./components/layout/Sidebar";
import Topbar                from "./components/layout/Topbar";
import DraggableSection      from "./components/layout/DraggableSection";

import CloudNetworkSection    from "./components/sections/CloudNetworkSection";
import ActiveUsersSection     from "./components/sections/ActiveUsersSection";
import DeviceManagementSection from "./components/sections/DeviceManagementSection";
import ProductivityReportSection from "./components/sections/ProductivityReportSection";
import OnlineUsersSection     from "./components/sections/OnlineUsersSection";
import AppActivitySection     from "./components/sections/AppActivitySection";

// Maps section IDs → metadata + rendered content
const SECTIONS = {
  cloudNetwork: {
    title: "☁ Cloud Network",
    component: <CloudNetworkSection />,
  },
  activeUsers: {
    title: "👤 Active Users",
    component: <ActiveUsersSection />,
  },
  deviceManagement: {
    title: "🖥 Device Management Dashboard",
    component: <DeviceManagementSection />,
  },
  productivityReport: {
    title: "📈 Productivity Report",
    component: <ProductivityReportSection />,
  },
  onlineUsers: {
    title: "👤 Online Users",
    badge: "View your comprehensive online users",
    component: <OnlineUsersSection />,
  },
  appActivity: {
    title: "📱 App Activity Report",
    component: <AppActivitySection />,
  },
};

export default function App() {
  const { order, dragging, dragOver, onDragStart, onDragEnter, onDrop, onDragEnd } = useDragDrop(INITIAL_SECTION_ORDER);

  return (
    <div style={{ display:"flex", minHeight:"100vh", fontFamily:"'DM Sans', -apple-system, sans-serif", background:"#f8fafc" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=DM+Sans:wght@400;500;600;700&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        button:focus-visible { outline: 2px solid #3b82f6; outline-offset: 2px; }
        [draggable]:focus-visible { outline: 2px solid #3b82f6; border-radius: 16px; }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: #f1f5f9; }
        ::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 3px; }
      `}</style>

      <Sidebar />

      <main style={{ flex:1, padding:"24px", overflow:"hidden", maxWidth:"calc(100vw - 200px)" }}>
        <Topbar />

        {/* Drag & drop hint banner */}
        <div role="note" style={{ background:"#eff6ff", border:"1px solid #bfdbfe", borderRadius:8, padding:"8px 14px", marginBottom:20, fontSize:12, color:"#3b82f6", display:"flex", alignItems:"center", gap:6 }}>
          <span aria-hidden>⠿</span>
          <strong>Drag & Drop enabled</strong> — grab any section by its ⠿ handle (top-right) to reorder your dashboard.
        </div>

        {/* Rendered sections in user-controlled order */}
        {order.map((id) => {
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
              title={section.title}
              badge={section.badge}
            >
              {section.component}
            </DraggableSection>
          );
        })}
      </main>
    </div>
  );
}
