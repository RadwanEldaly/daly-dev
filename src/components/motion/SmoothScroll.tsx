"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export function SmoothScroll() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Completely disable Lenis on touch/mobile devices so mobile uses 100% native hardware momentum scrolling
    const isTouch = window.matchMedia("(pointer: coarse)").matches || "ontouchstart" in window;
    const isDesktop = window.matchMedia("(pointer: fine) and (min-width: 1024px)").matches;

    if (isReduced || isTouch || !isDesktop) return;

    // Desktop only: ultra-light, crisp Lenis setup
    const lenis = new Lenis({
      lerp: 0.14,
      wheelMultiplier: 1.0,
      touchMultiplier: 0,
      smoothWheel: true,
      syncTouch: false,
      infinite: false,
    });

    let animationFrameId: number;
    function raf(time: number) {
      lenis.raf(time);
      animationFrameId = requestAnimationFrame(raf);
    }
    animationFrameId = requestAnimationFrame(raf);

    // Smooth scroll for anchor clicks with offset 5rem (80px)
    const onAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href*="#"]');
      if (!target) return;
      const url = new URL(target.href, window.location.href);
      if (url.pathname !== window.location.pathname || !url.hash) return;
      const element = document.querySelector(url.hash);
      if (element) {
        e.preventDefault();
        lenis.scrollTo(element as HTMLElement, { offset: -80 });
      }
    };
    document.addEventListener("click", onAnchorClick);

    return () => {
      document.removeEventListener("click", onAnchorClick);
      cancelAnimationFrame(animationFrameId);
      lenis.destroy();
    };
  }, []);

  return null;
}
