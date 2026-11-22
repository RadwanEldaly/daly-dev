"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface RevealTextProps {
  text: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  immediate?: boolean;
  delay?: number;
  highlight?: string | number;
}

/**
 * Simplified RevealText component.
 * Single-element fade-up without complex word-splitting or GSAP.
 * Renders highlighted text in solid primary brand blue (no gradients).
 */
export function RevealText({
  text,
  as: Tag = "h2",
  className,
  immediate = false,
  delay = 0,
  highlight,
}: RevealTextProps) {
  const ref = useRef<HTMLHeadingElement>(null);
  const [isVisible, setIsVisible] = useState(immediate);

  useEffect(() => {
    if (immediate) {
      setIsVisible(true);
      return;
    }

    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIsVisible(true);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -30px 0px", threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [immediate]);

  const words = text.split(" ");

  return (
    <Tag
      ref={ref}
      style={{
        transitionDuration: "400ms",
        transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
        transitionDelay: `${delay}s`,
      }}
      className={cn(
        "transition-all",
        isVisible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-3 motion-reduce:opacity-100 motion-reduce:translate-y-0",
        className
      )}
    >
      {words.map((w, i) => {
        const isHighlighted =
          highlight !== undefined &&
          (typeof highlight === "number"
            ? i === highlight
            : w.replace(/[.,،]/g, "") === highlight.replace(/[.,،]/g, ""));

        return (
          <span
            key={i}
            className={cn(isHighlighted && "text-brand font-bold")}
          >
            {w}{" "}
          </span>
        );
      })}
    </Tag>
  );
}
