"use client";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/lib/data";
import SkillIcon from "./SkillIcon";

const W = 520;   // laptop width
const D = 310;   // base depth / lid height
const CODE = `const david = {
  role: "Front-end Developer",
  mode: "Vibe Coder Student",
  school: "TS Academy",
  stack: ["React", "Next.js", "Tailwind"],
  shipping: true,
};

david.build("something people love");`;

const BARS = [
  { name: "React", v: 78 },
  { name: "Next.js", v: 70 },
  { name: "TypeScript", v: 58 },
];

function colorize(line: string) {
  return line.split(/("[^"]*"?|\b(?:const|true)\b|\/\/.*)/g).map((p, i) => {
    if (!p) return null;
    if (p.startsWith('"')) return <span key={i} style={{ color: "#7ee0b0" }}>{p}</span>;
    if (p === "const" || p === "true") return <span key={i} style={{ color: "#c4a1ff" }}>{p}</span>;
    if (p.startsWith("//")) return <span key={i} style={{ color: "#6b7390" }}>{p}</span>;
    return <span key={i}>{p}</span>;
  });
}

export default function Laptop() {
  const box = useRef<HTMLDivElement>(null);
  const pType = useRef("mouse");
  const [open, setOpen] = useState(false);
  const [turns, setTurns] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [px, setPx] = useState(0);
  const [typed, setTyped] = useState(0);
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  // type the code only while the lid is open
  useEffect(() => {
    if (!open) { setTyped(0); return; }
    let id: ReturnType<typeof setInterval>;
    const start = setTimeout(() => {
      id = setInterval(() => setTyped((t) => (t >= CODE.length ? t : t + 2)), 26);
    }, reduce ? 0 : 900);
    return () => { clearTimeout(start); clearInterval(id); };
  }, [open, reduce]);

  const openIt = () => {
    if (open) return;
    setOpen(true);
    if (!reduce) {
      setTurns((t) => t + 1);
      setSpinning(true);
      setTimeout(() => setSpinning(false), 1300);
    }
  };
  const closeIt = () => { setOpen(false); setPx(0); };

  const rotY = turns * 360 + (spinning || !open ? 0 : px * 22);
  const lidAngle = open ? 14 : -90;
  const text = CODE.slice(0, typed);
  const lines = text.split("\n");

  return (
    <div
      ref={box}
      role="button"
      tabIndex={0}
      aria-pressed={open}
      aria-label="Interactive laptop. Hover or tap to open it."
      className="relative mx-auto h-[380px] w-full max-w-[560px] cursor-pointer select-none outline-none sm:h-[520px]"
      style={{ perspective: 1700 }}
      onPointerDown={(e) => { pType.current = e.pointerType; }}
      onPointerEnter={(e) => { pType.current = e.pointerType; if (e.pointerType === "mouse") openIt(); }}
      onPointerLeave={(e) => { if (e.pointerType === "mouse") closeIt(); }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || !box.current) return;
        const r = box.current.getBoundingClientRect();
        setPx(((e.clientX - r.left) / r.width - 0.5) * 2);
      }}
      onClick={() => { if (pType.current !== "mouse") (open ? closeIt() : openIt()); }}
      onFocus={openIt}
      onBlur={closeIt}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open ? closeIt() : openIt(); } }}
    >
      <style>{`
        .lp-keys{background-color:#10141f;background-image:linear-gradient(to right,#b3bacb 2px,transparent 2px),linear-gradient(to bottom,#b3bacb 2px,transparent 2px);background-size:29px 25px;transition:background-color .6s ease .5s,box-shadow .6s ease .5s}
        .lp-open .lp-keys{background-color:#1a2250;box-shadow:inset 0 0 30px rgb(var(--accent)/.55)}
        .lp-cur{display:inline-block;width:6px;height:11px;margin-left:1px;vertical-align:-2px;background:#7aa2ff;animation:lpBlink 1s steps(1) infinite}
        @keyframes lpBlink{50%{opacity:0}}
        .lp-bar{transition:width 1.1s cubic-bezier(.2,.8,.2,1)}
        .lp-holo{position:absolute;transform-style:preserve-3d;pointer-events:none}
        .lp-holo-in{display:flex;align-items:center;gap:8px;padding:9px 16px;border-radius:14px;white-space:nowrap;font:600 15px ui-monospace,SFMono-Regular,monospace;color:#e8edff;background:rgba(20,28,70,.6);border:1px solid rgb(var(--accent)/.7);box-shadow:0 0 26px rgb(var(--accent)/.5),inset 0 0 14px rgb(var(--accent)/.25);backdrop-filter:blur(4px);animation:lpHolo 4.5s ease-in-out infinite}
        @keyframes lpHolo{0%,100%{transform:translateY(0) rotateY(-16deg)}50%{transform:translateY(-14px) rotateY(16deg)}}
      `}</style>

      <div className="absolute inset-0 origin-center scale-[0.6] sm:scale-100">
        <div
          className={open ? "lp-open" : ""}
          style={{
            position: "absolute", left: "50%", top: "74%", width: W, height: 0, marginLeft: -W / 2,
            transformStyle: "preserve-3d",
            transform: `rotateX(-17deg) rotateY(${rotY}deg)`,
            transition: spinning ? "transform 1.25s cubic-bezier(.45,0,.2,1)" : "transform .3s ease-out",
          }}
        >
          {/* ground shadow */}
          <div style={{
            position: "absolute", left: -30, top: -(D + 60) / 2 + 22, width: W + 60, height: D + 60,
            transform: "rotateX(90deg)", borderRadius: "50%", background: "rgba(0,0,0,.55)", filter: "blur(22px)",
            opacity: open ? 0.5 : 0.75, transition: "opacity .6s",
          }} />

          {/* base: top */}
          <div style={{
            position: "absolute", left: 0, top: -D / 2, width: W, height: D, transform: "rotateX(90deg)",
            borderRadius: 14, background: "linear-gradient(160deg,#dfe4ef,#aab2c6)",
            boxShadow: "inset 0 0 0 1px rgba(255,255,255,.5)",
          }}>
            <div className="lp-keys" style={{ position: "absolute", left: 34, right: 34, top: 28, height: 150, borderRadius: 6 }} />
            <div style={{
              position: "absolute", left: "50%", marginLeft: -62, bottom: 26, width: 124, height: 70, borderRadius: 8,
              background: "linear-gradient(160deg,#c3c9d8,#a3abc0)", boxShadow: "inset 0 0 0 1px rgba(0,0,0,.12)",
            }} />
            {/* screen light on the keys */}
            <div style={{
              position: "absolute", inset: 0, borderRadius: 14, pointerEvents: "none",
              background: "radial-gradient(ellipse at 50% 0%,rgb(var(--accent)/.45),transparent 62%)",
              opacity: open ? 1 : 0, transition: "opacity .8s ease .5s",
            }} />
          </div>
          {/* base: front + sides */}
          <div style={{ position: "absolute", left: 0, top: 0, width: W, height: 12, transform: `translateZ(${D / 2}px)`, background: "linear-gradient(#9aa2b8,#7b839a)", borderRadius: "0 0 14px 14px" }}>
            <div style={{ position: "absolute", left: "50%", marginLeft: -50, top: 0, width: 100, height: 4, borderRadius: "0 0 8px 8px", background: "#6c7389" }} />
          </div>
          <div style={{ position: "absolute", left: -D / 2, top: 0, width: D, height: 12, transform: "rotateY(-90deg)", background: "#8a92a8" }} />
          <div style={{ position: "absolute", left: W - D / 2, top: 0, width: D, height: 12, transform: "rotateY(90deg)", background: "#8a92a8" }} />

          {/* floating holograms: they appear above the deck when the lid is open */}
          {[{ t: "React", x: -40, y: -70, z: 90, d: 0 }, { t: "Next.js", x: 450, y: -175, z: 70, d: 0.7 }, { t: "Tailwind CSS", x: 190, y: -345, z: -10, d: 1.3 }].map((h) => (
            <div key={h.t} className="lp-holo" style={{ left: h.x, top: h.y, transform: `translateZ(${h.z}px)`, opacity: open ? 1 : 0, transition: `opacity .6s ease ${open ? 1.2 : 0}s` }}>
              <div className="lp-holo-in" style={{ animationDelay: `${h.d}s` }}><SkillIcon name={h.t} size={18} /> {h.t}</div>
            </div>
          ))}

          {/* lid */}
          <div style={{
            position: "absolute", left: 0, top: -D - 1, width: W, height: D, transformOrigin: "50% 100%",
            transformStyle: "preserve-3d",
            transform: `translateZ(${-D / 2}px) rotateX(${lidAngle}deg)`,
            transition: open ? "transform 1s cubic-bezier(.3,1.25,.5,1) .35s" : "transform .6s ease-in-out",
          }}>
            {/* outer cover */}
            <div style={{
              position: "absolute", inset: 0, borderRadius: 14, backfaceVisibility: "hidden",
              transform: "rotateY(180deg) translateZ(1px)", background: "linear-gradient(160deg,#e3e8f2,#a9b1c6)",
              display: "grid", placeItems: "center",
            }}>
              <div style={{
                width: 74, height: 74, borderRadius: "50%", display: "grid", placeItems: "center",
                fontFamily: "var(--font-display), system-ui", fontWeight: 700, fontSize: 38, color: "#fff", transform: "scaleX(-1)",
                background: "linear-gradient(135deg,rgb(var(--accent)),rgb(var(--accent2)))",
                boxShadow: "0 0 34px rgb(var(--accent)/.6)",
              }}>D</div>
            </div>

            {/* screen */}
            <div style={{
              position: "absolute", inset: 0, borderRadius: 14, backfaceVisibility: "hidden", transform: "translateZ(1px)",
              background: "#0a0c14", padding: 10, boxShadow: open ? "0 0 70px rgb(var(--accent)/.45)" : "none", transition: "box-shadow .8s ease .6s",
            }}>
              <div style={{
                position: "relative", height: "100%", borderRadius: 7, overflow: "hidden", color: "#cdd5f0",
                background: "linear-gradient(160deg,#0f1530,#0b0e1d 60%,#151034)", display: "flex", flexDirection: "column",
                opacity: open ? 1 : 0, transition: "opacity .5s ease .75s",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "7px 10px", borderBottom: "1px solid rgba(255,255,255,.08)", fontSize: 10, color: "#8d96b8" }}>
                  <i style={{ width: 8, height: 8, borderRadius: 8, background: "#ff6b6b" }} />
                  <i style={{ width: 8, height: 8, borderRadius: 8, background: "#ffd166" }} />
                  <i style={{ width: 8, height: 8, borderRadius: 8, background: "#4ade80" }} />
                  <span style={{ marginLeft: 8, fontFamily: "ui-monospace,monospace" }}>david-portfolio ~ welcome.ts</span>
                </div>

                <div style={{ display: "flex", flex: 1, minHeight: 0 }}>
                  <pre style={{ flex: "1 1 58%", margin: 0, padding: "12px 12px", fontSize: 10.5, lineHeight: 1.65, fontFamily: "ui-monospace,SFMono-Regular,monospace", whiteSpace: "pre-wrap", overflow: "hidden" }}>
                    {lines.map((l, i) => (
                      <div key={i}>
                        <span style={{ color: "#4a5275", display: "inline-block", width: 16 }}>{i + 1}</span>
                        {colorize(l)}
                        {i === lines.length - 1 && <span className="lp-cur" />}
                      </div>
                    ))}
                  </pre>

                  <div style={{ flex: "1 1 42%", borderLeft: "1px solid rgba(255,255,255,.08)", padding: 12, display: "flex", flexDirection: "column", gap: 9, fontSize: 10 }}>
                    <div style={{ color: "#8d96b8", letterSpacing: ".12em", fontSize: 9 }}>NOW SHIPPING</div>
                    {["100L Suggestion Box", "PENTARCH"].map((p) => (
                      <div key={p} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 8px", borderRadius: 6, background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.07)" }}>
                        <span>{p}</span>
                        <span style={{ color: "#4ade80", fontSize: 9 }}>● live</span>
                      </div>
                    ))}
                    <div style={{ color: "#8d96b8", letterSpacing: ".12em", fontSize: 9, marginTop: 4 }}>LEARNING</div>
                    {BARS.map((b, i) => (
                      <div key={b.name}>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}><span>{b.name}</span><span style={{ color: "#8d96b8" }}>{b.v}%</span></div>
                        <div style={{ height: 4, borderRadius: 4, background: "rgba(255,255,255,.08)" }}>
                          <div className="lp-bar" style={{ height: "100%", borderRadius: 4, width: open ? `${b.v}%` : "0%", transitionDelay: `${1.1 + i * 0.12}s`, background: "linear-gradient(90deg,rgb(var(--accent)),rgb(var(--accent2)))" }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", padding: "5px 10px", fontSize: 9, background: "rgb(var(--accent)/.85)", color: "#fff", fontFamily: "ui-monospace,monospace" }}>
                  <span>● {profile.status}</span>
                  <span>Next.js · TypeScript · UTF-8</span>
                </div>
              </div>
              {/* camera */}
              <div style={{ position: "absolute", top: 3, left: "50%", marginLeft: -2, width: 4, height: 4, borderRadius: 4, background: "#1d2236" }} />
            </div>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 text-center font-mono text-[11px] tracking-wider text-muted">
        {open ? "● Open for business" : "Hover to open · tap on mobile"}
      </div>
    </div>
  );
}
