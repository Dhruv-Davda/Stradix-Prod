import { motion } from "framer-motion";
import {
  Radar,
  ScanSearch,
  Wrench,
  ShieldCheck,
  GitMerge,
} from "lucide-react";

const STEPS = [
  {
    n: "01",
    title: "Detect",
    icon: Radar,
    body: "A GitHub App listens to check_run.completed and workflow_run.completed. The instant CI fails, Stradix wakes up.",
    bullets: ["Webhook in <1s", "Filters flaky vs. real fails", "Skips known noise"],
  },
  {
    n: "02",
    title: "Diagnose",
    icon: ScanSearch,
    body: "Pulls failing job logs, parses stack traces, builds a code-graph with tree-sitter / LSP, locates the relevant files.",
    bullets: ["Stack-trace parsing", "Code-graph slicing", "Recent-diff context"],
  },
  {
    n: "03",
    title: "Fix",
    icon: Wrench,
    body: "Claude proposes a minimal patch. A critic-pass rejects fixes that suppress symptoms — no deleted tests, no widened catches.",
    bullets: ["Unified-diff output", "Critic-pass review", "Confidence scoring"],
  },
  {
    n: "04",
    title: "Verify",
    icon: ShieldCheck,
    body: "Pushes a branch, opens a PR with the root-cause hypothesis. CI re-runs end-to-end. Loops up to 3× if still red.",
    bullets: ["Real CI re-run", "PR explanation", "3-retry budget"],
  },
  {
    n: "05",
    title: "Merge",
    icon: GitMerge,
    body: "If green AND confidence > 0.8 AND no protected paths touched — auto-merge. Otherwise, ping a human. Slack receipt either way.",
    bullets: ["Policy gates", "Slack / Discord receipt", "Audit trail"],
  },
];

export default function Pipeline() {
  return (
    <section
      id="pipeline"
      className="relative z-10 mx-auto w-full max-w-7xl px-6 py-32"
    >
      <div className="mb-16 flex flex-col items-start gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="kicker">The 5-stage agent loop</span>
          <h2 className="mt-3 max-w-2xl font-display text-4xl font-semibold tracking-tight md:text-6xl">
            Detect. Diagnose. <span className="neon-text">Fix.</span> Verify. Merge.
          </h2>
        </div>
        <p className="max-w-md text-sm text-white/60">
          A closed-loop agent — not a one-shot LLM call. Each stage has its own
          guardrails, retries, and policy gates so it stays trustworthy under
          load.
        </p>
      </div>

      {/* Connecting beam */}
      <div className="relative">
        <div className="pointer-events-none absolute left-0 right-0 top-1/2 hidden h-px -translate-y-1/2 lg:block">
          <div className="relative h-full w-full bg-gradient-to-r from-transparent via-white/10 to-transparent">
            <motion.div
              className="absolute top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-neon-green shadow-[0_0_14px_3px_rgba(125,255,178,0.55)]"
              animate={{ left: ["0%", "100%"] }}
              transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              className="absolute top-1/2 h-1 w-1 -translate-y-1/2 rounded-full bg-white/80 shadow-[0_0_10px_2px_rgba(255,255,255,0.45)]"
              animate={{ left: ["0%", "100%"] }}
              transition={{ duration: 5, repeat: Infinity, ease: "linear", delay: 2.5 }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {STEPS.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: i * 0.06, duration: 0.6 }}
              whileHover={{ y: -4 }}
              className="group relative"
            >
              <div className="relative h-full overflow-hidden rounded-2xl border border-white/[0.08] bg-ink-900/60 p-5 backdrop-blur-xl transition-colors duration-300 hover:border-white/[0.18]">
                {/* hover halo — single emerald wash */}
                <div
                  className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(ellipse at 50% 0%, rgba(125,255,178,0.22), rgba(125,255,178,0) 60%)",
                  }}
                />

                <div className="relative">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/35">
                      step / {s.n}
                    </span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-white/85">
                      <s.icon size={16} strokeWidth={2} />
                    </div>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">
                    {s.body}
                  </p>

                  <ul className="mt-5 space-y-1.5 border-t border-white/[0.06] pt-4">
                    {s.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-center gap-2 text-[12px] text-white/55"
                      >
                        <span className="h-px w-3 bg-white/25" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pointer-events-none absolute right-3 bottom-3 font-mono text-[9px] uppercase tracking-[0.2em] text-white/15">
                  stradix.{s.title.toLowerCase()}()
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
