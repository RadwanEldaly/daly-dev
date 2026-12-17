"use client";

import { useEffect } from "react";
import { ensureGsap } from "@/lib/gsap";

export function SmoothScroll() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    const { ScrollTrigger } = ensureGsap();
    let refreshTimer: number | undefined;
    const refreshScrollTriggers = () => {
      window.clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 60);
    };

    const getTargetForHash = (hash: string) => {
      if (!hash || hash === "#") return;

      let id: string;
      try {
        id = decodeURIComponent(hash.slice(1));
      } catch {
        return;
      }

      return document.getElementById(id);
    };

    const scrollToHash = (hash: string, behavior: ScrollBehavior) => {
      getTargetForHash(hash)?.scrollIntoView({ block: "start", behavior });
    };

    document.fonts?.ready?.then(() => {
      refreshScrollTriggers();
      scrollToHash(window.location.hash, "auto");
    });

    // Handle each same-page hash once and preserve it in browser history.
    const onAnchorClick = (e: MouseEvent) => {
      const clicked = e.target;
      if (!(clicked instanceof Element)) return;
      const target = clicked.closest<HTMLAnchorElement>('a[href*="#"]');
      if (!target) return;
      const url = new URL(target.href, window.location.href);
      if (url.pathname !== window.location.pathname || !url.hash) return;
      if (!getTargetForHash(url.hash)) return;

      e.preventDefault();
      window.history.pushState(null, "", `${url.pathname}${url.search}${url.hash}`);
      const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth";
      scrollToHash(url.hash, behavior);
    };

    const onHistoryNavigation = () => {
      const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth";
      scrollToHash(window.location.hash, behavior);
    };

    document.addEventListener("click", onAnchorClick);
    window.addEventListener("popstate", onHistoryNavigation);

    let secondInitialHashFrame = 0;
    const initialHashFrame = window.requestAnimationFrame(() => {
      secondInitialHashFrame = window.requestAnimationFrame(() =>
        scrollToHash(window.location.hash, "auto")
      );
    });

    return () => {
      window.clearTimeout(refreshTimer);
      window.cancelAnimationFrame(initialHashFrame);
      window.cancelAnimationFrame(secondInitialHashFrame);
      document.removeEventListener("click", onAnchorClick);
      window.removeEventListener("popstate", onHistoryNavigation);
    };
  }, []);

  return null;
}
