"use client";
import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dot  = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const mouse = useRef({ x: -200, y: -200 });
  const lag   = useRef({ x: -200, y: -200 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => { mouse.current = { x: e.clientX, y: e.clientY }; };
    window.addEventListener("mousemove", onMove, { passive: true });

    let raf: number;
    const tick = () => {
      lag.current.x += (mouse.current.x - lag.current.x) * 0.11;
      lag.current.y += (mouse.current.y - lag.current.y) * 0.11;
      if (dot.current)  dot.current.style.transform  = `translate(${mouse.current.x - 3}px,${mouse.current.y - 3}px)`;
      if (ring.current) ring.current.style.transform = `translate(${lag.current.x - 14}px,${lag.current.y - 14}px)`;
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => { window.removeEventListener("mousemove", onMove); cancelAnimationFrame(raf); };
  }, []);

  return (
    <>
      <div ref={dot} className="fixed top-0 left-0 z-[9999] pointer-events-none w-1.5 h-1.5 rounded-full"
        style={{ background: "#a855f7", boxShadow: "0 0 6px #a855f7, 0 0 12px #a855f7" }} />
      <div ref={ring} className="fixed top-0 left-0 z-[9998] pointer-events-none w-7 h-7 rounded-full"
        style={{ border: "1px solid rgba(168,85,247,0.5)" }} />
    </>
  );
}
