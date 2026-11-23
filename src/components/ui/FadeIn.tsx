"use client";

import { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  className?: string;
  immediate?: boolean;
}

/**
 * Standardized FadeIn component built on top of the unified Reveal primitive.
 * Pure GPU-only transform and opacity with EASE_OUT_EXPO.
 * Viewport amount="some" ensures immediate, reliable mobile triggering.
 */
export function FadeIn({
  children,
  delay = 0,
  duration,
  className,
  immediate = false,
  direction = "up",
}: FadeInProps) {
  const yOffset = direction === "none" ? 0 : direction === "down" ? -14 : 14;

  return (
    <Reveal
      delay={delay}
      duration={duration}
      yOffset={yOffset}
      className={className}
      immediate={immediate}
    >
      {children}
    </Reveal>
  );
}
