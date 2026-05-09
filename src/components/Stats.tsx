import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef } from "react";

const STATS = [
  {
    value: 22,
    suffix: "%",
    label: "of dev time lost to CI triage",
    sub: "the floor is 15%, the ceiling is 30%+",
    tone: "text-white",
  },
  {
    value: 73,
    suffix: "s",
    label: "average heal time",
    sub: "detect → diagnose → fix → green",
    tone: "text-neon-green",
  },
  {
    value: 4,
    suffix: ".2×",
    label: "engineers unblocked per fix",
    sub: "author + reviewers + branch-blocked teammates",
    tone: "text-white",
  },
  {
    value: 0,
    suffix: "",
    label: "humans interrupted",
    sub: "for shallow lint, snapshot, import or env failures",
    tone: "text-white",
  },
];

export default function Stats() {
  return (
    <section
      id="why"
      className="relative z-10 mx-auto w-full max-w-7xl px-6 py-32"
    >
      <div className="mb-14 grid grid-cols-1 items-end gap-6 md:grid-cols-2">
        <div>
          <span className="kicker">The cost of red builds</span>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight md:text-6xl">
            CI shouldn't be a{" "}
            <span className="neon-text">two-hour interruption</span>.
          </h2>
        </div>
        <p className="text-sm leading-relaxed text-white/65">
          Most failures are shallow — a missing import, a snapshot drift, a
          flaky test, a typo'd env var. They don't need a senior engineer.
          They need a fast, reliable, never-tired junior. That's Stradix.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {STATS.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: i * 0.06, duration: 0.6 }}
            className="rounded-2xl border border-white/[0.08] bg-ink-900/60 p-6 backdrop-blur-xl"
          >
            <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/35">
              metric / {String(i + 1).padStart(2, "0")}
            </div>
            <div className="mt-3 flex items-baseline gap-0.5">
              <Counter value={s.value} className={`font-display text-6xl font-semibold tracking-[-0.04em] ${s.tone}`} />
              <span className={`font-display text-3xl font-semibold ${s.tone}`}>
                {s.suffix}
              </span>
            </div>
            <div className="mt-3 text-sm font-medium text-white/80">
              {s.label}
            </div>
            <div className="mt-1 text-xs text-white/45">{s.sub}</div>
          </motion.div>
        ))}
      </div>

      {/* Comparison strip */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        className="mt-12 grid grid-cols-1 overflow-hidden rounded-3xl border border-white/10 bg-ink-900/60 backdrop-blur-xl md:grid-cols-2"
      >
        <div className="border-r border-white/10 p-7">
          <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/45">
            Existing tools
          </div>
          <div className="mt-1 font-display text-2xl font-semibold">
            Dependabot · Renovate · CI dashboards
          </div>
          <ul className="mt-5 space-y-2 text-sm text-white/65">
            {[
              "Only handle dependency bumps",
              "Tell you what failed — never fix it",
              "Reviewers still get paged at 2am",
              "Open loop: human required at every step",
            ].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-neon-red" />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative bg-gradient-to-br from-neon-green/[0.06] via-transparent to-neon-cyan/[0.06] p-7">
          <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-neon-green/80">
            Stradix
          </div>
          <div className="mt-1 font-display text-2xl font-semibold">
            <span className="neon-text">Closes the entire loop.</span>
          </div>
          <ul className="mt-5 space-y-2 text-sm text-white/85">
            {[
              "Detect → Diagnose → Fix → Verify → Merge",
              "Real fixes, not symptom suppression",
              "Policy-gated auto-merge with audit trail",
              "Wakes engineers only for the deep stuff",
            ].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-neon-green" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </section>
  );
}

function Counter({ value, className }: { value: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const mv = useMotionValue(0);
  const rounded = useTransform(mv, (v) => {
    if (!Number.isFinite(value)) return "0";
    return value % 1 === 0 ? Math.round(v).toString() : v.toFixed(1);
  });

  useEffect(() => {
    if (!inView) return;
    const controls = animate(mv, value, { duration: 1.6, ease: [0.22, 1, 0.36, 1] });
    return controls.stop;
  }, [inView, mv, value]);

  return (
    <motion.span ref={ref} className={className}>
      {rounded}
    </motion.span>
  );
}
