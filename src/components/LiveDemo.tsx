import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  Bot,
  CheckCircle2,
  GitBranch,
  GitPullRequest,
  Loader2,
  ShieldAlert,
  Sparkles,
  Wrench,
} from "lucide-react";

type Step = {
  id: string;
  prefix: string;
  label: string;
  detail?: string;
  tone: "fail" | "thinking" | "fix" | "pr" | "rerun" | "merge";
  icon: React.ElementType;
};

const SEQUENCE: Step[] = [
  {
    id: "1",
    prefix: "$ ci.run",
    label: "FAIL · build broken on main",
    detail: "TypeError: Cannot read 'email' of undefined  ─ src/api/user.ts:42",
    tone: "fail",
    icon: ShieldAlert,
  },
  {
    id: "2",
    prefix: "stradix › detect",
    label: "Webhook received · run #4218 · 0.6s",
    detail: "Pulling logs · cloning repo @ a3f9c12 · building code-graph",
    tone: "thinking",
    icon: Loader2,
  },
  {
    id: "3",
    prefix: "stradix › diagnose",
    label: "Root cause located · 1 file relevant",
    detail: "fetchUser() resolves before await · race in middleware.ts",
    tone: "thinking",
    icon: Bot,
  },
  {
    id: "4",
    prefix: "stradix › fix",
    label: "Patch generated + critic-pass approved",
    detail: '+ const user = await fetchUser(req.userId);  ─ confidence 0.94',
    tone: "fix",
    icon: Wrench,
  },
  {
    id: "5",
    prefix: "stradix › verify",
    label: "Opened PR #1247 · re-running CI",
    detail: "branch: stradix/fix-4218 · tests: 312 ✓ · lint ✓ · build ✓",
    tone: "pr",
    icon: GitPullRequest,
  },
  {
    id: "6",
    prefix: "stradix › merge",
    label: "Auto-merged to main · pipeline GREEN",
    detail: "Healed in 73s · slack notified · zero humans interrupted",
    tone: "merge",
    icon: CheckCircle2,
  },
];

const toneStyles: Record<Step["tone"], string> = {
  fail: "text-neon-red",
  thinking: "text-white/85",
  fix: "text-white/95",
  pr: "text-white/95",
  rerun: "text-white/85",
  merge: "text-neon-green",
};

export default function LiveDemo() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: false, margin: "-15%" });
  const [visibleCount, setVisibleCount] = useState(0);
  const [loopKey, setLoopKey] = useState(0);

  useEffect(() => {
    if (!inView) return;
    setVisibleCount(0);
    let i = 0;
    const interval = setInterval(() => {
      i += 1;
      setVisibleCount(i);
      if (i >= SEQUENCE.length) {
        clearInterval(interval);
        setTimeout(() => setLoopKey((k) => k + 1), 3500);
      }
    }, 950);
    return () => clearInterval(interval);
  }, [inView, loopKey]);

  return (
    <section
      ref={sectionRef}
      id="demo"
      className="relative z-10 mx-auto w-full max-w-7xl px-6 py-32"
    >
      <div className="mb-12 flex flex-col items-start gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="kicker">Live demo · auto-loop</span>
          <h2 className="mt-3 max-w-2xl font-display text-4xl font-semibold tracking-tight md:text-6xl">
            Watch a broken build{" "}
            <span className="neon-text">heal itself</span> in 73 seconds.
          </h2>
        </div>
        <p className="max-w-md text-sm text-white/60">
          A real Stradix run, replayed. From the failing webhook to the green
          merge — no human in the loop.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        {/* Terminal */}
        <div className="gradient-border lg:col-span-3">
          <div className="overflow-hidden rounded-[24px] bg-ink-900/90 backdrop-blur-xl">
            {/* Title bar */}
            <div className="flex items-center justify-between border-b border-white/10 bg-ink-800/80 px-4 py-3">
              <div className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-full bg-[#ff5f56]" />
                <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
                <span className="h-3 w-3 rounded-full bg-[#27c93f]" />
              </div>
              <div className="flex items-center gap-2 font-mono text-[11px] tracking-wider text-white/50">
                <GitBranch size={12} className="text-neon-green" />
                acme/payments-service · main · stradix-agent
              </div>
              <div className="flex items-center gap-1.5 rounded-full bg-neon-green/10 px-2 py-0.5 text-[10px] font-mono uppercase tracking-widest text-neon-green">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-neon-green" />
                live
              </div>
            </div>

            {/* Body */}
            <div className="relative h-[26rem] overflow-hidden p-5 font-mono text-[13px] leading-relaxed">
              {/* Scanline */}
              <div className="pointer-events-none absolute inset-0 opacity-30">
                <div className="absolute inset-x-0 h-px animate-scan bg-gradient-to-r from-transparent via-neon-green/60 to-transparent" />
              </div>

              <div className="space-y-2">
                {SEQUENCE.slice(0, visibleCount).map((s, i) => (
                  <motion.div
                    key={`${loopKey}-${s.id}`}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="group"
                  >
                    <div className="flex items-start gap-3">
                      <span className="select-none pt-0.5 text-white/30">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="select-none pt-0.5 text-white/40">
                        {s.prefix}
                      </span>
                      <s.icon
                        size={14}
                        className={`mt-1 shrink-0 ${toneStyles[s.tone]} ${s.tone === "thinking" ? "animate-spin" : ""}`}
                      />
                      <div className="flex-1">
                        <div className={`font-medium ${toneStyles[s.tone]}`}>
                          {s.label}
                        </div>
                        {s.detail && (
                          <div className="mt-0.5 text-white/55">{s.detail}</div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
                {visibleCount < SEQUENCE.length && (
                  <div className="flex items-center gap-2 pt-1 text-white/40">
                    <span className="inline-block h-3.5 w-2 animate-pulse bg-neon-green/80" />
                    <span className="text-[11px]">stradix is thinking…</span>
                  </div>
                )}
                {visibleCount >= SEQUENCE.length && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="mt-3 inline-flex items-center gap-2 rounded-full bg-neon-green/10 px-3 py-1.5 text-xs text-neon-green ring-1 ring-neon-green/30"
                  >
                    <Sparkles size={12} />
                    Pipeline restored to green · slack notified · re-running in 3s…
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* PR mock */}
        <div className="lg:col-span-2">
          <PRPreview />
          <SlackPreview />
        </div>
      </div>
    </section>
  );
}

function PRPreview() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7 }}
      className="gradient-border mb-6"
    >
      <div className="rounded-[24px] bg-ink-900/80 p-5 backdrop-blur-xl">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/80">
            <GitPullRequest size={14} />
          </div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-white/45">
            stradix-bot · 2m ago
          </div>
          <div className="ml-auto rounded-full bg-neon-green/15 px-2 py-0.5 text-[10px] font-mono uppercase tracking-widest text-neon-green">
            ✓ ready to merge
          </div>
        </div>
        <h3 className="mt-3 font-display text-lg font-semibold leading-snug">
          Auto-fix: await missing in{" "}
          <code className="rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-[13px] text-white/85">
            fetchUser()
          </code>
        </h3>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center">
          <Stat label="files" value="1" />
          <Stat label="confidence" value="0.94" tone="green" />
          <Stat label="time" value="73s" tone="cyan" />
        </div>
        <pre className="mt-4 overflow-hidden rounded-xl border border-white/10 bg-black/40 p-3 font-mono text-[11px] leading-relaxed">
{`  middleware/auth.ts
- const user = fetchUser(req.userId);
+ const user = await fetchUser(req.userId);
  if (!user?.email) throw new Error("unauthorized");`}
        </pre>
        <div className="mt-3 flex items-center justify-between text-[11px] text-white/55">
          <span className="font-mono">312 tests ✓ · lint ✓ · build ✓</span>
          <span className="text-neon-green">auto-merged</span>
        </div>
      </div>
    </motion.div>
  );
}

function Stat({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone?: "green" | "cyan";
}) {
  const colorMap = {
    green: "text-neon-green",
    cyan: "text-white",
  } as const;
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.03] py-2">
      <div className={`font-display text-lg font-semibold ${tone ? colorMap[tone] : "text-white"}`}>
        {value}
      </div>
      <div className="font-mono text-[9px] uppercase tracking-widest text-white/45">
        {label}
      </div>
    </div>
  );
}

function SlackPreview() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, delay: 0.15 }}
      className="glass relative overflow-hidden rounded-2xl p-4"
    >
      <div className="flex items-start gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-neon-green text-ink-950 shadow-[0_8px_24px_-8px_rgba(125,255,178,0.6)]">
          <Bot size={18} />
        </div>
        <div className="flex-1 text-sm">
          <div className="flex items-baseline gap-2">
            <span className="font-semibold">Stradix</span>
            <span className="rounded bg-white/10 px-1 py-0.5 text-[9px] font-mono uppercase tracking-widest text-white/60">
              app
            </span>
            <span className="text-[11px] text-white/40">11:42 AM</span>
          </div>
          <p className="mt-1 text-white/85">
            Fixed broken build in <span className="font-semibold text-neon-green">73s</span> while you were in standup ☕
          </p>
          <p className="mt-1 text-[12px] text-white/55">
            #4218 → PR #1247 · auto-merged · zero humans interrupted
          </p>
        </div>
      </div>
    </motion.div>
  );
}
