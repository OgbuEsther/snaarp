export default function DraggableSection({ id, dragging, dragOver, onDragStart, onDragEnter, onDrop, onDragEnd, children }) {
  const isDragging = dragging === id;
  const isOver = dragOver === id && dragOver !== dragging;

  return (
    <div
      draggable
      onDragStart={() => onDragStart(id)}
      onDragEnter={() => onDragEnter(id)}
      onDragOver={e => e.preventDefault()}
      onDrop={onDrop}
      onDragEnd={onDragEnd}
      style={{
        background: "#FFFFFF",
        borderRadius: 12,
        marginBottom: 16,
        border: isOver ? "2px dashed #6366F1" : "1px solid #F1F3F5",
        opacity: isDragging ? 0.5 : 1,
        transform: isDragging ? "scale(0.99)" : "scale(1)",
        transition: "opacity 0.15s, transform 0.15s, border 0.15s",
        cursor: "grab",
        position: "relative",
        boxShadow: isDragging ? "0 8px 24px rgba(0,0,0,0.08)" : "0 1px 3px rgba(0,0,0,0.04)",
      }}
    >
      {children}
    </div>
  );
}
