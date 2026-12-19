"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform, useSpring } from "motion/react";

interface ScrollImageRevealProps {
  children: ReactNode;
  className?: string;
}

/**
 * Finlytix-style smooth GPU-only scroll reveal for project screenshots & media frames:
 * gently settles scale (1.06 -> 1.0) and vertical offset (18px -> 0) as the element enters viewport.
 * Respects prefers-reduced-motion.
 */
export function ScrollImageReveal({ children, className }: ScrollImageRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.6,
  });

  const scale = useTransform(smoothProgress, [0, 1], [1.06, 1]);
  const y = useTransform(smoothProgress, [0, 1], [18, 0]);
  const opacity = useTransform(smoothProgress, [0, 0.35], [0.72, 1]);

  if (shouldReduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      <motion.div
        style={{ scale, y, opacity }}
        className="relative h-full w-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}
