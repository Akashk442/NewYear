import { WISHES } from "../data/content.js";

const LANTERNS = [
  { tone: "lantern-gold", name: "A gentle year" },
  { tone: "lantern-rose", name: "Quiet hopes" },
  { tone: "lantern-amber", name: "Soft smiles" },
  { tone: "lantern-peach", name: "Always seen" },
];

function SkyLantern({ tone, lit, delay }) {
  return (
    <span className={`sky-lantern ${tone}${lit ? " lit" : ""}`} style={{ animationDelay: delay }} aria-hidden="true">
      <i className="lantern-loop" />
      <i className="lantern-cap" />
      <span className="lantern-body">
        <i className="lantern-rib" />
        <i className="lantern-flame" />
      </span>
      <i className="lantern-base" />
      <i className="lantern-tassel" />
    </span>
  );
}

export default function WishesPage({ wish, onWish }) {
  const current = wish === null ? null : LANTERNS[wish];

  return (
    <div className="page wishes-page">
      <p className="page-kicker">Make a wish</p>
      <h2>Tap a lantern, make a wish</h2>
      <p className="page-note">Each lantern is holding one wish for you. Let it rise.</p>

      <div className="lantern-row">
        {WISHES.map((text, i) => {
          const lantern = LANTERNS[i];
          const lit = wish === i;
          return (
            <button
              key={text}
              type="button"
              className={`wish-lantern${lit ? " on" : ""}`}
              aria-label={`${lantern.name} lantern`}
              aria-pressed={lit}
              onClick={() => onWish(i)}
            >
              <SkyLantern tone={lantern.tone} lit={lit} delay={`${i * 0.28}s`} />
            </button>
          );
        })}
      </div>

      <div className={`wish-reveal${wish === null ? "" : " live"}`} key={wish ?? "idle"} aria-live="polite">
        {wish === null ? (
          <p className="wish">The night is waiting. Choose a glowing lantern.</p>
        ) : (
          <>
            <p className="wish-kicker">{current.name}</p>
            <p className="wish">{WISHES[wish]}</p>
          </>
        )}
      </div>
    </div>
  );
}
