"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import { ensureGsap } from "@/lib/gsap";

let activeLenis: Lenis | null = null;

/** Pause site-wide Lenis while a modal/dialog owns scroll. */
export function stopSiteScroll() {
  activeLenis?.stop();
}

/** Resume site-wide Lenis after modal/dialog closes. */
export function startSiteScroll() {
  activeLenis?.start();
}

/** Scroll to an element using the shared site-wide Lenis instance when available. */
export function scrollToSection(target: string | HTMLElement | number) {
  if (activeLenis) {
    activeLenis.scrollTo(target, { duration: 1.1 });
    return;
  }

  const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "auto"
    : "smooth";

  if (typeof target === "number") {
    window.scrollTo({ top: target, behavior });
    return;
  }

  const element = typeof target === "string"
    ? document.querySelector<HTMLElement>(target)
    : target;
  element?.scrollIntoView({ behavior, block: "start" });
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    const { gsap, ScrollTrigger } = ensureGsap();
    const isDesktopWheel = window.matchMedia("(min-width: 768px)").matches;
    const lenis = new Lenis({
      duration: 1.1,
      easing: (time) => 1 - Math.pow(2, -10 * time),
      wheelMultiplier: 1,
      smoothWheel: isDesktopWheel,
      syncTouch: false,
      anchors: false,
      autoRaf: false,
    });

    activeLenis = lenis;

    const raf = (time: number) => lenis.raf(time * 1000);

    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    let isActive = true;
    document.fonts?.ready?.then(() => {
      if (!isActive) return;
      ScrollTrigger.refresh();
      scrollToHash(window.location.hash);
    });

    const getTargetForHash = (hash: string) => {
      if (!hash || hash === "#") return null;

      let id: string;
      try {
        id = decodeURIComponent(hash.slice(1));
      } catch {
        return null;
      }

      return document.getElementById(id);
    };

    function scrollToHash(hash: string) {
      const target = getTargetForHash(hash);
      if (target) lenis.scrollTo(target, { duration: 1.1 });
    }

    const onAnchorClick = (event: MouseEvent) => {
      const clicked = event.target;
      if (!(clicked instanceof Element)) return;

      const anchor = clicked.closest<HTMLAnchorElement>('a[href*="#"]');
      if (!anchor) return;

      const url = new URL(anchor.href, window.location.href);
      if (
        url.origin !== window.location.origin ||
        url.pathname !== window.location.pathname ||
        !url.hash
      ) return;

      const target = getTargetForHash(url.hash);
      if (!target) return;

      event.preventDefault();
      window.history.pushState(null, "", `${url.pathname}${url.search}${url.hash}`);
      lenis.scrollTo(target, { duration: 1.1 });
    };

    const onHistoryNavigation = () => scrollToHash(window.location.hash);

    document.addEventListener("click", onAnchorClick);
    window.addEventListener("popstate", onHistoryNavigation);

    let secondInitialHashFrame = 0;
    const initialHashFrame = window.requestAnimationFrame(() => {
      secondInitialHashFrame = window.requestAnimationFrame(() =>
        scrollToHash(window.location.hash)
      );
    });

    return () => {
      isActive = false;
      window.cancelAnimationFrame(initialHashFrame);
      window.cancelAnimationFrame(secondInitialHashFrame);
      document.removeEventListener("click", onAnchorClick);
      window.removeEventListener("popstate", onHistoryNavigation);

      lenis.off("scroll", ScrollTrigger.update);
      gsap.ticker.remove(raf);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();

      if (activeLenis === lenis) activeLenis = null;
    };
  }, []);

  return <>{children}</>;
}
