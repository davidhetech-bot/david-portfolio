"use client";
import { useEffect, useRef, useState } from "react";
import { projects } from "@/lib/data";
import SectionHead from "./SectionHead";
import { ArrowUpRight, Desktop, Phone } from "./Icons";

type Project = (typeof projects)[number];

function Preview({ url, title }: { url: string; title: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  const [live, setLive] = useState(false); // iframe only becomes clickable on demand
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = box.current!;
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const fw = device === "desktop" ? 1280 : 390;
  const fh = device === "desktop" ? 800 : 780;
  const scale = size.w ? (device === "desktop" ? size.w / fw : Math.min(size.h / fh, size.w / fw)) : 0;
  const host = url.replace(/^https?:\/\//, "").replace(/\/$/, "");

  return (
    <div className="overflow-hidden rounded-2xl border border-line/20 bg-bg/80 shadow-[0_30px_80px_-30px_rgb(var(--accent)/0.5)]">
      <div className="flex items-center gap-3 border-b border-line/15 bg-surface px-4 py-2.5">
        <div className="flex gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" /><i className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" /><i className="h-2.5 w-2.5 rounded-full bg-[#28c840]" /></div>
        <div className="min-w-0 flex-1 truncate rounded-full bg-bg/70 px-3 py-1 text-center font-mono text-[11px] text-muted">{host}</div>
        <div className="flex gap-1">
          {([["desktop", Desktop], ["mobile", Phone]] as const).map(([d, Ico]) => (
            <button key={d} onClick={() => setDevice(d)} aria-label={`${d} preview`} className={`grid h-7 w-7 place-items-center rounded-full transition ${device === d ? "bg-accent/20 text-accent" : "text-muted hover:text-text"}`}>
              <Ico width={14} height={14} />
            </button>
          ))}
        </div>
      </div>

      <div ref={box} className="shimmer relative aspect-[16/10] w-full overflow-hidden">
        {scale > 0 && (
          <iframe
            src={url}
            title={`${title} live preview`}
            loading="lazy"
            onLoad={() => setLoaded(true)}
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            className="absolute top-0 border-0 bg-white"
            style={{
              width: fw, height: fh,
              transform: `scale(${scale})`, transformOrigin: "top left",
              left: device === "desktop" ? 0 : (size.w - fw * scale) / 2,
              pointerEvents: live ? "auto" : "none",
              opacity: loaded ? 1 : 0, transition: "opacity .5s",
            }}
          />
        )}
        {!live && (
          <button onClick={() => setLive(true)} className="group absolute inset-0 grid place-items-center bg-transparent" aria-label="Interact with the live preview">
            <span className="chip translate-y-2 border-accent/40 bg-bg/80 font-mono text-[11px] opacity-0 backdrop-blur transition group-hover:translate-y-0 group-hover:opacity-100">Click to interact</span>
          </button>
        )}
      </div>
    </div>
  );
}

function ProjectCard({ p, flip }: { p: Project; flip: boolean }) {
  return (
    <article className="reveal grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-14 [&>*]:min-w-0">
      <div className={flip ? "lg:order-2" : ""}>
        <div className="font-mono text-xs text-accent2">{p.index} / {String(projects.length).padStart(2, "0")}</div>
        <div className="label mt-3">{p.kicker}</div>
        <h3 className="mt-2 font-display text-3xl font-bold sm:text-4xl">{p.title}</h3>
        <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted">{p.blurb}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {p.tags.map((t) => (<li key={t} className="chip">{t}</li>))}
        </ul>
        <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-7">Open live site <ArrowUpRight width={16} height={16} /></a>
        <p className="mt-3 text-xs text-muted">Preview blank? Some browsers block embeds, so use the button above.</p>
      </div>
      <div className={flip ? "lg:order-1" : ""}><Preview url={p.url} title={p.title} /></div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <SectionHead
        kicker="Selected work"
        title={<>Things I&apos;ve <span className="grad-text">built.</span></>}
        sub="Real projects, live on the web. Flip between desktop and mobile in each preview, or click it to use the site right here."
      />
      <div className="space-y-24">
        {projects.map((p, i) => (<ProjectCard key={p.id} p={p} flip={i % 2 === 1} />))}
      </div>
    </section>
  );
}
