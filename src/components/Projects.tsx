"use client";
import Image from "next/image";
import { useState } from "react";
import { projects } from "@/lib/data";
import { shots } from "@/lib/shots";
import SectionHead from "./SectionHead";
import { ArrowUpRight } from "./Icons";

type Project = (typeof projects)[number];

function Preview({ p }: { p: Project }) {
  const [failed, setFailed] = useState(false);
  const src = shots[p.id];
  const host = p.url.replace(/^https?:\/\//, "").replace(/\/$/, "");

  return (
    <a
      href={p.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${p.title} live site`}
      data-tilt
      className="group block overflow-hidden rounded-2xl border border-line/20 bg-bg/80 shadow-[0_30px_80px_-30px_rgb(var(--accent)/0.5)] transition-transform duration-300 hover:-translate-y-1"
    >
      <div className="flex items-center gap-3 border-b border-line/15 bg-surface px-4 py-2.5">
        <div className="flex gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" /><i className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" /><i className="h-2.5 w-2.5 rounded-full bg-[#28c840]" /></div>
        <div className="min-w-0 flex-1 truncate rounded-full bg-bg/70 px-3 py-1 text-center font-mono text-[11px] text-muted">{host}</div>
        <ArrowUpRight width={15} height={15} className="text-muted transition group-hover:text-accent" />
      </div>

      <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface">
        {src && !failed ? (
          <Image
            src={src}
            alt={`${p.title} website preview`}
            fill
            sizes="(min-width: 1024px) 560px, 92vw"
            quality={75}
            onError={() => setFailed(true)}
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-accent/20 via-surface to-accent2/25 p-6 text-center">
            <div>
              <div className="font-display text-3xl font-bold">{p.title}</div>
              <div className="mt-2 font-mono text-xs text-muted">{host}</div>
            </div>
          </div>
        )}
        <span className="chip absolute bottom-3 right-3 bg-bg/85 font-mono !text-[11px] opacity-0 backdrop-blur transition group-hover:opacity-100">
          Visit live site <ArrowUpRight width={13} height={13} />
        </span>
      </div>
    </a>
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
      </div>
      <div className={flip ? "lg:order-1" : ""}><Preview p={p} /></div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <SectionHead
        kicker="Selected work"
        title={<>Things I&apos;ve <span className="grad-text">built.</span></>}
        sub="Real projects, live on the web. Click any preview to open the full site."
      />
      <div className="space-y-24">
        {projects.map((p, i) => (<ProjectCard key={p.id} p={p} flip={i % 2 === 1} />))}
      </div>
    </section>
  );
}
