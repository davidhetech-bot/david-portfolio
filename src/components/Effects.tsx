"use client";
import { useEffect, useState } from "react";

/**
 * Scroll progress bar, cursor spotlight, 3D tilt on cards (".spot" with class "card", or any [data-tilt]),
 * 3D tilt on buttons (".btn") and the scroll-reveal observer.
 */
export default function Effects() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? window.scrollY / h : 0);
    };

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let active: HTMLElement | null = null;
    let activeBtn: HTMLElement | null = null;

    const restCard = (el: HTMLElement | null) => {
      if (!el) return;
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
      el.style.setProperty("--sc", "1");
    };
    const restBtn = (el: HTMLElement | null) => {
      if (!el) return;
      el.style.setProperty("--brx", "0deg");
      el.style.setProperty("--bry", "0deg");
    };

    const onMove = (e: PointerEvent) => {
      const t = e.target as HTMLElement | null;
      const el = t?.closest?.(".spot, [data-tilt]") as HTMLElement | null;
      const btn = t?.closest?.(".btn") as HTMLElement | null;

      if (el !== active) { restCard(active); active = null; }
      if (btn !== activeBtn) { restBtn(activeBtn); activeBtn = null; }

      if (el) {
        const r = el.getBoundingClientRect();
        const x = e.clientX - r.left, y = e.clientY - r.top;
        el.style.setProperty("--mx", `${x}px`);
        el.style.setProperty("--my", `${y}px`);
        const tiltable = el.classList.contains("card") || el.hasAttribute("data-tilt");
        if (!calm && e.pointerType === "mouse" && tiltable) {
          if (active !== el) { active = el; el.classList.add("tilt3d"); }
          el.style.setProperty("--ry", `${((x / r.width - 0.5) * 9).toFixed(2)}deg`);
          el.style.setProperty("--rx", `${(-(y / r.height - 0.5) * 9).toFixed(2)}deg`);
          el.style.setProperty("--sc", "1.015");
        }
      }

      if (btn && !calm && e.pointerType === "mouse") {
        const r = btn.getBoundingClientRect();
        if (activeBtn !== btn) { activeBtn = btn; btn.classList.add("btn-3d"); }
        btn.style.setProperty("--bry", `${((e.clientX - r.left) / r.width - 0.5) * 16}deg`);
        btn.style.setProperty("--brx", `${-((e.clientY - r.top) / r.height - 0.5) * 16}deg`);
      }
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
