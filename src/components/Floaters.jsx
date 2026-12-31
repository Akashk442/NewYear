export default function Floaters({ icon, pageKey }) {
  return Array.from({ length: 16 }, (_, i) => (
    <span
      key={`${pageKey}-${i}`}
      className="float"
      aria-hidden="true"
      style={{
        left: `${(i * 37) % 100}%`,
        fontSize: `${1 + (i % 3) * 0.5}rem`,
        animationDuration: `${7 + (i % 5) * 2}s`,
        animationDelay: `-${i}s`,
      }}
    >
      {icon}
    </span>
  ));
}
