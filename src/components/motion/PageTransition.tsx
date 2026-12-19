"use client";

import { useCallback, useEffect, useLayoutEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { gsap } from "gsap";

const TRANSITION_STORAGE_KEY = "daly-page-transition-target";

export function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const curtainRef = useRef<HTMLDivElement>(null);
  const initialPathRef = useRef(pathname);
  const targetPathRef = useRef<string | null>(null);
  const isTransitioningRef = useRef(false);

  const revealNextPage = useCallback(() => {
    const curtain = curtainRef.current;
    if (!curtain) return;

    gsap.killTweensOf(curtain);
    gsap.set(curtain, {
      autoAlpha: 1,
      yPercent: 0,
      rotation: 0,
      transformOrigin: "top right",
    });
    gsap.to(curtain, {
      yPercent: -112,
      rotation: -5,
      duration: 0.78,
      ease: "power4.inOut",
      onComplete: () => {
        gsap.set(curtain, { autoAlpha: 0 });
        isTransitioningRef.current = false;
      },
    });
  }, []);

  useLayoutEffect(() => {
    if (initialPathRef.current !== pathname) {
      initialPathRef.current = pathname;
      return;
    }

    const curtain = curtainRef.current;
    if (!curtain) return;

    let pendingTarget: string | null = null;
    try {
      pendingTarget = window.sessionStorage.getItem(TRANSITION_STORAGE_KEY);
    } catch {}

    if (!pendingTarget) return;

    if (pendingTarget === pathname) {
      targetPathRef.current = null;
      revealNextPage();
    } else {
      try {
        window.sessionStorage.removeItem(TRANSITION_STORAGE_KEY);
      } catch {}
      isTransitioningRef.current = false;
    }
  }, [pathname, revealNextPage]);

  useEffect(() => {
    if (!targetPathRef.current || pathname !== targetPathRef.current) return;

    targetPathRef.current = null;
    try {
      window.sessionStorage.removeItem(TRANSITION_STORAGE_KEY);
    } catch {}
    revealNextPage();
  }, [pathname, revealNextPage]);

  useEffect(() => {
    const handleDocumentClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest<HTMLAnchorElement>("a[href]");
      if (!anchor || anchor.hasAttribute("download") || anchor.target === "_blank" || anchor.dataset.noTransition !== undefined) return;

      const destination = new URL(anchor.href, window.location.href);
      if (destination.origin !== window.location.origin || destination.pathname === pathname) return;

      event.preventDefault();
      if (isTransitioningRef.current) return;
      const curtain = curtainRef.current;
      if (!curtain) {
        router.push(`${destination.pathname}${destination.search}${destination.hash}`);
        return;
      }

      isTransitioningRef.current = true;
      targetPathRef.current = destination.pathname;
      try {
        window.sessionStorage.setItem(TRANSITION_STORAGE_KEY, destination.pathname);
      } catch {}

      gsap.killTweensOf(curtain);
      gsap.set(curtain, {
        autoAlpha: 1,
        yPercent: 112,
        rotation: 6,
        transformOrigin: "bottom left",
      });
      gsap.to(curtain, {
        yPercent: 0,
        rotation: 0,
        duration: 0.72,
        ease: "power4.inOut",
        onComplete: () => {
          router.push(`${destination.pathname}${destination.search}${destination.hash}`);
        },
      });
    };

    document.addEventListener("click", handleDocumentClick, true);
    return () => document.removeEventListener("click", handleDocumentClick, true);
  }, [pathname, revealNextPage, router]);

  return (
    <div ref={curtainRef} className="page-transition-curtain" aria-hidden="true">
      <span className="page-transition-curtain__wordmark">Daly Dev</span>
      <span className="page-transition-curtain__line" />
    </div>
  );
}
