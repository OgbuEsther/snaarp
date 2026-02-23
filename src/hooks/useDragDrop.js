import { useState, useCallback } from "react";

export function useDragDrop(initialOrder) {
  const [order, setOrder] = useState(initialOrder);
  const [dragging, setDragging] = useState(null);
  const [dragOver, setDragOver] = useState(null);

  const onDragStart = useCallback((id) => setDragging(id), []);
  const onDragEnter = useCallback((id) => setDragOver(id), []);
  const onDrop = useCallback(() => {
    if (!dragging || !dragOver || dragging === dragOver) {
      setDragging(null); setDragOver(null); return;
    }
    setOrder(prev => {
      const next = [...prev];
      const fi = next.indexOf(dragging), ti = next.indexOf(dragOver);
      next.splice(fi, 1); next.splice(ti, 0, dragging);
      return next;
    });
    setDragging(null); setDragOver(null);
  }, [dragging, dragOver]);
  const onDragEnd = useCallback(() => { setDragging(null); setDragOver(null); }, []);

  return { order, dragging, dragOver, onDragStart, onDragEnter, onDrop, onDragEnd };
}
