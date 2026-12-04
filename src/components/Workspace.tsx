import SectionHead from "./SectionHead";
import Laptop from "./Laptop";

export default function Workspace() {
  return (
    <section id="workspace" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHead
            kicker="My workspace"
            title={<>Where ideas <span className="grad-text">turn into code.</span></>}
            sub="This is where the prompting, reading, breaking and fixing happens. Move your cursor over the laptop and it will wake up, spin around and show what I'm working on."
          />
          <div className="reveal flex flex-wrap gap-2">
            {["Idea", "Prompt", "Refine", "Ship"].map((s) => (<span key={s} className="chip">{s}</span>))}
          </div>
        </div>
        <div className="reveal"><Laptop /></div>
      </div>
    </section>
  );
}
