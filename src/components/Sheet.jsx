import { useRef } from "react";

// Bottom sheet on phone, centred dialog on desktop. Drag handle 1:1 to close.
export default function Sheet({ content, onClose }) {
  const sheetRef = useRef(null);
  const drag = useRef({ startY: 0, dy: 0, active: false });
  const open = Boolean(content);
  const onDown = e => {
    drag.current = { startY: e.clientY, dy: 0, active: true };
    if (sheetRef.current) sheetRef.current.style.transition = "none";
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onMove = e => {
    if (!drag.current.active || !sheetRef.current) return;
    drag.current.dy = Math.max(0, e.clientY - drag.current.startY);
    if (window.innerWidth < 1024) sheetRef.current.style.transform = `translate(-50%, ${drag.current.dy}px)`;
  };
  const onUp = () => {
    if (!drag.current.active) return;
    drag.current.active = false;
    const sh = sheetRef.current;
    if (sh) { sh.style.transition = ""; sh.style.transform = ""; }
    if (drag.current.dy > 110) onClose();
  };
  return (
    <>
      <div className={`sheet-backdrop ${open ? "show" : ""}`} onClick={onClose} />
      <div className={`sheet ${open ? "show" : ""}`} ref={sheetRef} role="dialog" aria-modal="true">
        <div className="sheet-handle" onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}>
          <span />
        </div>
        <div className="sheet-body">{content}</div>
      </div>
    </>
  );
}
