import { profile, stats, workflow } from "@/lib/data";
import SectionHead from "./SectionHead";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <SectionHead
        kicker="About me"
        title={<>Curious by nature, <span className="grad-text">building in public.</span></>}
      />

      <div className="grid gap-5 lg:grid-cols-[1.3fr_0.7fr]">
        <div className="card spot reveal p-7 sm:p-9">
          <p className="text-[15px] leading-[1.8] text-muted">
            Hi, I&apos;m <span className="font-semibold text-text">{profile.fullName}</span>, a front-end developer and vibe coder student.
            I care about interfaces that feel fast, look sharp on any screen and are easy to use.
          </p>
          <p className="mt-4 text-[15px] leading-[1.8] text-muted">
            I learn by shipping. After finishing my Frontend Development programme at <span className="text-text">TS Academy</span>, I started
            building real tools such as a class suggestion box and a brand website for a media group, and put them online for anyone to try.
          </p>
          <p className="mt-4 text-[15px] leading-[1.8] text-muted">
            My approach is simple: let AI speed up the first draft, then slow down and understand the code properly. That way I move
            quickly <em>and</em> keep growing as a developer.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-3 lg:grid-cols-1">
          {stats.map((s, i) => (
            <div key={s.label} className="card spot reveal p-6" style={{ transitionDelay: `${i * 90}ms` }}>
              <div className="depth-2 grad-text font-display text-4xl font-bold">{s.value}</div>
              <div className="depth-1 mt-1 text-sm text-muted">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="reveal mt-16">
        <div className="label mb-5">How I build</div>
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {workflow.map((w, i) => (
            <li key={w.step} className="card spot relative p-6" style={{ transitionDelay: `${i * 80}ms` }}>
              <span className="depth-2 inline-block font-mono text-xs text-accent2">{w.step}</span>
              <h3 className="depth-1 mt-3 font-display text-xl font-semibold">{w.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{w.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
