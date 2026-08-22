/**
 * A genuine floating 3D element for the hero — not a subtle tweak on an
 * existing 2D card (that was the miss: real code, but invisible in a
 * single glance, which is what the product actually gets judged on).
 * One large "pulse" sphere (matches the brand's own name — نبض means
 * pulse) plus two smaller satellites, each a real layered-gradient sphere
 * (a bright highlight offset from center for a consistent light source,
 * a mid-tone body, a dark rim for falloff, plus a soft blurred glow halo
 * behind it for depth) — not a flat circle. Each orb floats on its own
 * independent period/amplitude so the group never looks like one rigid
 * unit moving together. Pure CSS, no image assets, no new dependency.
 */
export function HeroOrb() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="hero-orb hero-orb-main absolute right-[6%] top-[8%] h-[280px] w-[280px] sm:h-[380px] sm:w-[380px]" />
      <div className="hero-orb hero-orb-small-a absolute left-[2%] top-[46%] h-[90px] w-[90px] sm:h-[130px] sm:w-[130px]" />
      <div className="hero-orb hero-orb-small-b absolute right-[28%] top-[62%] h-[60px] w-[60px] sm:h-[90px] sm:w-[90px]" />
    </div>
  );
}
