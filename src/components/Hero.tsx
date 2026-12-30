import { profile, tickerWords } from "@/lib/data";
import Greeting from "./Greeting";
import IdBadge from "./IdBadge";
import Depth3D from "./Depth3D";
import Gyro from "./Gyro";
import SkillIcon from "./SkillIcon";
import { Arrow, ArrowUpRight } from "./Icons";

export default function Hero() {
  const loop = [...tickerWords, ...tickerWords];
  return (
    <section id="home" className="relative flex min-h-screen flex-col justify-between overflow-x-clip">
      <div className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-6 px-5 pb-10 pt-32 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:pt-24">
        <Depth3D max={4}>
          <div className="chip z1 mb-6 font-mono !text-[11px] uppercase tracking-widest">
            <span className="pulse-dot h-2 w-2 rounded-full bg-accent" /> {profile.status}
          </div>

          <div className="z3"><Greeting /></div>

          <h1 className="z2 mt-3 font-display text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl lg:text-[2.7rem]">
            I&apos;m {profile.fullName}.
          </h1>
          <p className="z2 mt-4 font-display text-xl font-semibold text-accent sm:text-2xl">
            {profile.role} <span className="text-text/80">{profile.sub}</span>
          </p>
          <p className="z1 mt-5 max-w-xl text-[15px] leading-relaxed text-muted">{profile.intro}</p>

          <div className="z3 mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn btn-primary">Explore projects <Arrow width={16} height={16} /></a>
            <a href="#contact" className="btn btn-ghost">Let&apos;s connect <ArrowUpRight width={16} height={16} /></a>
          </div>
        </Depth3D>

        <div className="relative">
          <Gyro size={400} className="absolute inset-0 grid place-items-center" />
          <IdBadge />
        </div>
      </div>

      <div className="marquee relative overflow-hidden border-y border-line/10 bg-surface/40 py-4 backdrop-blur-sm" aria-hidden="true">
        <div className="marquee-track">
          {loop.map((w, i) => (
            <span key={i} className="mx-4 inline-flex items-center gap-2.5 whitespace-nowrap font-mono text-xs uppercase tracking-[0.18em] text-muted">
              <SkillIcon name={w} size={20} /> {w}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
