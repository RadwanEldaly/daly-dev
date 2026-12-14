"use client";

import { useEffect, useRef } from "react";

interface AmbientGlowProps {
  variant?: "cta" | "hero";
}

type NetworkInformationLike = {
  saveData?: boolean;
};

/**
 * Reusable static near-black gold & silver ambient backdrop for FinalCta and Services header.
 * Uses pre-rendered WebP/AVIF artwork (with baked grain) — zero runtime blur filters,
 * zero SVG feTurbulence, zero mix-blend-mode, zero animations, and respects save-data.
 */
export function AmbientGlow({ variant = "cta" }: AmbientGlowProps) {
  const mediaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: NetworkInformationLike }).connection;
    if (conn?.saveData && mediaRef.current) {
      mediaRef.current.dataset.saveData = "true";
    }
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none z-0 bg-[var(--glow-base)]"
    >
      {/* Static pre-rendered ambient light + grain artwork (mirrored cleanly in RTL, scaled by --glow-intensity) */}
      <div ref={mediaRef} className="ambient-glow-media" />

      {/* Localized readability scrim behind text regions only (keeps open glow vivid) */}
      <div className={variant === "hero" ? "ambient-scrim-hero" : "ambient-scrim-cta"} />
    </div>
  );
}
