"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * Follower cursor + magnetic buttons. Mouse devices only.
 * Add `data-magnetic` to any element to make it magnetic.
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const el = dot.current;
    if (!el) return;

    const x = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3" });
    const y = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3" });
    let isVisible = false;

    const move = (e: MouseEvent) => {
      if (!isVisible) {
        isVisible = true;
        gsap.to(el, { opacity: 1, duration: 0.2 });
      }
      x(e.clientX);
      y(e.clientY);
      const t = e.target as HTMLElement;
      const hot = t.closest("a,button,[data-hover]");
      gsap.to(el, { scale: hot ? 2.5 : 1, duration: 0.3, overwrite: "auto" });

      const mag = t.closest<HTMLElement>("[data-magnetic]");
      if (mag) {
        const r = mag.getBoundingClientRect();
        gsap.to(mag, {
          x: (e.clientX - r.left - r.width / 2) * 0.25,
          y: (e.clientY - r.top - r.height / 2) * 0.35,
          duration: 0.4,
        });
      }
    };
    const leave = (e: MouseEvent) => {
      const mag = (e.target as HTMLElement).closest?.<HTMLElement>("[data-magnetic]");
      if (mag) gsap.to(mag, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1,0.4)" });
    };

    const mouseOut = (e: MouseEvent) => {
      if (!e.relatedTarget) {
        isVisible = false;
        gsap.to(el, { opacity: 0, duration: 0.2 });
      }
    };

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseout", leave);
    document.addEventListener("mouseleave", mouseOut);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseout", leave);
      document.removeEventListener("mouseleave", mouseOut);
    };
  }, []);

  return (
    <div
      ref={dot}
      aria-hidden="true"
      className="fixed left-[-6px] top-[-6px] w-3 h-3 rounded-full bg-[#5B86FF] border border-[#19E3C8]/80 shadow-[0_0_10px_rgba(25,227,200,0.6)] pointer-events-none z-[150] opacity-0"
    />
  );
}
