"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import {
  EASE_OUT_EXPO,
  DURATION_TEXT,
  DURATION_REDUCED,
  VIEWPORT_CONFIG,
} from "@/components/motion/Reveal";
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
 * Standardized RevealText component.
 * Uses Framer Motion with EASE_OUT_EXPO, GPU-only transforms, and mobile-proof viewport detection.
 * Strictly avoids tight clipping to preserve Arabic descenders and dots.
 */
export function RevealText({
  text,
  as: Tag = "h2",
  className,
  immediate = false,
  delay = 0.08,
  highlight,
}: RevealTextProps) {
  const shouldReduce = useReducedMotion();
  const MotionTag = motion[Tag] || motion.h2;

  const effectiveDelay = immediate ? (delay !== 0.08 ? delay : 0) : delay;

  const variants: Variants = {
    hidden: {
      opacity: 0,
      y: shouldReduce ? 0 : 16,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduce ? DURATION_REDUCED : DURATION_TEXT,
        delay: effectiveDelay,
        ease: EASE_OUT_EXPO,
      },
    },
  };

  const words = text.split(" ");

  return (
    <MotionTag
      variants={variants}
      initial="hidden"
      animate={immediate ? "visible" : undefined}
      whileInView={immediate ? undefined : "visible"}
      viewport={immediate ? undefined : VIEWPORT_CONFIG}
      style={{ willChange: "transform, opacity" }}
      className={className}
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
    </MotionTag>
  );
}
