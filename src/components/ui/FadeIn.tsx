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
 * Viewport configured with -90px margin so it only triggers when visibly scrolled into view.
 */
export function FadeIn({
  children,
  delay = 0.1,
  duration,
  className,
  immediate = false,
  direction = "up",
}: FadeInProps) {
  const yOffset = direction === "none" ? 0 : direction === "down" ? -16 : 16;

  return (
    <Reveal
      delay={immediate ? (delay !== 0.1 ? delay : 0) : delay}
      duration={duration}
      yOffset={yOffset}
      className={className}
      immediate={immediate}
    >
      {children}
    </Reveal>
  );
}
