"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { ensureGsap } from "@/lib/gsap";

export function SmoothScroll() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    const { gsap, ScrollTrigger } = ensureGsap();
    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let refreshTimer: number | undefined;
    const refreshScrollTriggers = () => {
      window.clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 60);
    };

    document.fonts?.ready?.then(refreshScrollTriggers);

    // Completely disable Lenis on touch/mobile devices so mobile uses 100% native hardware momentum scrolling
    const isTouch = window.matchMedia("(pointer: coarse)").matches || "ontouchstart" in window;
    const isDesktop = window.matchMedia("(pointer: fine) and (min-width: 1024px)").matches;

    if (isReduced || isTouch || !isDesktop) {
      return () => {
        window.clearTimeout(refreshTimer);
      };
    }

    // Desktop only: ultra-light Lenis synced cleanly to GSAP ticker + ScrollTrigger
    const lenis = new Lenis({
      lerp: 0.12,
      wheelMultiplier: 1.0,
      touchMultiplier: 0,
      smoothWheel: true,
      syncTouch: false,
      infinite: false,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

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
      window.clearTimeout(refreshTimer);
      document.removeEventListener("click", onAnchorClick);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return null;
}
