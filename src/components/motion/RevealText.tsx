"use client";

import { Fragment, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface RevealTextProps {
  text: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  /** Play right away (hero) instead of on scroll. */
  immediate?: boolean;
  delay?: number;
  /** Highlight word by string match or index with Signal gradient */
  highlight?: string | number;
}

/** Word-by-word masked reveal. Splits by words, so Arabic letter joining is never broken. */
export function RevealText({
  text,
  as: Tag = "h2",
  className,
  immediate = false,
  delay = 0,
  highlight,
}: RevealTextProps) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(el.querySelectorAll(".rt-w > span"), {
        yPercent: 115,
        duration: 1,
        delay: delay + (immediate && document.documentElement.dataset.pre ? 1.5 : 0),
        ease: "power4.out",
        stagger: 0.06,
        scrollTrigger: immediate ? undefined : { trigger: el, start: "top 88%", once: true },
      });
    }, el);
    return () => ctx.revert();
  }, [text, immediate, delay]);

  const words = text.split(" ");

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {words.map((w, i) => {
        const isHighlighted =
          highlight !== undefined &&
          (typeof highlight === "number"
            ? i === highlight
            : w.replace(/[.,،]/g, "") === highlight.replace(/[.,،]/g, ""));

        return (
          <Fragment key={i}>
            <span className="rt-w" aria-hidden="true">
              <span
                className={cn(
                  isHighlighted && "text-accent font-bold"
                )}
              >
                {w}
              </span>
            </span>{" "}
          </Fragment>
        );
      })}
    </Tag>
  );
}
