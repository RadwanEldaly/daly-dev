"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/** Slim digital marquee strip with hairline borders and cyan separators. */
export function Marquee({ items }: { items: string[] }) {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = track.current!;
    const tween = gsap.to(el, { xPercent: -50, repeat: -1, duration: 28, ease: "none" });

    let last = window.scrollY;
    const onScroll = () => {
      const v = Math.abs(window.scrollY - last);
      last = window.scrollY;
      tween.timeScale(1 + Math.min(v, 40) * 0.15);
    };
    const relax = () => {
      tween.timeScale(gsap.utils.interpolate(tween.timeScale(), 1, 0.06));
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    gsap.ticker.add(relax);
    return () => {
      window.removeEventListener("scroll", onScroll);
      gsap.ticker.remove(relax);
      tween.kill();
    };
  }, []);

  const row = [...items, ...items];
  return (
    <div
      className="overflow-hidden bg-[#0B1330] text-[#EEF3FF] py-2.5 sm:py-3 select-none border-y border-[rgba(120,160,255,0.14)] shadow-xs"
      aria-hidden="true"
      dir="ltr"
    >
      <div
        ref={track}
        className="flex w-max font-mono text-xs sm:text-sm font-bold uppercase tracking-widest relative z-10"
      >
        {[...row, ...row].map((t, i) => (
          <span key={i} className="flex items-center whitespace-nowrap">
            <span className="px-5 sm:px-7 text-[#EEF3FF]">{t}</span>
            <span className="text-[#19E3C8] text-xs font-normal">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
