"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  size?: "nav" | "footer";
  showText?: boolean;
  className?: string;
  markOnly?: boolean;
  animated?: boolean;
  tone?: "light" | "dark";
}

export function BrandLogo({
  size = "nav",
  showText = true,
  className,
  markOnly = false,
  animated = false,
  tone = "light",
}: BrandLogoProps) {
  const isFooter = size === "footer";
  const markSize = isFooter ? 34 : 26;
  const markSrc = tone === "light" ? "/brand/mark.png" : "/brand/mark-dark.png";
  const wordTone = tone === "light" ? "text-white" : "text-black";
  const animatedRootRef = useRef<HTMLSpanElement>(null);
  const animatedMarkRef = useRef<HTMLSpanElement>(null);
  const animatedWordRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = animatedRootRef.current;
    const mark = animatedMarkRef.current;
    const word = animatedWordRef.current;
    if (!animated || !root || !mark || !word || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const context = gsap.context(() => {
      gsap.set(mark, { autoAlpha: 1, scale: 1 });
      gsap.set(word, { autoAlpha: 0, y: 5 });
      gsap
        .timeline({ repeat: -1, repeatDelay: 0.8 })
        .to(mark, { autoAlpha: 0, scale: 0.7, duration: 0.38, ease: "power2.inOut" }, 1.8)
        .to(word, { autoAlpha: 1, y: 0, duration: 0.38, ease: "power2.inOut" }, "<")
        .to({}, { duration: 0.85 })
        .to(word, { autoAlpha: 0, y: -5, duration: 0.38, ease: "power2.inOut" })
        .to(mark, { autoAlpha: 1, scale: 1, duration: 0.38, ease: "power2.inOut" }, "<");
    }, root);

    return () => context.revert();
  }, [animated]);

  if (animated && showText && !markOnly) {
    return (
      <span
        ref={animatedRootRef}
        dir="ltr"
        className={cn("relative inline-flex h-8 w-24 shrink-0 items-center justify-start select-none", className)}
      >
        <span ref={animatedMarkRef} className="brand-logo-toggle__mark absolute start-0 inline-flex items-center justify-center">
          <Image
            src={markSrc}
            alt=""
            width={markSize}
            height={markSize}
            style={{ width: markSize, height: markSize }}
            className="shrink-0 object-contain"
            priority={!isFooter}
          />
        </span>
        <span ref={animatedWordRef} className={cn("brand-logo-toggle__word absolute inset-x-0 text-start font-latin text-[15px] font-bold leading-tight tracking-tight", wordTone)}>
          Daly Dev
        </span>
      </span>
    );
  }

  return (
    <span dir="ltr" className={cn("inline-flex select-none items-center gap-2.5", className)}>
      <span className="relative flex shrink-0 items-center justify-center">
        <Image
          src={markSrc}
          alt="Daly Dev"
          width={markSize}
          height={markSize}
          style={{ width: markSize, height: markSize }}
          className="shrink-0 object-contain"
          priority={!isFooter}
        />
      </span>

      {showText && !markOnly && (
        <span className="flex flex-col text-start">
          <span className={cn("font-latin font-bold leading-tight tracking-tight", wordTone, isFooter ? "text-lg" : "text-[15px]")}>
            Daly Dev
          </span>
          {isFooter && (
            <span className="mt-0.5 text-xs font-normal text-neutral-400">
              Software & Web Engineering Studio
            </span>
          )}
        </span>
      )}
    </span>
  );
}
