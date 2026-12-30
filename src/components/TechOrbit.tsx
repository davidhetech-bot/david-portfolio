import SkillIcon from "./SkillIcon";

const STACK = ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS", "GitHub"];

/** A ring of tech logos that rotates in real 3D. Each logo counter-rotates so it always faces the viewer. */
export default function TechOrbit() {
  return (
    <div className="orbit-scene" role="img" aria-label="A rotating ring of the technologies I use: HTML, CSS, JavaScript, TypeScript, React, Next.js, Tailwind CSS and GitHub">
      <div className="orbit">
        <div className="orbit-core font-display">DO</div>
        <div className="orbit-ring">
          {STACK.map((name, i) => (
            <div key={name} className="orbit-tile" style={{ ["--a" as string]: `${(360 / STACK.length) * i}deg` }}>
              <SkillIcon name={name} size={34} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
