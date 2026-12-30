"use client";
import { useEffect, useRef } from "react";

type Shape = { kind: "cube" | "gyro" | "orb"; left: string; top: string; size: number; dx: number; dy: number; delay: number };

// Placed in the side margins so they sit behind the page without covering text.
const SHAPES: Shape[] = [
  { kind: "cube", left: "2.5%", top: "20%", size: 54, dx: 26, dy: -70, delay: 0 },
  { kind: "gyro", left: "93%", top: "30%", size: 84, dx: -34, dy: 90, delay: 1 },
  { kind: "orb", left: "3%", top: "62%", size: 40, dx: 20, dy: 110, delay: 2 },
  { kind: "cube", left: "94%", top: "74%", size: 38, dx: -22, dy: -90, delay: 3 },
  { kind: "gyro", left: "1.5%", top: "86%", size: 64, dx: 30, dy: -60, delay: 1.5 },
];

/** Floating 3D shapes with mouse and scroll parallax, fixed behind the page content. */
export default function FloatingShapes() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0, mx = 0, my = 0, sy = 0;
    const apply = () => {
      raf = 0;
      el.style.setProperty("--pmx", mx.toFixed(3));
      el.style.setProperty("--pmy", my.toFixed(3));
      el.style.setProperty("--psy", sy.toFixed(3));
    };
    const sched = () => { if (!raf) raf = requestAnimationFrame(apply); };
    const onMove = (e: PointerEvent) => { mx = (e.clientX / window.innerWidth) * 2 - 1; my = (e.clientY / window.innerHeight) * 2 - 1; sched(); };
    const onScroll = () => { sy = Math.sin(window.scrollY / 650); sched(); };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div ref={ref} className="shapes pointer-events-none fixed inset-0 z-[1] hidden overflow-hidden lg:block" aria-hidden="true">
      {SHAPES.map((s, i) => (
        <div
          key={i}
          className="sh"
          style={{ left: s.left, top: s.top, ["--dx" as string]: `${s.dx}px`, ["--dy" as string]: `${s.dy}px`, ["--s" as string]: `${s.size}px` }}
        >
          <div className="bob" style={{ animationDelay: `-${s.delay * 1.7}s` }}>
            {s.kind === "cube" && (
              <div className="cube"><i className="f1" /><i className="f2" /><i className="f3" /><i className="f4" /><i className="f5" /><i className="f6" /></div>
            )}
            {s.kind === "gyro" && <div className="gy"><i /><i /><i /></div>}
            {s.kind === "orb" && <div className="orb" />}
          </div>
        </div>
      ))}
    </div>
  );
}
