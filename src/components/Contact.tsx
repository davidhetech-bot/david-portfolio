"use client";
import { useState } from "react";
import { profile } from "@/lib/data";
import SectionHead from "./SectionHead";
import { ArrowUpRight, Chat, Check, Copy, Github, Linkedin, Mail } from "./Icons";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch {}
  };

  const links = [
    { label: "GitHub", value: profile.github.replace(/^https?:\/\//, ""), href: profile.github, Icon: Github, note: "Code, experiments and everything I'm building." },
    { label: "LinkedIn", value: profile.linkedin.replace(/^https?:\/\/(www\.)?/, ""), href: profile.linkedin, Icon: Linkedin, note: "Let's connect professionally." },
    ...(profile.whatsapp ? [{ label: "WhatsApp", value: "Message me", href: profile.whatsapp, Icon: Chat, note: "Quick chat about a project." }] : []),
  ];

  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <SectionHead kicker="Contact" title={<>Got an idea? <span className="grad-text">Let&apos;s make it real.</span></>} sub="Open to internships, junior roles, freelance work or a friendly chat about the web." />

      <div className="grid gap-5 md:grid-cols-2">
        <div className="card spot reveal p-7 md:row-span-2 md:p-9">
          <span className="depth-3 grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-accent to-accent2 text-white"><Mail width={22} height={22} /></span>
          <div className="label mt-6">Fastest way to reach me</div>
          <a href={`mailto:${profile.email}`} className="depth-2 mt-2 block break-all font-display text-2xl font-bold hover:text-accent sm:text-3xl">{profile.email}</a>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">Tell me a little about what you have in mind and I&apos;ll get back to you.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={`mailto:${profile.email}`} className="btn btn-primary">Send an email <ArrowUpRight width={16} height={16} /></a>
            <button onClick={copy} className="btn btn-ghost">{copied ? <><Check width={16} height={16} /> Copied</> : <><Copy width={16} height={16} /> Copy address</>}</button>
          </div>
        </div>

        {links.map(({ label, value, href, Icon, note }, i) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="card spot reveal group flex items-start gap-4 p-6" style={{ transitionDelay: `${(i + 1) * 90}ms` }}>
            <span className="depth-3 grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line/20 bg-bg/60 text-accent"><Icon width={20} height={20} /></span>
            <span className="min-w-0 flex-1">
              <span className="block font-display text-lg font-semibold">{label}</span>
              <span className="block truncate font-mono text-xs text-accent">{value}</span>
              <span className="mt-1.5 block text-sm text-muted">{note}</span>
            </span>
            <ArrowUpRight className="text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
          </a>
        ))}
      </div>
    </section>
  );
}
