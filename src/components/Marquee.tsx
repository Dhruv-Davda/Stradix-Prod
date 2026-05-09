const items = [
  "AUTO-FIX",
  "SELF-HEAL",
  "AGENTIC CI",
  "ZERO BROKEN BUILDS",
  "90s AVG FIX TIME",
  "GREEN BY DEFAULT",
  "ROOT-CAUSE AWARE",
  "AUDIT-TRAILED",
];

export default function Marquee() {
  const stream = [...items, ...items, ...items];
  return (
    <div className="relative overflow-hidden border-y border-white/[0.06] bg-ink-950/80 py-5">
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-ink-950 to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-ink-950 to-transparent"
        aria-hidden
      />
      <div className="flex w-max animate-marquee items-center gap-10 will-change-transform">
        {stream.map((it, i) => (
          <div key={i} className="flex items-center gap-10 px-2">
            <span className="font-display text-2xl font-medium tracking-[0.18em] text-white/55">
              {it}
            </span>
            <span className="text-white/15">/</span>
          </div>
        ))}
      </div>
    </div>
  );
}
