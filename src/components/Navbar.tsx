"use client";
import { useEffect, useRef, useState } from "react";
import { nav, profile } from "@/lib/data";
import ThemeToggle from "./ThemeToggle";
import { Menu, Close } from "./Icons";

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [pill, setPill] = useState({ left: 0, width: 0, ready: false });
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const ids = nav.map((n) => n.id);
    const onScroll = () => {
      const y = window.scrollY + window.innerHeight * 0.35;
      let cur = "home";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) cur = id;
      }
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const place = () => {
      const li = listRef.current?.querySelector<HTMLElement>(`[data-id="${active}"]`);
      if (li) setPill({ left: li.offsetLeft, width: li.offsetWidth, ready: true });
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [active]);

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-6">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 rounded-full border border-line/15 bg-bg/70 py-2 pl-4 pr-2 shadow-[0_10px_40px_-18px_rgb(var(--accent)/0.5)] backdrop-blur-xl">
        <a href="#home" className="flex items-center gap-2.5" aria-label="Home">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-accent to-accent2 font-display text-sm font-bold text-white">D</span>
          <span className="hidden leading-tight sm:block">
            <span className="block font-display text-sm font-semibold">{profile.shortName}</span>
            <span className="block font-mono text-[10px] text-muted">front-end // 2026</span>
          </span>
        </a>

        <nav className="hidden md:block" aria-label="Primary">
          <ul ref={listRef} className="relative flex items-center">
            <span
              className="absolute inset-y-0 rounded-full bg-accent/15 ring-1 ring-accent/30 transition-all duration-300"
              style={{ left: pill.left, width: pill.width, opacity: pill.ready ? 1 : 0 }}
            />
            {nav.map((n) => (
              <li key={n.id} data-id={n.id} className="relative">
                <a href={`#${n.id}`} className={`block px-3.5 py-1.5 text-[13px] transition-colors ${active === n.id ? "text-text" : "text-muted hover:text-text"}`}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a href="#contact" className="btn btn-primary !px-4 !py-2 !text-[13px]">Let&apos;s talk</a>
          <button className="grid h-9 w-9 place-items-center rounded-full border border-line/20 md:hidden" onClick={() => setOpen((o) => !o)} aria-label="Menu">
            {open ? <Close width={16} height={16} /> : <Menu width={16} height={16} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="mx-auto mt-2 max-w-5xl rounded-3xl border border-line/15 bg-bg/90 p-3 backdrop-blur-xl md:hidden">
          {nav.map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)} className={`block rounded-2xl px-4 py-3 text-sm ${active === n.id ? "bg-accent/15 text-text" : "text-muted"}`}>
              {n.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
