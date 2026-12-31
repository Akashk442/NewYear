export default function Gift({ opening, onOpen }) {
  const burstR = typeof window === "undefined" ? 180 : Math.min(window.innerWidth, 520);

  return (
    <div className="stage">
      <div className="orbit" aria-hidden="true">
        {Array.from({ length: 8 }, (_, i) => (
          <span key={i} style={{ "--a": `${i * 45}deg`, "--d": `${-i * 0.4}s` }}>
            {["💖", "✨", "🌹", "⭐"][i % 4]}
          </span>
        ))}
      </div>
      <div className={opening ? "gift opening" : "gift"} onClick={() => !opening && onOpen()} role="presentation">
        <div className="lid" />
        <div className="bow" />
        <div className="box" />
      </div>
      {opening && Array.from({ length: 28 }, (_, i) => {
        const a = (i / 28) * Math.PI * 2;
        const r = i % 2 ? burstR * 0.28 : burstR * 0.46;
        return (
          <span key={i} className="heart-pop" aria-hidden="true"
            style={{ "--x": `${Math.cos(a) * r}px`, "--y": `${Math.sin(a) * r}px`, animationDelay: `${(i % 6) * 0.04}s` }}>
            {["💖", "🌹", "✨", "💘"][i % 4]}
          </span>
        );
      })}
    </div>
  );
}
