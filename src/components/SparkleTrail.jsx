import { useEffect, useState } from "react";
import { prefersReduced } from "../utils/motion.js";

export default function SparkleTrail() {
  const [dots, setDots] = useState([]);
  useEffect(() => {
    if (prefersReduced()) return;
    let id = 0;
    const onMove = (e) => {
      const pt = e.touches ? e.touches[0] : e;
      if (!pt) return;
      if (Math.random() > 0.55) return;
      const next = { id: ++id, x: pt.clientX, y: pt.clientY };
      setDots((d) => [...d.slice(-18), next]);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  return dots.map((d) => <i key={d.id} className="trail" style={{ left: d.x, top: d.y }} aria-hidden="true" />);
}
