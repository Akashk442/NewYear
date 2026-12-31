export default function Background() {
  return (
    <>
      <div className="aurora" aria-hidden="true" />
      <div className="orb" aria-hidden="true" style={{ width: 180, height: 180, left: "6%", top: "18%", background: "radial-gradient(circle,#ff8fb8,transparent 70%)" }} />
      <div className="orb" aria-hidden="true" style={{ width: 220, height: 220, right: "4%", top: "48%", background: "radial-gradient(circle,#7ad7ff,transparent 70%)", animationDelay: "-3s" }} />
      <div className="orb" aria-hidden="true" style={{ width: 160, height: 160, left: "40%", bottom: "8%", background: "radial-gradient(circle,#ffd27a,transparent 70%)", animationDelay: "-5s" }} />

      <div className="lanterns" aria-hidden="true">
        {Array.from({ length: 8 }, (_, i) => (
          <span key={i} className="lantern" style={{ left: `${8 + i * 12}%`, animationDuration: `${12 + (i % 4) * 3}s`, animationDelay: `-${i * 1.6}s` }}>
            {["🏮", "✨", "💫", "🌟"][i % 4]}
          </span>
        ))}
      </div>

      {Array.from({ length: 16 }, (_, i) => (
        <span key={i} className="fall" aria-hidden="true"
          style={{ left: `${(i * 37) % 100}%`, animationDuration: `${8 + (i % 6) * 2}s`, animationDelay: `-${i}s`, fontSize: `${14 + (i % 4) * 6}px` }}>
          {["🌸", "✨", "💖", "🤍", "⭐"][i % 5]}
        </span>
      ))}
    </>
  );
}
