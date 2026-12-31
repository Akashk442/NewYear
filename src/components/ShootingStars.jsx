import { useEffect, useState } from "react";
import { prefersReduced } from "../utils/motion.js";

export default function ShootingStars() {
  const [stars, setStars] = useState([]);
  useEffect(() => {
    if (prefersReduced()) return;
    let id = 0;
    const tick = () => {
      const star = {
        id: ++id,
        top: 4 + Math.random() * 40,
        left: Math.random() * 70,
        ang: -18 - Math.random() * 20,
      };
      setStars((s) => [...s.slice(-4), star]);
    };
    const t = setInterval(tick, 2200);
    tick();
    return () => clearInterval(t);
  }, []);
  return stars.map((s) => (
    <i key={s.id} className="shoot" style={{ top: `${s.top}%`, left: `${s.left}%`, "--ang": `${s.ang}deg` }} aria-hidden="true" />
  ));
}
