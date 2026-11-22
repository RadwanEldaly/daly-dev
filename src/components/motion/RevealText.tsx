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
 * Mobile-proof RevealText component.
 * Highlights word in full text-main while the rest can be text-secondary.
 * Uses rootMargin: "60px 0px -15px 0px", threshold: 0.01, immediate viewport check, and 1200ms fallback.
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

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setIsVisible(true);
      return;
    }

    const el = ref.current;
    if (!el) return;

    // Immediate check if element is already within viewport
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight + 60 && rect.bottom > -60) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "60px 0px -15px 0px", threshold: 0.01 }
    );

    observer.observe(el);

    // Safety fallback timeout
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 1200);

    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, [immediate]);

  const words = text.split(" ");

  return (
    <Tag
      ref={ref}
      style={{
        transitionDuration: "450ms",
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
        transitionDelay: `${delay}s`,
      }}
      className={cn(
        "transition-[opacity,transform]",
        isVisible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-4 motion-reduce:opacity-100 motion-reduce:translate-y-0",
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
            className={cn(
              isHighlighted
                ? "text-main font-semibold"
                : "text-secondary font-semibold"
            )}
          >
            {w}{" "}
          </span>
        );
      })}
    </Tag>
  );
}
