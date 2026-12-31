function Butterfly() {
  return (
    <svg viewBox="0 0 80 56" aria-hidden="true">
      <g className="wing">
        <ellipse cx="24" cy="22" rx="22" ry="16" fill="#ff8fb8" />
        <ellipse cx="28" cy="38" rx="16" ry="12" fill="#ffd27a" />
      </g>
      <g className="wing right">
        <ellipse cx="56" cy="22" rx="22" ry="16" fill="#ffb3d0" />
        <ellipse cx="52" cy="38" rx="16" ry="12" fill="#ffe7a8" />
      </g>
      <ellipse cx="40" cy="30" rx="4" ry="16" fill="#3b2150" />
      <circle cx="40" cy="14" r="4" fill="#3b2150" />
    </svg>
  );
}

function FireworksTurn() {
  const bursts = [
    { left: "28%", top: "34%" },
    { left: "68%", top: "28%" },
    { left: "50%", top: "52%" },
  ];
  return bursts.map((burst, b) => (
    <div key={b} className="fw-burst" style={{ left: burst.left, top: burst.top }}>
      <i className="fw-core" />
      {Array.from({ length: 18 }, (_, i) => {
        const a = (Math.PI * 2 * i) / 18;
        const dist = 70 + (i % 4) * 18;
        return (
          <i
            key={i}
            className="fw-spark"
            style={{
              "--x": `${Math.cos(a) * dist}px`,
              "--y": `${Math.sin(a) * dist}px`,
              animationDelay: `${b * 0.08 + (i % 5) * 0.02}s`,
              background: i % 2 ? "radial-gradient(circle,#fff,#ff8fb8)" : "radial-gradient(circle,#fff,#ffd27a)",
            }}
          />
        );
      })}
    </div>
  ));
}

function ButterfliesTurn() {
  return Array.from({ length: 9 }, (_, i) => (
    <span
      key={i}
      className="butterfly"
      style={{
        top: `${12 + (i * 9) % 70}%`,
        animationDelay: `${i * 0.06}s`,
        animationDuration: `${1.05 + (i % 3) * 0.12}s`,
      }}
    >
      <Butterfly />
    </span>
  ));
}

function MoonTurn() {
  return (
    <div className="moon-scene">
      <div className="moon" />
      {Array.from({ length: 16 }, (_, i) => (
        <span
          key={i}
          className="moon-star"
          style={{
            left: `${8 + (i * 17) % 84}%`,
            top: `${10 + (i * 13) % 70}%`,
            animationDelay: `${0.08 + i * 0.04}s`,
          }}
        >
          {i % 3 === 0 ? "✦" : "✧"}
        </span>
      ))}
    </div>
  );
}

function ConstellationTurn() {
  const nodes = [
    [50, 28], [38, 38], [30, 52], [40, 68], [50, 78],
    [60, 68], [70, 52], [62, 38],
  ];
  return (
    <div className="heart-draw">
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <path d="M50 78 C20 58 18 34 34 28 C44 24 50 34 50 34 C50 34 56 24 66 28 C82 34 80 58 50 78 Z" />
      </svg>
      {nodes.map(([x, y], i) => (
        <i key={i} className="heart-node" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${0.12 + i * 0.06}s` }} />
      ))}
    </div>
  );
}

function PetalsTurn() {
  return Array.from({ length: 24 }, (_, i) => (
    <span
      key={i}
      className="petal"
      style={{
        left: `${(i * 13) % 100}%`,
        animationDelay: `${(i % 8) * 0.04}s`,
        animationDuration: `${0.95 + (i % 4) * 0.1}s`,
      }}
    >
      {["🌸", "🌺", "💮", "🌷"][i % 4]}
    </span>
  ));
}

function EmojiFly({ kind }) {
  return Array.from({ length: 28 }, (_, i) => (
    <span key={i} className="fly" style={{ top: `${(i * 29) % 95}%`, animationDelay: `${(i % 6) * 0.05}s` }}>
      {kind === "roses" ? "🌹" : kind === "hearts" ? ["💖", "💘", "✨"][i % 3] : ["⭐", "🌟", "💫"][i % 3]}
    </span>
  ));
}

export default function PageTurn({ kind }) {
  return (
    <div className="turn" aria-hidden="true">
      <div className="curtain" />
      <div className="burst-ring" />
      {kind === "fireworks" && <FireworksTurn />}
      {kind === "butterflies" && <ButterfliesTurn />}
      {kind === "moon" && <MoonTurn />}
      {kind === "constellation" && <ConstellationTurn />}
      {kind === "petals" && <PetalsTurn />}
      {(kind === "roses" || kind === "hearts" || kind === "stars") && <EmojiFly kind={kind} />}
    </div>
  );
}
