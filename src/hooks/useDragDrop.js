import { useState, useCallback } from "react";

/**
 * useDragDrop
 * Manages drag-and-drop reordering using the native HTML5 DnD API.
 * @param {string[]} initialOrder - array of section IDs in initial display order
 */
export function useDragDrop(initialOrder) {
  const [order, setOrder]     = useState(initialOrder);
  const [dragging, setDragging] = useState(null);
  const [dragOver, setDragOver] = useState(null);

  const onDragStart = useCallback((id) => setDragging(id), []);
  const onDragEnter = useCallback((id) => setDragOver(id), []);

  const onDrop = useCallback(() => {
    if (!dragging || !dragOver || dragging === dragOver) {
      setDragging(null);
      setDragOver(null);
      return;
    }
    setOrder((prev) => {
      const next = [...prev];
      const fromIdx = next.indexOf(dragging);
      const toIdx   = next.indexOf(dragOver);
      next.splice(fromIdx, 1);
      next.splice(toIdx, 0, dragging);
      return next;
    });
    setDragging(null);
    setDragOver(null);
  }, [dragging, dragOver]);

  const onDragEnd = useCallback(() => {
    setDragging(null);
    setDragOver(null);
  }, []);

  return { order, dragging, dragOver, onDragStart, onDragEnter, onDrop, onDragEnd };
}
