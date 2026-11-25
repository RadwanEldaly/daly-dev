"use client";

/**
 * Reusable near-black gold & silver ambient light backdrop for FinalCta.
 * Pure CSS + inline SVG feTurbulence noise (zero external requests, zero raster assets).
 * All layers are aria-hidden and pointer-events-none below content.
 */
export function AmbientGlow() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none z-0 bg-[var(--cta-base)]"
    >
      {/* Layer 1: Primary warm gold diagonal streak (shifts cleanly in RTL via logical CSS) */}
      <div className="cta-glow-gold" />

      {/* Layer 2: Cool silver / steel-blue counter-streak */}
      <div className="cta-glow-silver" />

      {/* Layer 3: Secondary amber highlight (desktop md+ only to keep mobile GPU fast) */}
      <div className="cta-glow-amber hidden md:block" />

      {/* Layer 4: Fine film-grain noise (inline SVG feTurbulence, ~5.5% opacity) */}
      <div className="cta-grain-overlay" />

      {/* Layer 5: Dark readability scrim (>= 4.5:1 contrast) + seamless bottom fade to Footer */}
      <div className="cta-scrim-overlay" />
    </div>
  );
}
