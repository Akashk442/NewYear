export default function Confetti() {
  return (
    <div className="confetti" aria-hidden="true">
      {Array.from({ length: 60 }, (_, i) => (
        <span key={i} style={{
          left: `${(i * 17) % 100}%`,
          animationDuration: `${2.2 + (i % 5) * 0.35}s`,
          animationDelay: `${(i % 8) * 0.08}s`,
          fontSize: `${12 + (i % 5) * 4}px`,
          color: ["#ffd27a", "#ff8fb8", "#7ad7ff", "#fff"][i % 4],
        }}>{["🎉", "💖", "✨", "🌸", "⭐"][i % 5]}</span>
      ))}
    </div>
  );
}
