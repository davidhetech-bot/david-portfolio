"use client";
import { footerLine, greetings, nav, profile } from "@/lib/data";
import { ArrowUp } from "./Icons";

export default function Footer() {
  const loop = [...greetings, ...greetings, ...greetings, ...greetings];
  return (
    <footer className="relative mt-10 overflow-hidden border-t border-line/10">
      <div className="pointer-events-none absolute inset-x-0 -top-40 h-80 bg-[radial-gradient(ellipse_at_center,rgb(var(--accent)/0.18),transparent_65%)]" />

      <div className="relative mx-auto max-w-6xl px-5 pb-10 pt-20 sm:px-8">
        <h2 className="max-w-4xl font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
          {footerLine.replace("people love.", "")}<span className="grad-text">people love.</span>
        </h2>
        <a href="#contact" className="btn btn-primary mt-9">Say hello →</a>

        <div className="mt-16 grid gap-10 border-t border-line/10 pt-10 sm:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="font-display text-lg font-semibold">{profile.fullName}</div>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">Front-end developer & vibe coder student, turning ideas into polished, responsive web experiences.</p>
          </div>
          <nav aria-label="Footer navigation">
            <div className="label mb-3">Explore</div>
            <ul className="space-y-2 text-sm text-muted">
              {nav.map((n) => (<li key={n.id}><a href={`#${n.id}`} className="hover:text-accent">{n.label}</a></li>))}
            </ul>
          </nav>
          <div>
            <div className="label mb-3">Elsewhere</div>
            <ul className="space-y-2 text-sm text-muted">
              <li><a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-accent">GitHub</a></li>
              <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-accent">LinkedIn</a></li>
              <li><a href={`mailto:${profile.email}`} className="hover:text-accent">Email</a></li>
            </ul>
          </div>
        </div>

        <div className="marquee mt-12 overflow-hidden border-y border-line/10 py-3" aria-hidden="true">
          <div className="marquee-track slow">
            {loop.map((g, i) => (
              <span key={i} className="mx-5 inline-flex items-center gap-3 whitespace-nowrap font-display text-lg text-muted/70">
                {g.text} <span className="text-accent2">✦</span>
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-muted">
          <span>© {new Date().getFullYear()} {profile.fullName}. Designed &amp; coded with curiosity.</span>
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="chip hover:border-accent hover:text-accent">
            Back to top <ArrowUp width={14} height={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
