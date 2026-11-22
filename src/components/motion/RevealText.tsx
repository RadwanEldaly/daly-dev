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
 * Clean RevealText component.
 * Highlights word in full text-main while the rest can be text-secondary.
 * Fade-up 600ms cubic-bezier(.16,1,.3,1).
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
        transitionDuration: "600ms",
        transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
        transitionDelay: `${delay}s`,
      }}
      className={cn(
        "transition-all",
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
