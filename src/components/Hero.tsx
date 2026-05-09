import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Play, Sparkles, GitBranch } from "lucide-react";
import { Suspense, lazy, useRef } from "react";

const CoreScene = lazy(() => import("./CoreScene"));

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const yTitle = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const opacityTitle = useTransform(scrollYProgress, [0, 0.6], [1, 0.4]);

  return (
    <section
      ref={ref}
      className="relative isolate flex min-h-[100svh] w-full items-center justify-center overflow-hidden pt-28"
    >
      {/* 3D scene */}
      <div className="absolute inset-0 z-0">
        <Suspense fallback={<div className="h-full w-full bg-ink-950" />}>
          <CoreScene />
        </Suspense>
      </div>

      {/* Dark scrim behind text — keeps headline readable while orb glows behind */}
      <div
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 50% 48%, rgba(3,4,10,0.78) 0%, rgba(3,4,10,0.55) 35%, rgba(3,4,10,0.0) 70%)",
        }}
      />
      {/* Top + bottom fade */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-40 bg-gradient-to-b from-ink-950 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-56 bg-gradient-to-t from-ink-950 via-ink-950/70 to-transparent" />

      {/* Content */}
      <motion.div
        style={{ y: yTitle, opacity: opacityTitle }}
        className="relative z-20 mx-auto flex max-w-6xl flex-col items-center px-6 text-center"
      >
        {/* Status pill */}
        <motion.a
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          href="#waitlist"
          className="group mb-8 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs text-white/75 backdrop-blur"
          data-cursor="hover"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon-green/80" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-neon-green" />
          </span>
          <span className="font-mono uppercase tracking-[0.2em] text-white/55">
            Private alpha
          </span>
          <span className="text-white/15">/</span>
          <span>Q2 2026 · join the waitlist</span>
          <ArrowRight size={12} className="transition-transform group-hover:translate-x-0.5 text-white/55" />
        </motion.a>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18, duration: 0.7 }}
          className="font-display font-semibold leading-[0.95] tracking-[-0.045em] text-white"
          style={{ fontSize: "clamp(3rem, 11vw, 10.5rem)" }}
        >
          <span className="block text-white">Your CI pipeline,</span>
          <span className="block neon-text-shimmer italic" style={{ fontWeight: 500 }}>
            self-healing.
          </span>
        </motion.h1>

        {/* Sub */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.32, duration: 0.7 }}
          className="mt-7 max-w-2xl text-balance text-base text-white/70 sm:text-lg"
        >
          Stradix is the autonomous GitHub agent that watches every CI run.
          The instant a build or test fails, it diagnoses the root cause,
          writes the fix, opens a pull request, re-runs the tests and
          auto-merges once the pipeline turns green.
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="mt-3 font-mono text-[12px] uppercase tracking-[0.2em] text-white/40"
        >
          2-hour interruption  →  90-second self-healed event
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="mt-10 flex flex-col items-center gap-3 sm:flex-row"
        >
          <a href="#waitlist" className="btn-primary group" data-cursor="hover">
            <Sparkles size={16} />
            Join the waitlist
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </a>
          <a href="#demo" className="btn-ghost group" data-cursor="hover">
            <Play size={14} className="text-neon-green" />
            Watch it heal a build
          </a>
        </motion.div>

        {/* Trust row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.7 }}
          className="mt-16 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs text-white/45"
        >
          <span className="font-mono tracking-widest">PLUGS INTO</span>
          <span className="flex items-center gap-2 text-white/75">
            <GitBranch size={14} className="text-neon-cyan" />
            GitHub Actions
          </span>
          <span className="text-white/20">·</span>
          <span className="text-white/75">GitLab CI</span>
          <span className="text-white/20">·</span>
          <span className="text-white/75">CircleCI</span>
          <span className="text-white/20">·</span>
          <span className="text-white/75">Buildkite</span>
        </motion.div>
      </motion.div>

      {/* Floating side cards */}
      <FloatingCard
        className="absolute left-6 top-36 hidden lg:block"
        delay={0.8}
      >
        <CardLine label="run #4218 · main" />
        <div className="mt-1.5 flex items-center gap-2 text-sm">
          <span className="inline-flex h-1.5 w-1.5 rounded-full bg-neon-red" />
          <span className="font-medium text-white">Build failed</span>
        </div>
        <div className="mt-1 text-xs text-white/45">
          TypeError · <span className="font-mono">user.ts:42</span>
        </div>
      </FloatingCard>

      <FloatingCard
        className="absolute right-6 top-48 hidden lg:block"
        delay={1.0}
      >
        <CardLine label="stradix · diagnosing" />
        <div className="mt-1.5 flex items-center gap-2 text-sm">
          <span className="inline-flex h-1.5 w-1.5 animate-pulse rounded-full bg-neon-green" />
          <span className="font-medium text-white">Reading 3 files…</span>
        </div>
        <div className="mt-1 text-xs text-white/45">root cause: missing await</div>
      </FloatingCard>

      <FloatingCard
        className="absolute bottom-36 left-12 hidden lg:block"
        delay={1.2}
      >
        <CardLine label="pr #1247 · stradix-bot" />
        <div className="mt-1.5 flex items-start gap-2 text-sm leading-snug">
          <span className="mt-1 inline-flex h-1.5 w-1.5 shrink-0 rounded-full bg-white/60" />
          <span className="font-medium text-white">
            Auto-fix: await missing in{" "}
            <code className="rounded bg-white/[0.06] px-1 py-0.5 font-mono text-[12px] text-white/80">
              fetchUser
            </code>
          </span>
        </div>
        <div className="mt-1 text-xs text-white/45 font-mono">+3 / −1 · 1 file</div>
      </FloatingCard>

      <FloatingCard
        className="absolute bottom-44 right-12 hidden lg:block"
        delay={1.4}
      >
        <CardLine label="run #4219 · 73s" />
        <div className="mt-1.5 flex items-center gap-2 text-sm">
          <span className="inline-flex h-1.5 w-1.5 rounded-full bg-neon-green shadow-[0_0_8px_rgba(125,255,178,0.8)]" />
          <span className="font-medium text-white">Merged · pipeline green</span>
        </div>
        <div className="mt-1 text-xs text-white/45">healed while you slept</div>
      </FloatingCard>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 z-20 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-white/40">
          <span>Scroll</span>
          <div className="relative h-9 w-5 rounded-full border border-white/15">
            <motion.div
              className="absolute left-1/2 top-1.5 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-neon-green"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function FloatingCard({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`${className} z-20 animate-float`}
      style={{ animationDelay: `${delay}s` }}
    >
      <div
        className="w-[17rem] rounded-2xl border border-white/[0.08] bg-ink-900/55 p-3.5 backdrop-blur-xl"
        style={{
          boxShadow:
            "0 24px 60px -30px rgba(0,0,0,0.9), inset 0 1px 0 rgba(255,255,255,0.04)",
        }}
      >
        {children}
      </div>
    </motion.div>
  );
}

function CardLine({ label }: { label: string }) {
  return (
    <div className="flex items-center justify-between">
      <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
        {label}
      </div>
      <div className="flex items-center gap-1">
        <span className="h-1 w-1 rounded-full bg-white/20" />
        <span className="h-1 w-1 rounded-full bg-white/20" />
      </div>
    </div>
  );
}
