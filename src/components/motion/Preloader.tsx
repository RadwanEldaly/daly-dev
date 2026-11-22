"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

/**
 * Preloader client component.
 * Full-screen overlay in page background color (bg-bg).
 * Counter 0 -> 100 (dir="ltr", tabular-nums, western digits) + wordmark "Daly Dev".
 * Total duration <= 1.6s (~1.1s count + ~0.5s slide/fade).
 * Runs once per session via sessionStorage key "daly-preloader-seen".
 * Skips for prefers-reduced-motion.
 */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    // 1. Skip if reduced motion or already seen in this session
    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let isSeen = false;
    try {
      isSeen = sessionStorage.getItem("daly-preloader-seen") === "1";
    } catch {
      // ignore
    }

    if (isReduced || isSeen) {
      delete document.documentElement.dataset.pre;
      document.documentElement.setAttribute("data-preloader", "skip");
      setDone(true);
      return;
    }

    try {
      sessionStorage.setItem("daly-preloader-seen", "1");
    } catch {
      // ignore
    }
    document.documentElement.dataset.pre = "1";

    const counter = { val: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        delete document.documentElement.dataset.pre;
        document.documentElement.dataset.ready = "1";
        setDone(true);
      },
    });

    // Counter: 0 -> 100 in ~1.1s with power2.inOut
    tl.to(counter, {
      val: 100,
      duration: 1.1,
      ease: "power2.inOut",
      onUpdate: () => {
        if (num.current) {
          num.current.textContent = String(Math.round(counter.val));
        }
      },
    });

    // Slide-up / fade out: ~0.5s (total duration <= 1.6s)
    tl.to(
      root.current,
      {
        yPercent: -100,
        opacity: 0.95,
        duration: 0.5,
        ease: "power3.inOut",
      },
      "+=0.02"
    );

    return () => {
      tl.kill();
    };
  }, []);

  if (done) return null;

  return (
    <div
      id="site-preloader"
      ref={root}
      aria-hidden="true"
      className="fixed inset-0 z-[200] bg-bg flex flex-col justify-between p-6 sm:p-10 text-main select-none"
    >
      <div className="flex items-center justify-between w-full">
        <span className="font-latin font-bold text-sm sm:text-base tracking-tight text-main">
          Daly Dev
        </span>
        <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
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
