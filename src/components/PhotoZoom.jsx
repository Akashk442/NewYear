import { useEffect } from "react";

export default function PhotoZoom({ photo, onClose }) {
  const story = Boolean(photo.quote || photo.wish);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="shade" onClick={onClose}>
      <figure
        className={`zoom${story ? " zoom-story" : ""}`}
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={photo.note}
      >
        <button type="button" className="zoom-close" onClick={onClose} aria-label="Close">
          ×
        </button>
        <img src={photo.src} alt={photo.note} />
        <figcaption>
          {story ? (
            <>
              {photo.step && <p className="zoom-kicker">{photo.step}</p>}
              <h3>{photo.note}</h3>
              {photo.quote && <blockquote>{photo.quote}</blockquote>}
              {photo.wish && <p className="zoom-wish">{photo.wish}</p>}
            </>
          ) : (
            photo.note
          )}
        </figcaption>
      </figure>
    </div>
  );
}
