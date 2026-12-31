import { useCallback, useEffect, useRef } from "react";
import { prefersReduced } from "../utils/motion.js";

export default function Fireworks({ boom, quiet = false }) {
  const ref = useRef(null);
  const rockets = useRef([]);
  const bits = useRef([]);
  const quietRef = useRef(quiet);

  useEffect(() => { quietRef.current = quiet; }, [quiet]);

  const explode = useCallback((x, y, hue) => {
    const n = 70 + Math.floor(Math.random() * 40);
    for (let i = 0; i < n; i++) {
      const a = (Math.PI * 2 * i) / n + Math.random() * 0.2;
      const sp = 1.6 + Math.random() * 4.8;
      bits.current.push({
        x, y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp,
        life: 1,
        decay: 0.01 + Math.random() * 0.012,
        hue: hue + Math.random() * 30 - 15,
        size: 1.6 + Math.random() * 2.2,
      });
    }
  }, []);

  const launch = useCallback(() => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    rockets.current.push({
      x: w * (0.12 + Math.random() * 0.76),
      y: h + 10,
      vx: (Math.random() - 0.5) * 1.4,
      vy: -(7.5 + Math.random() * 3.2),
      target: h * (0.12 + Math.random() * 0.32),
      hue: [18, 42, 310, 280, 190, 330][Math.floor(Math.random() * 6)],
    });
  }, []);

  useEffect(() => {
    if (prefersReduced()) return;
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let raf = 0;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);
    const timer = setInterval(() => {
      if (!quietRef.current && Math.random() > 0.25) launch();
    }, 900);
    if (!quietRef.current) launch();

    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.globalCompositeOperation = "lighter";

      rockets.current = rockets.current.filter((r) => {
        r.x += r.vx; r.y += r.vy; r.vy += 0.045;
        ctx.beginPath();
        ctx.fillStyle = `hsla(${r.hue},90%,70%,.95)`;
        ctx.arc(r.x, r.y, 2.2, 0, Math.PI * 2);
        ctx.fill();
        if (r.y <= r.target || r.vy >= 0) {
          explode(r.x, r.y, r.hue);
          return false;
        }
        return true;
      });

      bits.current = bits.current.filter((p) => {
        p.x += p.vx; p.y += p.vy; p.vy += 0.035; p.vx *= 0.985; p.vy *= 0.985; p.life -= p.decay;
        if (p.life <= 0) return false;
        ctx.beginPath();
        ctx.fillStyle = `hsla(${p.hue},95%,65%,${p.life})`;
        ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
        ctx.fill();
        return true;
      });

      raf = requestAnimationFrame(loop);
    };
    loop();
    return () => {
      cancelAnimationFrame(raf);
      clearInterval(timer);
      window.removeEventListener("resize", resize);
    };
  }, [explode, launch]);

  useEffect(() => {
    if (!boom || prefersReduced()) return;
    for (let i = 0; i < 5; i++) setTimeout(launch, i * 120);
  }, [boom, launch]);

  return <canvas ref={ref} className="fw" aria-hidden="true" />;
}
