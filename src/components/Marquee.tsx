import { Sparkles, Zap, GitMerge, Bot, ShieldCheck, Activity } from "lucide-react";

const items = [
  { icon: Zap, text: "AUTO-FIX" },
  { icon: GitMerge, text: "SELF-HEAL" },
  { icon: Bot, text: "AGENTIC CI" },
  { icon: ShieldCheck, text: "ZERO BROKEN BUILDS" },
  { icon: Activity, text: "90s AVG FIX TIME" },
  { icon: Sparkles, text: "GREEN BY DEFAULT" },
];

export default function Marquee() {
  const stream = [...items, ...items, ...items];
  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-gradient-to-r from-ink-950 via-ink-900 to-ink-950 py-5">
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-ink-950 to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-ink-950 to-transparent"
        aria-hidden
      />
      <div className="flex w-max animate-marquee items-center gap-12 will-change-transform">
        {stream.map((it, i) => (
          <div key={i} className="flex items-center gap-3 px-2">
            <it.icon size={16} className="text-neon-green" />
            <span className="font-display text-2xl font-semibold tracking-[0.18em] text-white/85">
              {it.text}
            </span>
            <span className="text-neon-magenta">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
}
