export default function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Grid */}
      <div
        className="absolute inset-0 grid-bg opacity-[0.55]"
        style={{
          maskImage:
            "radial-gradient(ellipse at center, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 75%)",
        }}
      />

      {/* Aurora blobs */}
      <div className="absolute -top-40 -left-40 h-[40rem] w-[40rem] rounded-full bg-neon-green/[0.08] blur-[140px] animate-blob" />
      <div
        className="absolute top-1/3 -right-40 h-[36rem] w-[36rem] rounded-full bg-neon-cyan/[0.08] blur-[140px] animate-blob"
        style={{ animationDelay: "-6s" }}
      />
      <div
        className="absolute bottom-0 left-1/3 h-[34rem] w-[34rem] rounded-full bg-neon-magenta/[0.06] blur-[150px] animate-blob"
        style={{ animationDelay: "-12s" }}
      />

      {/* Vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-ink-950" />

      {/* Noise */}
      <div className="absolute inset-0 bg-noise opacity-[0.05] mix-blend-overlay" />

      {/* Scanline subtle */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(255,255,255,0.5) 0px, rgba(255,255,255,0.5) 1px, transparent 1px, transparent 4px)",
        }}
      />
    </div>
  );
}
