"use client";

import { useCallback, useEffect, useLayoutEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { gsap } from "gsap";
import { BrandLogo } from "@/components/ui/BrandLogo";

const TRANSITION_STORAGE_KEY = "daly-page-transition-target";
const TRANSITION_DURATION = 0.42;

export function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const curtainRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);
  const initialPathRef = useRef(pathname);
  const targetPathRef = useRef<string | null>(null);
  const browserTargetPathRef = useRef<string | null>(null);
  const isTransitioningRef = useRef(false);

  const revealNextPage = useCallback(() => {
    const curtain = curtainRef.current;
    const line = lineRef.current;
    if (!curtain) return;

    gsap.killTweensOf(curtain);
    if (line) {
      gsap.killTweensOf(line);
      gsap.to(line, { scaleX: 0, duration: 0.18, ease: "power2.in" });
    }

    gsap.set(curtain, {
      autoAlpha: 1,
      yPercent: 0,
      rotation: 0,
      transformOrigin: "top center",
    });
    gsap.to(curtain, {
      yPercent: -105,
      duration: TRANSITION_DURATION,
      ease: "power3.inOut",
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
      try {
        window.sessionStorage.removeItem(TRANSITION_STORAGE_KEY);
      } catch {}
      revealNextPage();
    } else {
      try {
        window.sessionStorage.removeItem(TRANSITION_STORAGE_KEY);
      } catch {}
      isTransitioningRef.current = false;
    }
  }, [pathname, revealNextPage]);

  useEffect(() => {
    if (targetPathRef.current === pathname) {
      targetPathRef.current = null;
      try {
        window.sessionStorage.removeItem(TRANSITION_STORAGE_KEY);
      } catch {}
      revealNextPage();
      return;
    }

    if (browserTargetPathRef.current === pathname) {
      browserTargetPathRef.current = null;
      revealNextPage();
    }
  }, [pathname, revealNextPage]);

  useEffect(() => {
    const handlePopState = () => {
      const nextPath = window.location.pathname;
      if (nextPath === pathname || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const curtain = curtainRef.current;
      if (!curtain) return;

      browserTargetPathRef.current = nextPath;
      isTransitioningRef.current = true;
      gsap.killTweensOf(curtain);
      gsap.set(curtain, {
        autoAlpha: 1,
        yPercent: 0,
        rotation: 0,
        transformOrigin: "top center",
      });
      if (lineRef.current) {
        gsap.killTweensOf(lineRef.current);
        gsap.fromTo(lineRef.current, { scaleX: 0 }, {
          scaleX: 1,
          duration: 0.2,
          ease: "power2.out",
        });
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [pathname]);

  useEffect(() => {
    const handleDocumentClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest<HTMLAnchorElement>("a[href]");
      if (
        !anchor ||
        anchor.hasAttribute("download") ||
        anchor.target === "_blank" ||
        anchor.dataset.noTransition !== undefined
      ) return;

      const destination = new URL(anchor.href, window.location.href);
      if (destination.origin !== window.location.origin || destination.pathname === pathname) return;

      event.preventDefault();
      if (isTransitioningRef.current) return;

      const curtain = curtainRef.current;
      if (!curtain) {
        router.push(destination.pathname + destination.search + destination.hash);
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
        yPercent: 105,
        rotation: 0,
        transformOrigin: "bottom center",
      });

      if (lineRef.current) {
        gsap.killTweensOf(lineRef.current);
        gsap.fromTo(lineRef.current, { scaleX: 0 }, {
          scaleX: 1,
          duration: TRANSITION_DURATION,
          ease: "power2.out",
        });
      }

      gsap.to(curtain, {
        yPercent: 0,
        duration: TRANSITION_DURATION,
        ease: "power3.inOut",
        onComplete: () => {
          router.push(destination.pathname + destination.search + destination.hash);
        },
      });
    };

    document.addEventListener("click", handleDocumentClick, true);
    return () => document.removeEventListener("click", handleDocumentClick, true);
  }, [pathname, router]);

  return (
    <div ref={curtainRef} className="page-transition-curtain" aria-hidden="true">
      <BrandLogo tone="light" size="nav" />
      <span ref={lineRef} className="page-transition-curtain__line" />
    </div>
  );
}
