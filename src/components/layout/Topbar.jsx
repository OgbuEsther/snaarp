/**
 * Topbar — search bar + agent code + avatar.
 */
export default function Topbar() {
  return (
    <header style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:24 }}>
      {/* Search */}
      <div style={{
        display:"flex", alignItems:"center", background:"#fff",
        border:"1px solid #e5e7eb", borderRadius:10,
        padding:"8px 16px", gap:8, flex:1, maxWidth:400,
      }}>
        <span style={{ color:"#9ca3af" }}>🔍</span>
        <input
          placeholder="Search for users, groups or settings"
          aria-label="Search"
          style={{ border:"none", outline:"none", fontSize:13, color:"#374151", width:"100%", background:"transparent" }}
        />
      </div>

      {/* Right side */}
      <div style={{ display:"flex", alignItems:"center", gap:12, marginLeft:16 }}>
        <span style={{ fontSize:12, color:"#6b7280" }}>
          Agent Code: <strong>G3B5o2j37742y3b38</strong>
        </span>
        <button aria-label="Notifications" style={{ background:"none", border:"none", fontSize:18, cursor:"pointer" }}>🔔</button>
        <div style={{
          width:36, height:36, borderRadius:"50%", background:"#3b82f6",
          display:"flex", alignItems:"center", justifyContent:"center",
          color:"#fff", fontWeight:700, cursor:"pointer",
        }}>
          C
        </div>
      </div>
    </header>
  );
}
