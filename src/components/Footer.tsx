import { Github, Twitter, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-ink-950/80 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-start gap-8 px-6 py-12 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="relative h-8 w-8">
              <div className="absolute inset-0 animate-spin-slow rounded-md conic-ring opacity-90 blur-[2px]" />
              <div className="absolute inset-[2px] rounded-[5px] bg-ink-950" />
              <svg viewBox="0 0 64 64" className="absolute inset-1.5">
                <defs>
                  <linearGradient id="lgf" x1="0" x2="1" y1="0" y2="1">
                    <stop offset="0" stopColor="#00ff9c" />
                    <stop offset=".5" stopColor="#00e5ff" />
                    <stop offset="1" stopColor="#ff2bd6" />
                  </linearGradient>
                </defs>
                <path
                  d="M16 22 L32 12 L48 22 L48 42 L32 52 L16 42 Z"
                  fill="none"
                  stroke="url(#lgf)"
                  strokeWidth={3}
                  strokeLinejoin="round"
                />
                <circle cx="32" cy="32" r="6" fill="url(#lgf)" />
              </svg>
            </div>
            <span className="font-display text-lg font-semibold tracking-tight">
              Stradix
            </span>
          </div>
          <p className="mt-3 max-w-sm text-sm text-white/55">
            The autonomous agent that keeps your CI green. Built for teams who
            'd rather ship features than triage builds.
          </p>
        </div>

        <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-10">
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/65">
            <li><a href="#pipeline" className="hover:text-white">How it works</a></li>
            <li><a href="#demo" className="hover:text-white">Live demo</a></li>
            <li><a href="#why" className="hover:text-white">Why Stradix</a></li>
            <li><a href="#waitlist" className="hover:text-white">Waitlist</a></li>
          </ul>
          <div className="flex items-center gap-1.5">
            <SocialBtn href="https://github.com" icon={Github} />
            <SocialBtn href="https://twitter.com" icon={Twitter} />
            <SocialBtn href="https://linkedin.com" icon={Linkedin} />
          </div>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-start justify-between gap-2 px-6 py-5 text-[11px] text-white/40 sm:flex-row sm:items-center">
          <p className="font-mono tracking-widest uppercase">
            © 2026 Stradix Labs · all systems healing
          </p>
          <p className="font-mono tracking-widest">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-neon-green" />
              status: green · last build: just now
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}

function SocialBtn({
  href,
  icon: Icon,
}: {
  href: string;
  icon: React.ElementType;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="rounded-full border border-white/10 bg-white/[0.03] p-2.5 text-white/70 transition-all hover:border-white/30 hover:bg-white/10 hover:text-white"
    >
      <Icon size={16} />
    </a>
  );
}
