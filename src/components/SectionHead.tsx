export default function SectionHead({ kicker, title, sub }: { kicker: string; title: React.ReactNode; sub?: string }) {
  return (
    <div className="reveal mb-12 max-w-2xl">
      <div className="label mb-3">{kicker}</div>
      <h2 className="font-display text-3xl font-bold leading-tight tracking-tight sm:text-5xl">{title}</h2>
      {sub && <p className="mt-4 text-[15px] leading-relaxed text-muted">{sub}</p>}
    </div>
  );
}
