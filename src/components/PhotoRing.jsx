import { useEffect, useRef, useState } from "react";
import { prefersReduced } from "../utils/motion.js";

export default function PhotoRing({ photos, onOpen }) {
  const sceneRef = useRef(null);
  const drag = useRef({ active: false, x: 0, moved: 0, suppressClick: false });
  const [rotation, setRotation] = useState(0);
  const [dragging, setDragging] = useState(false);
  const step = 360 / photos.length;

  useEffect(() => {
    if (prefersReduced()) return undefined;
    let frame = 0;
    let last = performance.now();
    const tick = (now) => {
      const delta = now - last;
      last = now;
      if (!drag.current.active) {
        setRotation((value) => value + delta * 0.022);
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return undefined;
    const onWheel = (event) => {
      event.preventDefault();
      const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
      setRotation((value) => value + delta * 0.22);
    };
    scene.addEventListener("wheel", onWheel, { passive: false });
    return () => scene.removeEventListener("wheel", onWheel);
  }, []);

  const startDrag = (event) => {
    drag.current = { active: true, x: event.clientX, moved: 0, suppressClick: false };
    setDragging(true);
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const moveDrag = (event) => {
    if (!drag.current.active) return;
    const dx = event.clientX - drag.current.x;
    drag.current.x = event.clientX;
    drag.current.moved += Math.abs(dx);
    setRotation((value) => value + dx * 0.38);
  };

  const endDrag = () => {
    drag.current.active = false;
    drag.current.suppressClick = drag.current.moved > 8;
    setDragging(false);
  };

  const openPhoto = (photo) => {
    if (drag.current.suppressClick || drag.current.moved > 8) {
      drag.current.suppressClick = false;
      drag.current.moved = 0;
      return;
    }
    onOpen(photo);
  };

  return (
    <div
      className={`scene${dragging ? " dragging" : ""}`}
      ref={sceneRef}
      onPointerDown={startDrag}
      onPointerMove={moveDrag}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
    >
      <div className="ring" style={{ transform: `rotateY(${rotation}deg)` }}>
        {photos.map((photo, i) => (
          <div
            key={photo.src}
            className="ring-slot"
            style={{ transform: `rotateY(${i * step}deg) translateZ(var(--ring-z))` }}
          >
            <button
              type="button"
              className="ring-photo"
              onClick={() => openPhoto(photo)}
              aria-label={`Open photo: ${photo.note}`}
            >
              <img src={photo.src} alt={photo.note} />
              <span>{photo.note}</span>
            </button>
          </div>
        ))}
      </div>
      <p className="ring-hint">Drag or scroll to turn the photos. Tap a photo to open it.</p>
    </div>
  );
}
