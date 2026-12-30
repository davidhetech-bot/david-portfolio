"use client";
import { useRef } from "react";

/**
 * Pointer-driven 3D wrapper. Children with class z1 / z2 / z3 float forward while the mouse is over the block,
 * and the whole block leans toward the cursor.
 */
export default function Depth3D({ children, className = "", max = 5 }: { children: React.ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    el.classList.add("d3-on");
    el.style.setProperty("--dry", `${((e.clientX - r.left) / r.width - 0.5) * 2 * max}deg`);
    el.style.setProperty("--drx", `${-((e.clientY - r.top) / r.height - 0.5) * 2 * max}deg`);
  };
  const leave = () => {
    const el = ref.current;
    if (!el) return;
    el.classList.remove("d3-on");
    el.style.setProperty("--dry", "0deg");
    el.style.setProperty("--drx", "0deg");
  };

  return (
    <div ref={ref} className={`d3 ${className}`} onPointerMove={move} onPointerLeave={leave}>
      {children}
    </div>
  );
}
