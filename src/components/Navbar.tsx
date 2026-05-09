import { motion } from "framer-motion";
import { Github, Sparkles } from "lucide-react";

const links = [
  { label: "How it works", href: "#pipeline" },
  { label: "Live demo", href: "#demo" },
  { label: "Why Stradix", href: "#why" },
  { label: "Waitlist", href: "#waitlist" },
];

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-4 z-50 flex justify-center px-4"
    >
      <nav className="glass flex w-full max-w-6xl items-center justify-between rounded-full px-3 py-2 pl-5 shadow-[0_8px_40px_-10px_rgba(0,0,0,0.5)]">
        <a href="#" className="flex items-center gap-2.5">
          <Logo />
          <div className="flex items-baseline gap-2">
            <span className="font-display text-lg font-semibold tracking-tight">
              Stradix
            </span>
            <span className="hidden text-[10px] font-mono uppercase tracking-[0.2em] text-white/40 md:inline">
              v0.1 · alpha
            </span>
          </div>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="relative rounded-full px-3.5 py-2 text-sm text-white/70 transition-colors hover:text-white"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-full p-2 text-white/70 transition-colors hover:bg-white/5 hover:text-white sm:inline-flex"
            aria-label="GitHub"
          >
            <Github size={18} />
          </a>
          <a
            href="#waitlist"
            className="group inline-flex items-center gap-1.5 rounded-full bg-neon-green px-4 py-2 text-sm font-semibold text-ink-950 transition-transform hover:scale-[1.03]"
            style={{
              boxShadow:
                "0 10px 30px -10px rgba(125,255,178,0.55), inset 0 0 0 1px rgba(255,255,255,0.45)",
            }}
          >
            <Sparkles size={14} className="transition-transform group-hover:rotate-12" />
            Get early access
          </a>
        </div>
      </nav>
    </motion.header>
  );
}

function Logo() {
  return (
    <div className="relative h-8 w-8">
      <div className="absolute inset-0 animate-spin-slow rounded-md conic-ring opacity-90 blur-[2px]" />
      <div className="absolute inset-[2px] rounded-[5px] bg-ink-950" />
      <svg viewBox="0 0 64 64" className="absolute inset-1.5">
        <defs>
          <linearGradient id="lg" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#00ff9c" />
            <stop offset=".5" stopColor="#00e5ff" />
            <stop offset="1" stopColor="#ff2bd6" />
          </linearGradient>
        </defs>
        <path
          d="M16 22 L32 12 L48 22 L48 42 L32 52 L16 42 Z"
          fill="none"
          stroke="url(#lg)"
          strokeWidth={3}
          strokeLinejoin="round"
        />
        <circle cx="32" cy="32" r="6" fill="url(#lg)" />
      </svg>
    </div>
  );
}
