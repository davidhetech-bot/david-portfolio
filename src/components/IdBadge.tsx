"use client";
import { useEffect, useRef } from "react";
import { profile } from "@/lib/data";

/**
 * A hanging ID badge driven by a tiny verlet pendulum.
 * Drag it and let go: it swings under gravity with damping.
 */
export default function IdBadge() {
  const wrap = useRef<HTMLDivElement>(null);
  const badge = useRef<HTMLDivElement>(null);
  const band = useRef<SVGPathElement>(null);
  const stitch = useRef<SVGPathElement>(null);
  const nail = useRef<SVGCircleElement>(null);
  const hint = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const W = wrap.current!, B = badge.current!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let ax = 0, ay = 0, L = 0, restY = 0, bw = 0;
    let x = 0, y = 0, px = 0, py = 0;
    let ang = 0, angV = 0;
    let dragging = false, gx = 0, gy = 0, raf = 0, last = performance.now();

    const layout = () => {
      const r = W.getBoundingClientRect();
      const mobile = window.innerWidth < 1024;
      bw = B.offsetWidth;
      ax = r.width / 2;
      ay = mobile ? 0 : -260;
      restY = mobile ? 120 : 190;
      L = restY - ay;
      x = px = ax + (reduce ? 0 : 38);
      y = py = ay + Math.sqrt(Math.max(L * L - (x - ax) ** 2, 1));
    };

    const constrain = () => {
      const dx = x - ax, dy = y - ay, d = Math.hypot(dx, dy) || 1;
      x = ax + (dx / d) * L; y = ay + (dy / d) * L;
    };

    const render = () => {
      const theta = Math.atan2(x - ax, y - ay);
      const target = -theta;
      angV += (target - ang) * 0.07; angV *= 0.88; ang += angV;
      B.style.transform = `translate(${x - bw / 2}px, ${y}px) rotate(${ang}rad)`;
      const sag = 6;
      const mx = (ax + x) / 2 + sag * Math.cos(theta), my = (ay + y) / 2;
      const d = `M ${ax} ${ay} Q ${mx} ${my} ${x} ${y}`;
      band.current?.setAttribute("d", d);
      stitch.current?.setAttribute("d", d);
      if (nail.current) { nail.current.setAttribute("cx", String(ax)); nail.current.setAttribute("cy", String(ay)); nail.current.style.opacity = ay > -10 ? "1" : "0"; }
    };

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 16.667, 2.2); last = now;
      if (dragging) {
        // keep verlet history so the release carries the throw velocity
        px = x; py = y;
      } else {
        const vx = (x - px) * 0.9955, vy = (y - py) * 0.9955;
        px = x; py = y;
        x += vx; y += vy + 0.62 * dt * dt;
        constrain();
      }
      render();
      raf = requestAnimationFrame(tick);
    };

    const toLocal = (e: PointerEvent) => {
      const r = W.getBoundingClientRect();
      return { lx: e.clientX - r.left, ly: e.clientY - r.top };
    };
    const down = (e: PointerEvent) => {
      dragging = true;
      const { lx, ly } = toLocal(e);
      gx = lx - x; gy = ly - (y + 60); // grab point is a bit below the clip
      B.setPointerCapture(e.pointerId);
      B.style.cursor = "grabbing";
      if (hint.current) hint.current.style.opacity = "0";
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const { lx, ly } = toLocal(e);
      x = lx - gx; y = ly - gy - 60;
      constrain();
    };
    const up = (e: PointerEvent) => {
      dragging = false;
      B.style.cursor = "grab";
      try { B.releasePointerCapture(e.pointerId); } catch {}
    };

    layout(); render();
    raf = requestAnimationFrame(tick);
    B.addEventListener("pointerdown", down);
    B.addEventListener("pointermove", move);
    B.addEventListener("pointerup", up);
    B.addEventListener("pointercancel", up);
    window.addEventListener("resize", layout);
    return () => {
      cancelAnimationFrame(raf);
      B.removeEventListener("pointerdown", down);
      B.removeEventListener("pointermove", move);
      B.removeEventListener("pointerup", up);
      B.removeEventListener("pointercancel", up);
      window.removeEventListener("resize", layout);
    };
  }, []);

  return (
    <div ref={wrap} className="relative mx-auto h-[520px] w-full max-w-[380px] select-none lg:h-[640px]" aria-label="Interactive ID badge: drag to swing">
      <svg className="pointer-events-none absolute inset-0 h-full w-full" style={{ overflow: "visible" }} aria-hidden="true">
        <defs>
          <linearGradient id="lanyard" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="rgb(var(--accent))" />
            <stop offset="1" stopColor="rgb(var(--accent2))" />
          </linearGradient>
        </defs>
        <path ref={band} stroke="url(#lanyard)" strokeWidth="16" fill="none" strokeLinecap="butt" opacity="0.92" />
        <path ref={stitch} stroke="rgba(255,255,255,0.55)" strokeWidth="1.5" strokeDasharray="5 6" fill="none" />
        <circle ref={nail} r="7" fill="rgb(var(--surface))" stroke="rgb(var(--accent))" strokeWidth="2" />
      </svg>

      <div
        ref={badge}
        className="absolute left-0 top-0 w-[232px] cursor-grab touch-none will-change-transform"
        style={{ transformOrigin: "50% 0" }}
      >
        {/* metal clip */}
        <div className="absolute -top-3 left-1/2 z-10 h-7 w-9 -translate-x-1/2 rounded-md bg-gradient-to-b from-zinc-200 to-zinc-500 shadow-md ring-1 ring-black/30">
          <div className="mx-auto mt-1.5 h-2 w-5 rounded-full bg-black/55" />
        </div>
        <div className="relative overflow-hidden rounded-[22px] border border-line/25 bg-surface shadow-[0_30px_70px_-20px_rgb(var(--accent)/0.55)]">
          <div className="h-2.5 bg-gradient-to-r from-accent to-accent2" />
          <div className="px-5 pb-5 pt-7">
            <div className="mx-auto mb-1 h-1.5 w-14 rounded-full bg-line/25" />
            <div className="relative mx-auto mt-4 aspect-square w-[170px] overflow-hidden rounded-2xl ring-2 ring-accent/50">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/david-badge.jpg" alt={`${profile.fullName}`} draggable={false} className="h-full w-full object-cover" />
            </div>
            <div className="mt-4 text-center">
              <div className="font-display text-[17px] font-bold leading-tight tracking-wide">DAVID OSADOLOR</div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-accent">Front-end Developer</div>
              <div className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">Vibe coder student</div>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-line/15 pt-3 font-mono text-[9px] uppercase tracking-widest text-muted">
              <span>TS Academy &apos;26</span>
              <span className="flex gap-[2px]">
                {Array.from({ length: 16 }).map((_, i) => (
                  <i key={i} className="block h-4 bg-text/70" style={{ width: i % 3 === 0 ? 3 : 1.5 }} />
                ))}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div ref={hint} className="chip absolute bottom-2 left-1/2 -translate-x-1/2 font-mono !text-[11px] text-muted transition-opacity">
        ↕ drag the badge
      </div>
    </div>
  );
}
