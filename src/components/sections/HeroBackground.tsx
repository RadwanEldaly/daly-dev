"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";

interface HeroBackgroundProps {
  /** If /public/hero/hero-wide.webp is added, provide imageSrc to render next/image */
  imageSrc?: string;
}

/**
 * Isolated HeroBackground component.
 * Supports next/image fill when an image asset exists,
 * or gracefully falls back to a performant single-glow CSS composition.
 * Expected production asset: /hero/hero-wide.webp (2560x1280 WebP, < 200KB).
 */
export function HeroBackground({ imageSrc }: HeroBackgroundProps) {
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = bgRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { scale: 1.06 },
        { scale: 1, duration: 2.2, ease: "power2.out" }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={bgRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none select-none overflow-hidden -z-10 will-change-transform bg-bg"
    >
      {imageSrc ? (
        <Image
          src={imageSrc}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      ) : (
        /* CSS-only Background Fallback (near-black base + 1 soft radial glow + subtle grid + grain) */
        <div className="absolute inset-0 w-full h-full">
          {/* Architectural workshop grid masked to fade out */}
          <div className="absolute inset-0 workshop-grid-dark [mask-image:linear-gradient(to_bottom,black_25%,transparent_85%)] opacity-70" />

          {/* Single soft radial glow layer for high performance */}
          <div
            className="absolute top-[20%] start-[25%] -translate-x-1/2 w-[700px] sm:w-[950px] h-[500px] sm:h-[650px] rounded-full pointer-events-none opacity-40 dark:opacity-45 blur-3xl"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(25, 227, 200, 0.22) 0%, rgba(91, 134, 255, 0.16) 45%, transparent 70%)",
            }}
          />

          {/* Subtle noise grain */}
          <div className="bg-grain" />
        </div>
      )}

      {/* Dark gradient scrim ensuring text contrast >= 4.5:1 */}
      <div className="absolute inset-0 bg-gradient-to-b from-bg/60 via-transparent to-bg/85" />
    </div>
  );
}
