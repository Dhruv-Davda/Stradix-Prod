import { motion, AnimatePresence } from "framer-motion";
import { useMemo, useState } from "react";
import { ArrowRight, CheckCircle2, Mail, Sparkles } from "lucide-react";

export default function Waitlist() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const valid = useMemo(() => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email), [email]);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid) {
      setError("That doesn't look like an email.");
      return;
    }
    setError(null);
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 800);
  };

  return (
    <section
      id="waitlist"
      className="relative z-10 mx-auto w-full max-w-7xl px-6 py-32"
    >
      <div className="gradient-border relative overflow-hidden">
        <div className="relative overflow-hidden rounded-[28px] bg-ink-900/80 px-6 py-16 backdrop-blur-xl md:px-16 md:py-24">
          {/* Aurora wash */}
          <div className="pointer-events-none absolute -top-32 left-1/2 h-[40rem] w-[40rem] -translate-x-1/2 rounded-full bg-neon-green/20 blur-[140px]" />
          <div className="pointer-events-none absolute -bottom-40 right-0 h-[30rem] w-[30rem] rounded-full bg-neon-magenta/20 blur-[140px]" />

          {/* Grid */}
          <div
            className="pointer-events-none absolute inset-0 grid-bg opacity-30"
            style={{
              maskImage:
                "radial-gradient(ellipse at center, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 80%)",
              WebkitMaskImage:
                "radial-gradient(ellipse at center, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 80%)",
            }}
          />

          <div className="relative mx-auto max-w-3xl text-center">
            <motion.span
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="kicker mx-auto"
            >
              Coming soon · private alpha · Q2 2026
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="mt-5 font-display font-semibold leading-[0.98] tracking-tight"
              style={{ fontSize: "clamp(2.4rem, 7vw, 5.6rem)" }}
            >
              Stop fixing your{" "}
              <span className="neon-text-shimmer">red builds.</span>
              <br />
              Let Stradix do it.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="mx-auto mt-6 max-w-xl text-balance text-base text-white/65"
            >
              We're onboarding a handful of design partners. Drop your email and
              we'll get back to you with an install link the day Stradix opens up.
            </motion.p>

            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.5 }}
                  onSubmit={onSubmit}
                  className="mx-auto mt-10 flex max-w-xl flex-col items-stretch gap-3 sm:flex-row"
                >
                  <div className="relative flex-1">
                    <Mail
                      size={16}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40"
                    />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setError(null);
                      }}
                      placeholder="founders@yourcompany.dev"
                      className="h-14 w-full rounded-full border border-white/10 bg-white/[0.04] pl-11 pr-4 text-sm text-white placeholder:text-white/30 outline-none transition-all focus:border-neon-green/60 focus:bg-white/[0.07] focus:shadow-[0_0_0_4px_rgba(0,255,156,0.12)]"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-primary group h-14 px-7 text-sm disabled:opacity-60"
                    data-cursor="hover"
                  >
                    {submitting ? (
                      <>
                        <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-ink-950/30 border-t-ink-950" />
                        Joining…
                      </>
                    ) : (
                      <>
                        <Sparkles size={16} />
                        Notify me
                        <ArrowRight
                          size={16}
                          className="transition-transform group-hover:translate-x-1"
                        />
                      </>
                    )}
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.96, y: 14 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="relative mx-auto mt-10 flex max-w-xl flex-col items-center gap-3"
                >
                  <Confetti />
                  <div className="inline-flex items-center gap-2 rounded-full bg-neon-green/15 px-4 py-2 text-sm font-medium text-neon-green ring-1 ring-neon-green/40">
                    <CheckCircle2 size={16} />
                    You're on the list — see you on launch day.
                  </div>
                  <p className="text-sm text-white/60">
                    We saved <span className="font-mono text-white">{email}</span>.
                    Watch your inbox.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {error && (
              <p className="mt-3 text-xs font-medium text-neon-red">{error}</p>
            )}

            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-white/45">
              <span className="font-mono tracking-widest uppercase">
                Built with
              </span>
              <span className="text-white/75">Claude Opus 4.7</span>
              <span className="text-white/20">·</span>
              <span className="text-white/75">tree-sitter</span>
              <span className="text-white/20">·</span>
              <span className="text-white/75">GitHub Actions API</span>
              <span className="text-white/20">·</span>
              <span className="text-white/75">tooled by humans</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Confetti() {
  const pieces = Array.from({ length: 22 }).map((_, i) => i);
  const colors = ["#00ff9c", "#00e5ff", "#ff2bd6", "#9d4dff", "#ffb74a"];
  return (
    <div className="pointer-events-none absolute inset-0 -z-0 overflow-visible">
      {pieces.map((i) => {
        const c = colors[i % colors.length];
        const dx = (Math.random() - 0.5) * 360;
        const dy = -120 - Math.random() * 220;
        const rot = (Math.random() - 0.5) * 720;
        const dur = 1.4 + Math.random() * 0.8;
        const size = 6 + Math.random() * 8;
        return (
          <motion.span
            key={i}
            initial={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
            animate={{ x: dx, y: dy, rotate: rot, opacity: 0 }}
            transition={{ duration: dur, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-1/2 top-1/2 block"
            style={{
              width: size,
              height: size * 0.4,
              background: c,
              borderRadius: 2,
              boxShadow: `0 0 8px ${c}`,
            }}
          />
        );
      })}
    </div>
  );
}
