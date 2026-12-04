"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

/** Square photo area for the badge. Slides between photos when there is more than one. */
export default function BadgeSlides({ photos, alt }: { photos: string[]; alt: string }) {
  const [i, setI] = useState(0);
  const n = photos.length;

  useEffect(() => {
    if (n < 2) return;
    const t = setInterval(() => setI((v) => (v + 1) % n), 3200);
    return () => clearInterval(t);
  }, [n]);

  return (
    <div className="relative h-full w-full overflow-hidden">
      {photos.map((src, k) => {
        const pos = (k - i + n) % n;
        const x = pos === 0 ? 0 : pos === n - 1 ? -100 : 100;
        const jump = n > 2 && pos === n - 2; // off-screen hop from left to right: no animation
        return (
          <Image
            key={src}
            src={src}
            alt={k === i ? alt : ""}
            fill
            sizes="170px"
            quality={70}
            priority={k === 0}
            draggable={false}
            className="object-cover object-[50%_22%]"
            style={{ transform: `translateX(${x}%)`, transition: jump ? "none" : "transform 0.7s cubic-bezier(.2,.7,.2,1)" }}
          />
        );
      })}
      {n > 1 && (
        <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-1.5">
          {photos.map((_, k) => (
            <i key={k} className={`h-1.5 rounded-full transition-all ${k === i ? "w-4 bg-white" : "w-1.5 bg-white/50"}`} />
          ))}
        </div>
      )}
    </div>
  );
}
