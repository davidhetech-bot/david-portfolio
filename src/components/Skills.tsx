import { skillGroups, tickerWords } from "@/lib/data";
import SectionHead from "./SectionHead";

function Row({ words, rev, slow }: { words: string[]; rev?: boolean; slow?: boolean }) {
  const loop = [...words, ...words, ...words, ...words];
  return (
    <div className="marquee overflow-hidden py-1.5" aria-hidden="true">
      <div className={`marquee-track ${rev ? "rev" : ""} ${slow ? "slow" : ""}`}>
        {loop.map((w, i) => (<span key={i} className="chip mx-1.5 whitespace-nowrap">{w}</span>))}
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

      <div className="mx-auto grid max-w-6xl gap-5 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
        {skillGroups.map((g, i) => (
          <div key={g.title} className="card spot reveal p-6" style={{ transitionDelay: `${i * 80}ms` }}>
            <div className="label">{g.title}</div>
            <ul className="mt-4 space-y-2.5">
              {g.items.map((it) => (
                <li key={it} className="flex items-center gap-2.5 text-[15px]">
                  <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-br from-accent to-accent2" /> {it}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
