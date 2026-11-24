"use client";

import React, { ReactNode } from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Shared Motion Constants:
 * - Exponential ease-out curve (instant start, silky deceleration).
 * - Fast, crisp durations (0.45s text, 0.50s cards, 0.55s hairlines, 0.2s reduced).
 * - Calibrated viewport trigger with -90px margin and amount: 0.12 so animations
 *   ONLY fire when the user genuinely scrolls the element into view (no premature firing).
 */
export const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

export const DURATION_TEXT = 0.7;
export const DURATION_CARD = 0.7;
export const DURATION_HAIRLINE = 0.7;
export const DURATION_REDUCED = 0.01;

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.15,
  margin: "0px 0px -10% 0px",
};

export const GRID_VIEWPORT_CONFIG = {
  once: true,
  amount: "some" as const,
  margin: "0px 0px -5% 0px",
};

// =========================================================================
// Primitive 1: <Reveal> (Headings, Text Blocks & General Sections)
// =========================================================================

export interface RevealProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  yOffset?: number;
  className?: string;
  immediate?: boolean;
  as?: "div" | "h1" | "h2" | "h3" | "h4" | "p" | "span" | "section" | "article";
}

export function Reveal({
  children,
  delay = 0.07,
  duration = DURATION_TEXT,
  yOffset = 20,
  className,
  immediate = false,
  as = "div",
}: RevealProps) {
  const shouldReduce = useReducedMotion();
  const MotionTag = motion[as] || motion.div;

  const effectiveDelay = immediate ? (delay !== 0.07 ? delay : 0) : delay;

  const variants: Variants = {
    hidden: {
      opacity: shouldReduce ? 1 : 0,
      y: shouldReduce ? 0 : yOffset,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduce ? DURATION_REDUCED : duration,
        delay: shouldReduce ? 0 : effectiveDelay,
        ease: EASE_OUT_EXPO,
      },
    },
  };

  return (
    <MotionTag
      variants={variants}
      initial="hidden"
      animate={immediate ? "visible" : undefined}
      whileInView={immediate ? undefined : "visible"}
      viewport={immediate ? undefined : VIEWPORT_CONFIG}
      className={className}
    >
      {children}
    </MotionTag>
  );
}

// =========================================================================
// Primitive 2: <CardReveal> (Service Cards, Showcases, Pricing & Team)
// =========================================================================

export interface CardRevealProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  yOffset?: number;
  scaleOffset?: number;
  className?: string;
  immediate?: boolean;
}

export function CardReveal({
  children,
  delay = 0.07,
  duration = DURATION_CARD,
  yOffset = 20,
  scaleOffset = 1,
  className,
  immediate = false,
}: CardRevealProps) {
  const shouldReduce = useReducedMotion();

  const effectiveDelay = immediate ? (delay !== 0.07 ? delay : 0) : delay;

  const variants: Variants = {
    hidden: {
      opacity: shouldReduce ? 1 : 0,
      y: shouldReduce ? 0 : yOffset,
      scale: shouldReduce ? 1 : scaleOffset,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: shouldReduce ? DURATION_REDUCED : duration,
        delay: shouldReduce ? 0 : effectiveDelay,
        ease: EASE_OUT_EXPO,
      },
    },
  };

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      animate={immediate ? "visible" : undefined}
      whileInView={immediate ? undefined : "visible"}
      viewport={immediate ? undefined : VIEWPORT_CONFIG}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// =========================================================================
// Primitive 3: <StaggerGrid> & <StaggerItem> (Grids & Card Lists)
// =========================================================================

export interface StaggerGridProps {
  children: ReactNode;
  delay?: number;
  stagger?: number;
  className?: string;
  immediate?: boolean;
  as?: "div" | "ul" | "section";
}

export function StaggerGrid({
  children,
  delay = 0.05,
  stagger = 0.07,
  className,
  immediate = false,
  as = "div",
}: StaggerGridProps) {
  const MotionTag = motion[as] || motion.div;

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  return (
    <MotionTag
      variants={containerVariants}
      initial="hidden"
      animate={immediate ? "visible" : undefined}
      whileInView={immediate ? undefined : "visible"}
      viewport={immediate ? undefined : GRID_VIEWPORT_CONFIG}
      className={className}
    >
      {children}
    </MotionTag>
  );
}

export interface StaggerItemProps {
  children: ReactNode;
  className?: string;
  yOffset?: number;
  scaleOffset?: number;
  duration?: number;
  as?: "div" | "li";
}

export function StaggerItem({
  children,
  className,
  yOffset = 18,
  scaleOffset = 0.985,
  duration = DURATION_CARD,
  as = "div",
}: StaggerItemProps) {
  const shouldReduce = useReducedMotion();
  const MotionTag = motion[as] || motion.div;

  const itemVariants: Variants = {
    hidden: {
      opacity: 0,
      y: shouldReduce ? 0 : yOffset,
      scale: shouldReduce ? 1 : scaleOffset,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: shouldReduce ? DURATION_REDUCED : duration,
        ease: EASE_OUT_EXPO,
      },
    },
  };

  return (
    <MotionTag
      variants={itemVariants}
      style={{ willChange: "transform, opacity" }}
      className={className}
    >
      {children}
    </MotionTag>
  );
}

// =========================================================================
// Primitive 4: <HairlineReveal> (Architectural 1px Section Dividers)
// =========================================================================

export interface HairlineRevealProps {
  className?: string;
  delay?: number;
  duration?: number;
  orientation?: "horizontal" | "vertical";
  immediate?: boolean;
}

export function HairlineReveal({
  className,
  delay = 0.1,
  duration = DURATION_HAIRLINE,
  orientation = "horizontal",
  immediate = false,
}: HairlineRevealProps) {
  const shouldReduce = useReducedMotion();
  const isHorizontal = orientation === "horizontal";

  const variants: Variants = {
    hidden: {
      opacity: 0,
      scaleX: isHorizontal ? 0 : 1,
      scaleY: isHorizontal ? 1 : 0,
    },
    visible: {
      opacity: 1,
      scaleX: 1,
      scaleY: 1,
      transition: {
        duration: shouldReduce ? DURATION_REDUCED : duration,
        delay,
        ease: EASE_OUT_EXPO,
      },
    },
  };

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      animate={immediate ? "visible" : undefined}
      whileInView={immediate ? undefined : "visible"}
      viewport={immediate ? undefined : VIEWPORT_CONFIG}
      style={{
        willChange: "transform, opacity",
      }}
      className={cn(
        isHorizontal ? "origin-left rtl:origin-right" : "origin-top",
        className
      )}
      aria-hidden="true"
    />
  );
}
