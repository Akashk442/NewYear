import { useState, useEffect } from "react";

/* ========== EDIT ONLY THIS PART ========== */
const HER = "Her Name";
const ME = "Your Name";
const YEAR = 2027;

// Put photos in public/photos/ and list them here
const HER_PHOTOS = [
  { src: "/photos/her1.jpg", note: "That smile" },
  { src: "/photos/her2.jpg", note: "Main character energy" },
  { src: "/photos/her3.jpg", note: "Effortlessly you" },
];
const US_PHOTOS = [
  { src: "/photos/us1.jpg", note: "One of my favourite days" },
  { src: "/photos/us2.jpg", note: "We look happy here" },
  { src: "/photos/us3.jpg", note: "More of these, please" },
];
const WISHES = [
  "May this year be gentle with you and generous to you.",
  "May the things you quietly hope for find their way to you.",
  "May you have many days that end with you smiling.",
  "May you always know how much you are appreciated.",
];
const REASONS = [
  "You make ordinary conversations fun.",
  "You are kind even when nobody is watching.",
  "Your laugh is contagious.",
  "Life is simply nicer with you around.",
];
const LETTERS = {
  "Open when you're sad": "Bad days pass. Until this one does, call me. I'll listen.",
  "Open when you're happy": "Tell me everything! I want to celebrate with you.",
  "Open when you miss me": "Good news: I'm one message away.",
  "Open at midnight": "Happy New Year! I'm really glad last year had you in it.",
};
const FINAL_NOTE =
  "You're a really special friend to me. I'd love to make more memories with you this year, and maybe we could start with a coffee?";
/* ========================================= */

const css = `
@import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@600;700&family=Quicksand:wght@400;600&display=swap');
.ny{min-height:100vh;position:relative;overflow:hidden;color:#fff6ee;text-align:center;
  font-family:Quicksand,sans-serif;background:linear-gradient(#1d1b4b,#5b3a70 55%,#c9728a);padding:32px 16px 64px}
.ny h1,.ny h2{font-family:'Dancing Script',cursive;margin:0 0 12px}
.ny h1{font-size:clamp(2.6rem,10vw,4.5rem);color:#ffd9a0}
.ny h2{font-size:2rem}
.wrap{max-width:640px;margin:0 auto;position:relative;z-index:1}
.ny button{font:600 1rem Quicksand,sans-serif;cursor:pointer;border:0;border-radius:999px;
  padding:12px 20px;background:#ffd9a0;color:#3b2150}
.ny button:focus-visible{outline:3px solid #fff}
.tabs{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:24px 0}
.ny .tabs button{background:rgba(255,255,255,.15);color:#fff6ee}
.ny .tabs button.on{background:#ffd9a0;color:#3b2150}
.panel{background:rgba(255,255,255,.12);border-radius:24px;padding:24px;line-height:1.7}
.photos{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:16px}
.pola{background:#fffaf5;color:#3b2150;padding:8px 8px 4px;border-radius:4px;transform:rotate(-2deg)}
.pola:nth-child(even){transform:rotate(2deg)}
.pola img,.ph{width:100%;aspect-ratio:4/5;object-fit:cover;display:flex;align-items:center;
  justify-content:center;background:#f3d3dc;font-size:2.5rem}
.list{display:grid;gap:12px}
.env{font-size:6rem;margin:24px;animation:bob 3s ease-in-out infinite}
.fall{position:absolute;top:-40px;animation:fall linear infinite;pointer-events:none;opacity:.7}
.turn{position:fixed;inset:0;z-index:5;overflow:hidden}
.curtain{position:absolute;top:0;bottom:0;left:0;width:160vw;background:linear-gradient(90deg,transparent,#c9728a 15%,#5b3a70 85%,transparent);
  animation:sweep 1.4s ease-in-out forwards}
@keyframes sweep{0%{transform:translateX(-160vw)}45%,55%{transform:translateX(-30vw)}100%{transform:translateX(100vw)}}
.turn span{position:absolute;left:0;font-size:2.4rem;animation:cross 1.3s ease-in-out both}
@keyframes cross{from{transform:translateX(-20vw) rotate(0)}to{transform:translateX(115vw) rotate(360deg)}}
.turn .panda{top:42%;width:220px;animation:dash 1.4s linear both}
.panda svg{width:100%;overflow:visible;animation:bounce .25s ease-in-out infinite alternate}
.leg{transform-box:fill-box;transform-origin:50% 15%;animation:step .25s ease-in-out infinite alternate}
.leg.other{animation-direction:alternate-reverse}
@keyframes step{from{transform:rotate(45deg)}to{transform:rotate(-45deg)}}
@keyframes bounce{to{transform:translateY(-14px)}}
@keyframes dash{from{transform:translateX(-45vw)}to{transform:translateX(110vw)}}
.shade{position:fixed;inset:0;z-index:4;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(29,27,75,.75)}
.note{width:100%;max-width:360px;max-height:85vh;overflow:auto;background:#fffaf5;color:#3b2150;border-radius:20px;padding:28px 22px;line-height:1.7;animation:rise .4s ease-out}
.nav{display:flex;justify-content:space-between;gap:12px;margin-top:20px}
.ny button:disabled{opacity:.4;cursor:default}
.stage{position:relative;display:flex;justify-content:center}
.rose{position:absolute;top:50%;left:50%;font-size:2.4rem;opacity:0;pointer-events:none;animation:burst 1.8s ease-out forwards}
@keyframes burst{0%{opacity:1;transform:translate(-50%,-50%) scale(.2)}
  100%{opacity:0;transform:translate(calc(-50% + var(--x)),calc(-50% + var(--y))) scale(1.4) rotate(300deg)}}
.pop{animation:pop .9s ease-in forwards}
@keyframes pop{30%{transform:scale(1.3) rotate(-8deg)}100%{transform:scale(1.8);opacity:0}}
.card-in{animation:rise 1s ease-out}
@keyframes rise{from{opacity:0;transform:translateY(60px) scale(.9)}}
@keyframes bob{50%{transform:translateY(-12px)}}
@keyframes fall{to{transform:translateY(110vh) rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.env,.fall,.pop,.card-in,.note{animation:none}.fall,.turn,.rose{display:none}}
`;

function Photo({ src, note }) {
  const [missing, setMissing] = useState(false);
  return (
    <figure className="pola" style={{ margin: 0 }}>
      {missing ? <div className="ph">📷</div> :
        <img src={src} alt={note} onError={() => setMissing(true)} />}
      <figcaption>{note}</figcaption>
    </figure>
  );
}

function Panda() {
  const leg = (x, other, fill) => (
    <rect className={other ? "leg other" : "leg"} x={x} y="85" width="22" height="46" rx="11" fill={fill} />
  );
  return (
    <svg viewBox="0 0 200 140">
      {leg(48, true, "#4a4458")}
      {leg(112, false, "#4a4458")}
      <circle cx="28" cy="70" r="11" fill="#fff" />
      <ellipse cx="88" cy="75" rx="60" ry="40" fill="#fff" />
      <path d="M105 39 Q135 75 108 112 Q135 108 143 85 Q148 55 105 39" fill="#201c2b" />
      {leg(60, false, "#201c2b")}
      {leg(124, true, "#201c2b")}
      <circle cx="132" cy="24" r="13" fill="#201c2b" />
      <circle cx="178" cy="26" r="13" fill="#201c2b" />
      <circle cx="156" cy="54" r="35" fill="#fff" />
      <ellipse cx="147" cy="49" rx="9" ry="12" fill="#201c2b" transform="rotate(30 147 49)" />
      <ellipse cx="172" cy="49" rx="9" ry="12" fill="#201c2b" transform="rotate(-30 172 49)" />
      <circle cx="149" cy="47" r="3" fill="#fff" />
      <circle cx="170" cy="47" r="3" fill="#fff" />
      <ellipse cx="160" cy="65" rx="6" ry="4" fill="#201c2b" />
      <path d="M152 73 Q160 80 168 73" fill="none" stroke="#201c2b" strokeWidth="3" strokeLinecap="round" />
      <circle cx="139" cy="66" r="6" fill="#f4a3b4" />
      <circle cx="181" cy="66" r="6" fill="#f4a3b4" />
    </svg>
  );
}

function Countdown() {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const left = new Date(YEAR, 0, 1).getTime() - now;
  if (left <= 0) return <p>🎆 Happy New Year {YEAR}! 🎆</p>;
  const s = Math.floor(left / 1000);
  const d = Math.floor(s / 86400);
  return (
    <p>
      {d > 0 && `${d}d `}{Math.floor(s / 3600) % 24}h {Math.floor(s / 60) % 60}m {s % 60}s
      {" "}until {YEAR} ✨
    </p>
  );
}

const TABS = ["Wishes", "Your gallery", "Us", "Why you're special", "Open when", "One last thing"];

export default function NewYearCard() {
  const [opened, setOpened] = useState(false);
  const [step, setStep] = useState(0);
  const [next, setNext] = useState(null);
  const [turns, setTurns] = useState(0); // odd = roses, even = panda
  const turnTo = (page) => { setTurns(turns + 1); setNext(page); };
  const tab = TABS[step];
  const [wish, setWish] = useState(0);
  const [letter, setLetter] = useState(null);
  const [reply, setReply] = useState("");
  const [opening, setOpening] = useState(false);

  // change the page while the curtain covers the screen
  useEffect(() => {
    if (next === null) return;
    const swap = setTimeout(() => setStep(next), 700);
    const done = setTimeout(() => setNext(null), 1500);
    return () => { clearTimeout(swap); clearTimeout(done); };
  }, [next]);

  useEffect(() => {
    if (!opening) return;
    const t = setTimeout(() => setOpened(true), 1800);
    return () => clearTimeout(t);
  }, [opening]);

  return (
    <div className="ny">
      <style>{css}</style>
      {Array.from({ length: 18 }, (_, i) => (
        <span key={i} className="fall" aria-hidden="true"
          style={{ left: `${(i * 37) % 100}%`, animationDuration: `${9 + (i % 6) * 2}s`,
            animationDelay: `-${i}s` }}>
          {["🌸", "✨", "🤍"][i % 3]}
        </span>
      ))}

      {next !== null && (
        <div className="turn" aria-hidden="true">
          <div className="curtain" />
          {turns % 2 === 1 ? (
            Array.from({ length: 24 }, (_, i) => (
              <span key={i} style={{ top: `${(i * 29) % 95}%`, animationDelay: `${(i % 5) * 0.06}s` }}>🌹</span>
            ))
          ) : (
            <span className="panda"><Panda /></span>
          )}
        </div>
      )}

      {letter && (
        <div className="shade" onClick={() => setLetter(null)}>
          <div className="note" role="dialog" aria-modal="true" aria-label={letter}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => e.key === "Escape" && setLetter(null)}>
            <h2>💌 {letter}</h2>
            <p>{LETTERS[letter]}</p>
            <button autoFocus onClick={() => setLetter(null)}>Close</button>
          </div>
        </div>
      )}

      <div className="wrap">
        {!opened ? (
          <>
            <h1>Hey {HER}</h1>
            <p>Someone made a little something for you.</p>
            <div className="stage">
              <div className={opening ? "env pop" : "env"}>💌</div>
              {opening && Array.from({ length: 24 }, (_, i) => {
                const a = (i / 24) * Math.PI * 2;
                const r = i % 2 ? 140 : 240;
                return (
                  <span key={i} className="rose" aria-hidden="true"
                    style={{ "--x": `${Math.cos(a) * r}px`, "--y": `${Math.sin(a) * r}px` }}>
                    {i % 4 === 3 ? "💖" : "🌹"}
                  </span>
                );
              })}
            </div>
            <button disabled={opening} onClick={() => setOpening(true)}>Open your surprise</button>
          </>
        ) : (
          <div className="card-in">
            <h1>Happy New Year, {HER}</h1>
            <Countdown />
            <p>Page {step + 1} of {TABS.length}</p>

            <section className="panel">
              <h2>{tab}</h2>
              {tab === "Wishes" && (
                <>
                  <p>{WISHES[wish]}</p>
                  <button onClick={() => setWish((wish + 1) % WISHES.length)}>Another wish</button>
                </>
              )}
              {(tab === "Your gallery" || tab === "Us") && (
                <div className="photos">
                  {(tab === "Us" ? US_PHOTOS : HER_PHOTOS).map((p) => <Photo key={p.src} {...p} />)}
                </div>
              )}
              {tab === "Why you're special" && REASONS.map((r) => <p key={r}>🌷 {r}</p>)}
              {tab === "Open when" && (
                <div className="list">
                  {Object.keys(LETTERS).map((k) => (
                    <button key={k} onClick={() => setLetter(k)}>✉️ {k}</button>
                  ))}
                </div>
              )}
              {tab === "One last thing" && (
                <>
                  <p>{FINAL_NOTE}</p>
                  <div className="tabs">
                    <button onClick={() => setReply("Yay! Text me and pick the day ☕")}>Yes, coffee</button>
                    <button onClick={() => setReply("Deal. Friendship and good memories it is 🤍")}>
                      Let's just make memories
                    </button>
                  </div>
                  <p aria-live="polite">{reply}</p>
                  <p>With warmth, {ME}</p>
                </>
              )}
            </section>

            <div className="nav">
              <button disabled={step === 0 || next !== null} onClick={() => turnTo(step - 1)}>Back</button>
              <button disabled={step === TABS.length - 1 || next !== null} onClick={() => turnTo(step + 1)}>
                Next page
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
