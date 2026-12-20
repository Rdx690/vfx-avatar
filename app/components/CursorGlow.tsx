"use client";
import { useEffect, useRef } from "react";

export default function CursorGlow() {
  const dot = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia("(pointer: coarse)").matches) return;
    let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y, id = 0;
    const move = (e: PointerEvent) => { tx = e.clientX; ty = e.clientY; };
    const loop = () => {
      x += (tx - x) * 0.14; y += (ty - y) * 0.14;
      if (dot.current) dot.current.style.transform = `translate(${x - 150}px, ${y - 150}px)`;
      id = requestAnimationFrame(loop);
    };
    addEventListener("pointermove", move);
    id = requestAnimationFrame(loop);
    return () => { removeEventListener("pointermove", move); cancelAnimationFrame(id); };
  }, []);
  return <div ref={dot} className="cursor-glow" aria-hidden />;
}
