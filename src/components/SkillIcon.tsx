"use client";
import { useState } from "react";

const CDN = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons";

// mono = the logo is black, so it is flipped to white in dark theme
const LOGOS: Record<string, { slug: string; mono?: boolean }> = {
  HTML: { slug: "html5" },
  HTML5: { slug: "html5" },
  CSS: { slug: "css3" },
  CSS3: { slug: "css3" },
  JavaScript: { slug: "javascript" },
  React: { slug: "react" },
  "Next.js": { slug: "nextjs", mono: true },
  "Tailwind CSS": { slug: "tailwindcss" },
  TypeScript: { slug: "typescript" },
  Git: { slug: "git" },
  GitHub: { slug: "github", mono: true },
  "Git & GitHub": { slug: "github", mono: true },
  Vercel: { slug: "vercel", mono: true },
  "VS Code": { slug: "vscode" },
};

const GLYPHS: Record<string, string> = {
  "AI-assisted coding": "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.200L22 19l-2.200.8L19 22l-.8-2.200L16 19l2.200-.8z",
  "UI polish": "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z",
  Prompting: "M21 12a8 8 0 0 1-11.8 7L3 21l2-5.6A8 8 0 1 1 21 12z",
  "Responsive design": "M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM11 18h2",
  Debugging: "M8 2l1.9 1.9M16 2l-1.9 1.9M9 7h6a3 3 0 0 1 3 3v4a6 6 0 0 1-12 0v-4a3 3 0 0 1 3-3zM12 20v-9M3 13h3M18 13h3M3 7l3 2M21 7l-3 2",
};

function Glyph({ name, size }: { name: string; size: number }) {
  const d = GLYPHS[name] ?? "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z";
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="text-accent" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

export default function SkillIcon({ name, size = 20 }: { name: string; size?: number }) {
  const [failed, setFailed] = useState(false);
  const logo = LOGOS[name];
  if (!logo || failed) return <Glyph name={name} size={size} />;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`${CDN}/${logo.slug}/${logo.slug}-original.svg`}
      alt=""
      width={size}
      height={size}
      loading="lazy"
      draggable={false}
      onError={() => setFailed(true)}
      className={logo.mono ? "[[data-theme=dark]_&]:invert" : ""}
      style={{ width: size, height: size }}
    />
  );
}
