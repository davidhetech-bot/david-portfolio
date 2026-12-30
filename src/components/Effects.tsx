"use client";
import { useEffect, useState } from "react";

/** Scroll progress bar + cursor spotlight + 3D tilt on ".card.spot" + scroll-reveal observer */
export default function Effects() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? window.scrollY / h : 0);
    };
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let active: HTMLElement | null = null;
    const rest = (el: HTMLElement | null) => {
      if (!el) return;
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
      el.style.setProperty("--sc", "1");
    };
    const onMove = (e: PointerEvent) => {
      const el = (e.target as HTMLElement | null)?.closest?.(".spot") as HTMLElement | null;
      if (el !== active) { rest(active); active = null; }
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      el.style.setProperty("--mx", `${x}px`);
      el.style.setProperty("--my", `${y}px`);
      // 3D tilt: mouse only, cards only, never with reduced motion
      if (calm || e.pointerType !== "mouse" || !el.classList.contains("card")) return;
      if (active !== el) { active = el; el.classList.add("tilt3d"); }
      const px = x / r.width - 0.5, py = y / r.height - 0.5;
      el.style.setProperty("--ry", `${(px * 9).toFixed(2)}deg`);
      el.style.setProperty("--rx", `${(-py * 9).toFixed(2)}deg`);
      el.style.setProperty("--sc", "1.015");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });

    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }),
      { threshold: 0.03, rootMargin: "0px 0px 0px 0px" }
    );
    const observe = () => document.querySelectorAll(".reveal:not(.in)").forEach((n) => io.observe(n));
    observe();
    const mo = new MutationObserver(observe);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px]">
      <div
        className="h-full origin-left bg-gradient-to-r from-accent to-accent2"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}
