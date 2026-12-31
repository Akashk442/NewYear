import { useEffect, useRef, useState } from "react";
import { YEAR } from "../data/content.js";

export default function Countdown({ onMidnight }) {
  const [now, setNow] = useState(() => Date.now());
  const fired = useRef(false);
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(t);
  }, []);
  const left = new Date(YEAR, 0, 1).getTime() - now;
  useEffect(() => {
    if (left <= 0 && !fired.current) {
      fired.current = true;
      onMidnight?.();
    }
  }, [left, onMidnight]);
  if (left <= 0) return <p className="lead">🎆 Happy New Year {YEAR}! 🎆</p>;
  const s = Math.floor(left / 1000);
  const parts = [
    ["Days", Math.floor(s / 86400)],
    ["Hours", Math.floor(s / 3600) % 24],
    ["Mins", Math.floor(s / 60) % 60],
    ["Secs", s % 60],
  ];
  return (
    <div className="count" aria-live="polite">
      {parts.map(([label, value]) => (
        <b key={label}>
          <strong key={value}>{String(value).padStart(2, "0")}</strong>
          <small>{label}</small>
        </b>
      ))}
    </div>
  );
}
