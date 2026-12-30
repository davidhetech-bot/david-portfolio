"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { education as e } from "@/lib/data";
import SectionHead from "./SectionHead";
import { Award, Close, Expand } from "./Icons";

export default function Education() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (ev: KeyboardEvent) => ev.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);

  const facts = [
    ["Programme", e.length],
    ["Certified on", e.date],
    ["Certificate ID", e.certId],
    ["Signed by", e.signedBy],
  ];

  return (
    <section id="education" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <SectionHead kicker="Education" title={<>Trained at <span className="grad-text">{e.school}.</span></>} sub="Structured, hands-on learning that took me from the basics to shipping real websites." />

      <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        <div className="card spot reveal p-7 sm:p-9">
          <div className="flex items-center gap-4">
            <span className="depth-3 grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-accent to-accent2 text-white"><Award width={22} height={22} /></span>
            <div>
              <h3 className="depth-2 font-display text-2xl font-bold">{e.programme}</h3>
              <div className="text-sm text-muted">{e.school}</div>
            </div>
          </div>
          <p className="mt-5 text-[15px] leading-relaxed text-muted">{e.summary}</p>
          <dl className="depth-1 mt-6 divide-y divide-line/10 border-t border-line/10">
            {facts.map(([k, v]) => (
              <div key={k} className="flex items-baseline justify-between gap-4 py-3 text-sm">
                <dt className="text-muted">{k}</dt>
                <dd className="text-right font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="cert3d reveal relative" style={{ transitionDelay: "100ms" }}>
          <span className="cert-layer cert-l1" aria-hidden="true" />
          <span className="cert-layer cert-l2" aria-hidden="true" />
          <button onClick={() => setOpen(true)} className="card spot shine group relative block w-full p-3 text-left" aria-label="View certificate full size">
            <Image src={e.image} alt={`${e.programme} certificate from ${e.school}`} width={1833} height={1055} sizes="(min-width: 1024px) 600px, 92vw" quality={75} className="depth-2 h-auto w-full rounded-xl" />
            <span className="depth-3 chip absolute bottom-6 right-6 bg-bg/85 font-mono text-[11px] backdrop-blur transition group-hover:border-accent"><Expand width={13} height={13} /> View certificate</span>
          </button>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-[80] grid place-items-center bg-black/80 p-4 backdrop-blur-sm" onClick={() => setOpen(false)} role="dialog" aria-modal="true" aria-label="Certificate">
          <button className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" aria-label="Close"><Close /></button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={e.image} alt="Certificate" className="max-h-[88vh] max-w-full rounded-lg shadow-2xl" onClick={(ev) => ev.stopPropagation()} />
        </div>
      )}
    </section>
  );
}
