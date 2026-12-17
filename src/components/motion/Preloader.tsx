"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Fast & smooth preloader counter (0 -> 100).
 * Pure vanilla RAF animation (zero external deps, 60/120fps native performance).
 * Anchors startTime to the first actual frame so no numbers are skipped.
 * Skips for prefers-reduced-motion.
 */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Skip for returning visitors within the same session
    try {
      if (sessionStorage.getItem("daly-preloader") || sessionStorage.getItem("daly-preloaded")) {
        const rafId = requestAnimationFrame(() => setDone(true));
        return () => cancelAnimationFrame(rafId);
      }
    } catch {}

    const isMobile = !window.matchMedia("(min-width: 768px)").matches;
    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (isMobile || isReduced) {
      const rafId = requestAnimationFrame(() => setDone(true));
      return () => cancelAnimationFrame(rafId);
    }

    const duration = 650; // DALY-012: <= 700ms count (fast, deliberate, smooth)
    let startTime: number | null = null;
    let animId: number;
    let exitTimeoutId: ReturnType<typeof setTimeout>;

    // Smooth cubic ease-out
    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

    function step(timestamp: number) {
      if (startTime === null) {
        startTime = timestamp;
      }
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutCubic(progress);
      const currentVal = Math.min(100, Math.round(eased * 100));

      // DALY-012: Direct DOM textContent update avoids 60+ React re-renders
      if (num.current) {
        num.current.textContent = String(currentVal);
      }

      if (progress < 1) {
        animId = requestAnimationFrame(step);
      } else {
        if (num.current) {
          num.current.textContent = "100";
        }

        // Brief 100ms pause on 100 before sleek slide-up
        exitTimeoutId = setTimeout(() => {
          if (root.current) {
            root.current.style.transition =
              "transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.4s cubic-bezier(0.22, 1, 0.36, 1)";
            root.current.style.transform = "translateY(-100%)";
            root.current.style.opacity = "0";
          }
          setTimeout(() => {
            try {
              sessionStorage.setItem("daly-preloader", "1");
            } catch {}
            setDone(true);
          }, 410);
        }, 100);
      }
    }

    animId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(animId);
      if (exitTimeoutId) clearTimeout(exitTimeoutId);
    };
  }, []);

  if (done) return null;

  return (
    <div
      id="site-preloader"
      ref={root}
      aria-hidden="true"
      className="fixed inset-0 z-[200] bg-bg hidden md:flex flex-col justify-between p-6 sm:p-10 text-main select-none pointer-events-none will-change-transform"
    >
      <div className="flex items-center justify-between w-full">
        <span className="font-latin font-bold text-sm sm:text-base tracking-tight text-main">
          Daly Dev
        </span>
      </div>

      <div className="flex items-baseline justify-between w-full" dir="ltr">
        <span className="text-xs sm:text-sm text-muted">
          Loading
        </span>
        <span
          ref={num}
          className="font-latin font-bold leading-none tracking-tighter tabular-nums text-[clamp(4.5rem,18vw,12rem)] text-main"
        >
          0
        </span>
      </div>
    </div>
  );
}
