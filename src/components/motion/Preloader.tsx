"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Fast & smooth initial visit preloader counter (0 -> 100).
 * Pure vanilla RAF animation (zero external deps, 60/120fps native performance).
 * Runs once per session via sessionStorage key "daly-preloader-seen".
 * Skips for prefers-reduced-motion.
 */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let isSeen = false;
    try {
      isSeen = sessionStorage.getItem("daly-preloader-seen") === "1";
    } catch {
      // ignore
    }

    if (isReduced || isSeen) {
      setDone(true);
      return;
    }

    try {
      sessionStorage.setItem("daly-preloader-seen", "1");
    } catch {
      // ignore
    }

    const duration = 800; // 0.8s count (fast and smooth)
    const startTime = performance.now();
    let animId: number;
    let exitTimeoutId: ReturnType<typeof setTimeout>;

    const easeOutQuad = (t: number) => t * (2 - t);

    function step(currentTime: number) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutQuad(progress);
      const currentVal = Math.round(eased * 100);

      if (num.current) {
        num.current.textContent = String(currentVal);
      }

      if (progress < 1) {
        animId = requestAnimationFrame(step);
      } else {
        // Fast & smooth slide-up exit
        if (root.current) {
          root.current.style.transition =
            "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s cubic-bezier(0.16, 1, 0.3, 1)";
          root.current.style.transform = "translateY(-100%)";
          root.current.style.opacity = "0";
        }
        exitTimeoutId = setTimeout(() => {
          setDone(true);
        }, 420);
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
      className="fixed inset-0 z-[200] bg-bg flex flex-col justify-between p-6 sm:p-10 text-main select-none pointer-events-none will-change-transform"
    >
      <div className="flex items-center justify-between w-full">
        <span className="font-latin font-bold text-sm sm:text-base tracking-tight text-main">
          Daly Dev
        </span>
        <span className="w-2 h-2 rounded-full bg-status-green animate-pulse" />
      </div>

      <div className="flex items-baseline justify-between w-full" dir="ltr">
        <span className="text-xs sm:text-sm font-mono text-muted tracking-wider uppercase">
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
