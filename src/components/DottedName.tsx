"use client";
import { useEffect, useRef } from "react";

type Dot = { x: number; y: number; r: number; ox: number; oy: number; vx: number; vy: number };

/**
 * Big halftone wordmark: the text is rasterised, then redrawn as dots whose size follows
 * how much of each cell the letters cover. Dots lean away from the cursor and glow.
 */
export default function DottedName({ text }: { text: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = wrap.current!;
    const canvas = cv.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let dots: Dot[] = [];
    let W = 0, H = 0, raf = 0, running = false, visible = true;
    const mouse = { x: -9999, y: -9999 };

    const build = () => {
      W = el.clientWidth;
      if (!W) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const lines = W < 640 ? text.split(" ") : [text];
      const step = W < 480 ? 4.5 : W < 900 ? 6 : 8;
      const font = (px: number) => `700 ${px}px "Space Grotesk", Inter, system-ui, sans-serif`;

      const measure = document.createElement("canvas").getContext("2d")!;
      measure.font = font(100);
      const widest = Math.max(...lines.map((l) => measure.measureText(l).width));
      const px = (100 * W * 0.985) / widest;
      const lh = px * 0.92;
      H = Math.ceil(lines.length * lh + px * 0.12);

      // draw the text tiny: each pixel of this canvas is one dot cell, alpha = coverage
      const cols = Math.ceil(W / step), rows = Math.ceil(H / step);
      const off = document.createElement("canvas");
      off.width = cols; off.height = rows;
      const o = off.getContext("2d", { willReadFrequently: true })!;
      o.setTransform(1 / step, 0, 0, 1 / step, 0, 0);
      o.font = font(px);
      o.textBaseline = "alphabetic";
      o.fillStyle = "#000";
      o.strokeStyle = "#000";
      o.lineWidth = px * 0.035;
      lines.forEach((l, i) => {
        const y = px * 0.8 + i * lh;
        o.fillText(l, W * 0.004, y);
        o.strokeText(l, W * 0.004, y);
      });
      const data = o.getImageData(0, 0, cols, rows).data;

      dots = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const a = data[(r * cols + c) * 4 + 3] / 255;
          if (a < 0.1) continue;
          dots.push({ x: (c + 0.5) * step, y: (r + 0.5) * step, r: (step / 2) * 0.95 * Math.sqrt(a), ox: 0, oy: 0, vx: 0, vy: 0 });
        }
      }

      canvas.width = W * dpr; canvas.height = H * dpr;
      canvas.style.width = W + "px"; canvas.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };

    const draw = () => {
      const cs = getComputedStyle(document.documentElement);
      const rgb = (n: string) => cs.getPropertyValue(n).trim().split(/\s+/).map(Number);
      const T = rgb("--text"), A = rgb("--accent"), B = rgb("--accent2");
      ctx.clearRect(0, 0, W, H);
      let moving = false;
      for (const d of dots) {
        let t = 0;
        if (!reduce) {
          const dx = d.x + d.ox - mouse.x, dy = d.y + d.oy - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 110) {
            t = 1 - dist / 110;
            d.vx += (dx / (dist || 1)) * t * 1.6;
            d.vy += (dy / (dist || 1)) * t * 1.6;
          }
          d.vx += -d.ox * 0.1; d.vy += -d.oy * 0.1;
          d.vx *= 0.78; d.vy *= 0.78;
          d.ox += d.vx; d.oy += d.vy;
          if (t > 0 || Math.abs(d.ox) > 0.03 || Math.abs(d.oy) > 0.03 || Math.abs(d.vx) > 0.03 || Math.abs(d.vy) > 0.03) moving = true;
        }
        const m = d.x / W;
        const g = [0, 1, 2].map((i) => A[i] + (B[i] - A[i]) * m);
        const col = [0, 1, 2].map((i) => Math.round(T[i] + (g[i] - T[i]) * t));
        ctx.fillStyle = `rgb(${col[0]},${col[1]},${col[2]})`;
        ctx.beginPath();
        ctx.arc(d.x + d.ox, d.y + d.oy, d.r * (1 + t * 0.55), 0, Math.PI * 2);
        ctx.fill();
      }
      return moving;
    };

    const loop = () => {
      const moving = draw();
      if (moving && visible) raf = requestAnimationFrame(loop);
      else running = false;
    };
    const kick = () => { if (!running && visible) { running = true; raf = requestAnimationFrame(loop); } };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      if (x > -120 && x < r.width + 120 && y > -120 && y < r.height + 120) { mouse.x = x; mouse.y = y; kick(); }
      else if (mouse.x !== -9999) { mouse.x = mouse.y = -9999; kick(); }
    };

    const ro = new ResizeObserver(build);
    ro.observe(el);
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) kick(); });
    io.observe(el);
    const mo = new MutationObserver(() => draw());
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    window.addEventListener("pointermove", onMove, { passive: true });
    document.fonts?.load('700 100px "Space Grotesk"').then(build).catch(() => {});
    build();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect(); io.disconnect(); mo.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, [text]);

  return (
    <div ref={wrap} className="w-full">
      <span className="sr-only">{text}</span>
      <canvas ref={cv} aria-hidden="true" className="block" />
    </div>
  );
}
