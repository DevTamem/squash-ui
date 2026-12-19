const FILM_GRAIN_SVG = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

export function HeroBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 -z-10 overflow-hidden"
    >
      {/* Layer 1: Deep charcoal/zinc base ridge anchoring bottom-right */}
      <div className="animate-hero-drift-slow motion-reduce:animate-none absolute -right-[14%] -bottom-[32%] h-[78%] w-[92%] -rotate-12 rounded-[50%] bg-zinc-800/40 blur-[120px] will-change-transform dark:bg-zinc-800/45" />

      {/* Layer 2: Mid smoky cool-zinc diagonal ridge */}
      <div className="animate-hero-drift-reverse motion-reduce:animate-none absolute -right-[6%] -bottom-[22%] h-[62%] w-[82%] -rotate-9 rounded-[50%] bg-zinc-600/20 blur-[110px] will-change-transform dark:bg-zinc-600/25" />

      {/* Layer 3: Soft silver highlight crest catching the upper ridge edge */}
      <div className="animate-hero-drift-crest motion-reduce:animate-none absolute right-[2%] -bottom-[14%] h-[42%] w-[68%] -rotate-6 rounded-[50%] bg-zinc-300/10 blur-[100px] will-change-transform dark:bg-zinc-300/12" />

      {/* Fine monochrome film grain overlay */}
      <div
        className="absolute inset-0 opacity-[0.045] mix-blend-overlay"
        style={{
          backgroundImage: FILM_GRAIN_SVG,
          backgroundRepeat: "repeat",
          backgroundSize: "180px 180px",
        }}
      />

      {/* Subtle top vignette to keep hero headline contrast crisp */}
      <div className="absolute inset-x-0 top-0 h-[35%] bg-gradient-to-b from-zinc-950/70 via-zinc-950/20 to-transparent" />

      {/* Seamless bottom scrim dissolving ridges cleanly into solid bg-zinc-950 */}
      <div className="absolute inset-x-0 bottom-0 h-[38%] bg-gradient-to-t from-zinc-950 via-zinc-950/65 to-transparent" />
    </div>
  );
}
