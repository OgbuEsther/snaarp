/**
 * DraggableSection — wraps each dashboard section with native HTML5 drag-and-drop.
 * Visual cues: opacity + scale when dragging, dashed border when another card is dragged over.
 */
export default function DraggableSection({
  id, dragging, dragOver,
  onDragStart, onDragEnter, onDrop, onDragEnd,
  children, title, badge,
}) {
  const isDragging = dragging === id;
  const isOver     = dragOver === id;

  return (
    <div
      draggable
      tabIndex={0}
      aria-label={`Draggable section: ${title}`}
      onDragStart={() => onDragStart(id)}
      onDragEnter={() => onDragEnter(id)}
      onDragOver={(e) => e.preventDefault()}
      onDrop={onDrop}
      onDragEnd={onDragEnd}
      onKeyDown={(e) => {
        // Keyboard accessibility: Space/Enter triggers drag start hint
        if (e.key === " " || e.key === "Enter") e.currentTarget.setAttribute("draggable", "true");
      }}
      style={{
        background:    "#fff",
        borderRadius:  16,
        padding:       "20px 24px",
        marginBottom:  20,
        boxShadow:     isDragging ? "0 8px 32px rgba(59,130,246,0.18)" : "0 1px 6px rgba(0,0,0,0.07)",
        border:        isOver ? "2px dashed #3b82f6" : "2px solid transparent",
        opacity:       isDragging ? 0.55 : 1,
        transform:     isDragging ? "scale(0.98)" : "scale(1)",
        transition:    "box-shadow 0.2s, border 0.2s, opacity 0.2s, transform 0.2s",
        cursor:        "grab",
        position:      "relative",
        outline:       "none",
      }}
    >
      {/* Drag handle indicator */}
      <span
        title="Drag to reorder"
        style={{ position:"absolute", top:14, right:16, color:"#d1d5db", fontSize:18, cursor:"grab", userSelect:"none" }}
      >
        ⠿
      </span>

      {/* Section header */}
      {title && (
        <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:16 }}>
          <span style={{ fontSize:15, fontWeight:600, color:"#111827" }}>{title}</span>
          {badge && (
            <span style={{ background:"#eff6ff", color:"#3b82f6", borderRadius:999, padding:"2px 10px", fontSize:11 }}>
              {badge}
            </span>
          )}
        </div>
      )}

      {children}
    </div>
  );
}
