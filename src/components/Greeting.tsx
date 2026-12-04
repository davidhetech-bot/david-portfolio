"use client";
import { useEffect, useState } from "react";
import { greetings } from "@/lib/data";

export default function Greeting() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % greetings.length), 2600);
    return () => clearInterval(t);
  }, []);
  const g = greetings[i];
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <span key={g.text} className="swap-in grad-text inline-block pb-2 font-sans text-5xl font-extrabold leading-[1.25] sm:text-6xl lg:text-7xl" style={{ perspective: 600 }}>
        {g.text},
      </span>
      <span key={g.label} className="swap-in chip font-mono !text-[11px] text-muted">
        <span className="h-1.5 w-1.5 rounded-full bg-accent" /> {g.label}
      </span>
    </div>
  );
}
