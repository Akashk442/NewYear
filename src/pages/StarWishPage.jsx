import { useEffect, useMemo, useState } from "react";
import { STAR_WISHES } from "../data/content.js";

const LINKS = [
  [1, 2],
  [2, 3],
  [1, 4],
  [4, 5],
  [5, 6],
  [3, 6],
  [2, 5],
];

const TWINKLES = Array.from({ length: 36 }, (_, i) => ({
  x: ((i * 37) % 94) + 3,
  y: ((i * 53) % 88) + 6,
  s: 1 + (i % 3),
  d: (i % 9) * 0.28,
}));

function starPoints(cx, cy, outer, inner) {
  const pts = [];
  for (let i = 0; i < 10; i += 1) {
    const r = i % 2 === 0 ? outer : inner;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    pts.push(`${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`);
  }
  return pts.join(" ");
}

const STAR_SHAPE = starPoints(40, 41, 30, 12.5);
const BURST_BITS = Array.from({ length: 12 }, (_, i) => i);

function WishStar({ star, lit, active, bursting, delay, onCatch }) {
  const fill = `star-fill-${star.id}`;
  return (
    <button
      type="button"
      className={`wish-star${lit ? " lit" : ""}${active ? " on" : ""}`}
      style={{ left: `${star.x}%`, top: `${star.y}%`, "--d": `${delay}s` }}
      onClick={() => onCatch(star)}
      aria-pressed={lit}
      aria-label={`${star.name} star${lit ? ", wish revealed" : ""}`}
    >
      {bursting && (
        <span className="star-burst" aria-hidden="true">
          {BURST_BITS.map((i) => (
            <i key={i} style={{ "--a": `${i * 30}deg` }} />
          ))}
        </span>
      )}
      <span className="wish-star-core">
        <svg viewBox="0 0 80 80" aria-hidden="true">
          <defs>
            <radialGradient id={fill} cx="35%" cy="28%" r="70%">
              {lit ? (
                <>
                  <stop offset="0%" stopColor="#fff8dc" />
                  <stop offset="42%" stopColor="#ffd27a" />
                  <stop offset="100%" stopColor="#ff8fb8" />
                </>
              ) : (
                <>
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="48%" stopColor="#d7ccff" />
                  <stop offset="100%" stopColor="#8b78e8" />
                </>
              )}
            </radialGradient>
          </defs>
          <circle className="wish-halo" cx="40" cy="40" r="24" />
          <polygon points={STAR_SHAPE} fill={`url(#${fill})`} />
        </svg>
      </span>
    </button>
  );
}

export default function StarWishPage({ onCatch }) {
  const [caught, setCaught] = useState([]);
  const [active, setActive] = useState(null);
  const [burst, setBurst] = useState(null);
  const complete = caught.length === STAR_WISHES.length;
  const current = useMemo(
    () => STAR_WISHES.find((star) => star.id === active),
    [active],
  );
  const byId = useMemo(
    () => Object.fromEntries(STAR_WISHES.map((star) => [star.id, star])),
    [],
  );

  useEffect(() => {
    if (!burst) return undefined;
    const t = setTimeout(() => setBurst(null), 720);
    return () => clearTimeout(t);
  }, [burst]);

  const catchStar = (star) => {
    setActive(star.id);
    setBurst({ id: star.id, key: Date.now() });
    if (!caught.includes(star.id)) {
      setCaught((ids) => (ids.includes(star.id) ? ids : [...ids, star.id]));
      onCatch?.();
    }
  };

  return (
    <div className={`page star-page${complete ? " complete" : ""}`}>
      <p className="page-kicker">A sky written for you</p>
      <h2>Catch a star</h2>
      <p className="page-note">Each glowing star is holding a wish for you.</p>

      <div className="star-stage">
        <div className="star-sky" aria-label="Wish stars">
          <div className="star-sky-wash" aria-hidden="true" />
          <div className="star-sky-glow" aria-hidden="true" />
          <div className="star-moon" aria-hidden="true"><i /></div>
          <i className="star-streak" aria-hidden="true" />
          {TWINKLES.map((star, i) => (
            <i
              key={i}
              className="star-twinkle"
              style={{ left: `${star.x}%`, top: `${star.y}%`, width: star.s, height: star.s, animationDelay: `${star.d}s` }}
              aria-hidden="true"
            />
          ))}

          <svg className="star-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {LINKS.map(([a, b]) => {
              const sa = byId[a];
              const sb = byId[b];
              const on = caught.includes(a) && caught.includes(b);
              return (
                <line
                  key={`${a}-${b}`}
                  x1={sa.x}
                  y1={sa.y}
                  x2={sb.x}
                  y2={sb.y}
                  pathLength="1"
                  className={on ? "on" : ""}
                />
              );
            })}
          </svg>

          {STAR_WISHES.map((star, i) => (
            <WishStar
              key={star.id}
              star={star}
              lit={caught.includes(star.id)}
              active={active === star.id}
              bursting={burst?.id === star.id}
              delay={i * 0.18}
              onCatch={catchStar}
            />
          ))}

          {complete && (
            <svg className="star-heart-draw" viewBox="0 0 100 100" aria-hidden="true">
              <path pathLength="1" d="M50 78 C22 58 20 36 35 30 C44 26 50 36 50 36 C50 36 56 26 65 30 C80 36 78 58 50 78 Z" />
            </svg>
          )}
        </div>

        <aside className={`star-wish-card${current ? " live" : ""}`} key={current ? current.id : "idle"} aria-live="polite">
          <div className="star-pips" aria-hidden="true">
            {STAR_WISHES.map((star) => (
              <i key={star.id} className={caught.includes(star.id) ? "on" : ""} />
            ))}
          </div>
          <p className="star-progress">{caught.length} of {STAR_WISHES.length} wishes caught</p>
          {current ? (
            <>
              <p className="star-wish-name">{current.name}</p>
              <p className="star-message">{current.message}</p>
            </>
          ) : (
            <p className="star-message">The sky is still quiet. Catch any star.</p>
          )}
          {complete && <p className="star-finale">You caught every wish. This year is already brighter.</p>}
        </aside>
      </div>
    </div>
  );
}
