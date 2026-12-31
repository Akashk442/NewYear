import { useState } from "react";

function loopOffset(index, active, total) {
  let offset = index - active;
  const half = total / 2;
  while (offset > half) offset -= total;
  while (offset < -half) offset += total;
  return offset;
}

export default function Coverflow({ photos, onOpen }) {
  const [active, setActive] = useState(0);
  const total = photos.length;
  const current = ((Math.round(active) % total) + total) % total;
  const photo = photos[current];

  const go = (direction) => {
    setActive((value) => Math.round(value) + direction);
  };

  const choose = (index, item) => {
    if (index === current) onOpen(item);
  };

  const onKeyDown = (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(-1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      go(1);
    }
  };

  return (
    <div className="coverflow-wrap" onKeyDown={onKeyDown}>
      <div className="coverflow-stage">
        <button
          type="button"
          className="cover-arrow prev"
          onClick={() => go(-1)}
          aria-label="Previous photo"
        >
          ‹
        </button>
        <div className="coverflow" tabIndex={0}>
          {photos.map((item, index) => {
            const offset = loopOffset(index, active, total);
            const abs = Math.abs(offset);
            const hidden = abs > 3.4;
            const front = abs < 0.45;
            return (
              <button
                key={item.src}
                type="button"
                className={`cover-card${front ? " on" : ""}`}
                style={{
                  transform: `translate(-50%, -50%) translateX(calc(var(--cf-shift) * ${offset})) translateZ(${-abs * 90}px) rotateY(${offset * -52}deg) scale(${Math.max(0.58, 1 - abs * 0.12)})`,
                  zIndex: Math.round(30 - abs * 4),
                  opacity: hidden ? 0 : 1,
                  pointerEvents: hidden || !front ? "none" : "auto",
                }}
                onClick={() => choose(index, item)}
                aria-label={front ? `Open photo: ${item.note}` : `Show photo: ${item.note}`}
                aria-hidden={hidden || !front}
                tabIndex={front ? 0 : -1}
              >
                <img src={item.src} alt={item.note} />
              </button>
            );
          })}
        </div>
        <button
          type="button"
          className="cover-arrow next"
          onClick={() => go(1)}
          aria-label="Next photo"
        >
          ›
        </button>
      </div>
      <p className="cover-caption">{photo.step}</p>
      <p className="cover-note">{photo.note}</p>
      <p className="cover-hint">Use the arrows to turn the photos. Tap the front photo to open it.</p>
    </div>
  );
}
