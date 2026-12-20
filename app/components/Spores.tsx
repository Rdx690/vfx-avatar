"use client";
import { useEffect, useRef } from "react";

// Drifting bioluminescent spores. They speed up with scroll and drift away from the pointer.
export default function Spores() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!, ctx = cv.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, dpr = 1, id = 0, lastY = scrollY, boost = 0, mx = -999, my = -999;
    const N = innerWidth < 700 ? 40 : 90;
    const P = Array.from({ length: N }, () => ({
      x: Math.random(), y: Math.random(), z: Math.random(),
      p: Math.random() * 6.28, h: Math.random() < 0.7 ? 172 : 195,
    }));
    const size = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      W = innerWidth; H = innerHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size();
    const move = (e: PointerEvent) => { mx = e.clientX; my = e.clientY; };
    addEventListener("resize", size);
    addEventListener("pointermove", move);
    const draw = (ms: number) => {
      const t = ms / 1000, dy = scrollY - lastY; lastY = scrollY;
      boost += (Math.min(Math.abs(dy), 80) / 80 - boost) * 0.08;
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter";
      for (const s of P) {
        s.y -= (0.00012 + s.z * 0.0003) * (1 + boost * 14);
        if (s.y < -0.05) { s.y = 1.05; s.x = Math.random(); }
        let x = s.x * W + Math.sin(t * 0.6 + s.p) * 30 * s.z;
        const y = s.y * H;
        const ddx = x - mx, ddy = y - my, d = Math.hypot(ddx, ddy);
        if (d < 140) x += (ddx / d) * (140 - d) * 0.35;
        const r = 1.2 + s.z * 3.2, a = (0.25 + 0.5 * Math.abs(Math.sin(t * 1.2 + s.p))) * (0.4 + s.z * 0.6);
        const g = ctx.createRadialGradient(x, y, 0, x, y, r * 6);
        g.addColorStop(0, `hsla(${s.h},100%,70%,${a})`);
        g.addColorStop(1, `hsla(${s.h},100%,50%,0)`);
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(x, y, r * 6, 0, 6.2832); ctx.fill();
      }
      if (!reduce) id = requestAnimationFrame(draw);
    };
    id = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(id); removeEventListener("resize", size); removeEventListener("pointermove", move); };
  }, []);
  return <canvas ref={ref} className="spores" aria-hidden />;
}
