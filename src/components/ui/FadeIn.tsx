"use client";

import { ReactNode, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  className?: string;
  immediate?: boolean;
}

/** Same API as before, now driven by GSAP + ScrollTrigger. */
export function FadeIn({
  children,
  delay = 0,
  duration = 0.55,
  direction = "up",
  className,
  immediate = false,
}: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const y = direction === "up" ? 32 : direction === "down" ? -32 : 0;
    const x = direction === "left" ? 32 : direction === "right" ? -32 : 0;

    const ctx = gsap.context(() => {
      gsap.from(el, {
        opacity: 0,
        x,
        y,
        delay: delay + (immediate && document.documentElement.dataset.pre ? 1.5 : 0),
        duration: duration + 0.35,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: immediate ? undefined : { trigger: el, start: "top 90%", once: true },
      });
    }, el);
    return () => ctx.revert();
  }, [delay, duration, direction, immediate]);

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  );
}
