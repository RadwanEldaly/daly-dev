"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface BlurRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  yOffset?: number;
}

export function BlurReveal({
  children,
  className,
  delay = 0,
  duration = 0.65,
  yOffset = 24,
}: BlurRevealProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: yOffset,
        filter: "blur(8px)",
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
      }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
