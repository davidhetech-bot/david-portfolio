import { skillGroups, tickerWords } from "@/lib/data";
import SectionHead from "./SectionHead";
import SkillIcon from "./SkillIcon";
import TechOrbit from "./TechOrbit";

function Row({ words, rev, slow }: { words: string[]; rev?: boolean; slow?: boolean }) {
  const loop = [...words, ...words, ...words, ...words];
  return (
    <div className="marquee overflow-hidden py-1.5" aria-hidden="true">
      <div className={`marquee-track ${rev ? "rev" : ""} ${slow ? "slow" : ""}`}>
        {loop.map((w, i) => (
          <span key={i} className="chip mx-1.5 whitespace-nowrap !py-2 !pl-2.5">
            <SkillIcon name={w} size={20} /> {w}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  const half = Math.ceil(tickerWords.length / 2);
  return (
    <section id="skills" className="py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHead kicker="Skills" title={<>My toolbox, <span className="grad-text">always growing.</span></>} sub="The languages, frameworks and habits I use to design, build and ship." />
      </div>

      <div className="reveal mb-14 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <Row words={tickerWords.slice(0, half)} />
        <Row words={tickerWords.slice(half)} rev slow />
      </div>

      <div className="reveal mx-auto mb-14 max-w-6xl px-5 sm:px-8">
        <TechOrbit />
        <p className="-mt-2 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-muted">Hover to pause</p>
      </div>

      <div className="mx-auto grid max-w-6xl gap-5 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
        {skillGroups.map((g, i) => (
          <div key={g.title} className="card spot reveal p-6" style={{ transitionDelay: `${i * 80}ms` }}>
            <div className="label depth-1">{g.title}</div>
            <ul className="mt-4 space-y-3">
              {g.items.map((it) => (
                <li key={it} className="flex items-center gap-3 text-[15px]">
                  <span className="depth-2 grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-bg/60 ring-1 ring-line/15">
                    <SkillIcon name={it} size={22} />
                  </span>
                  {it}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
