"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

type Direction = "left" | "right" | "up" | "bottom-right";

// Travel distance per direction — kept short so the motion reads as a settle,
// not a slide-show transition.
const offsets: Record<Direction, { x: number; y: number }> = {
  left: { x: -56, y: 0 },
  right: { x: 56, y: 0 },
  up: { x: 0, y: 40 },
  "bottom-right": { x: 44, y: 56 },
};

type Props = {
  children: React.ReactNode;
  from?: Direction;
  delay?: number;
  duration?: number;
  className?: string;
};

export function SlideIn({
  children,
  from = "up",
  delay = 0,
  duration = 0.8,
  className,
}: Props) {
  const reduce = useReducedMotion();
  const offset = offsets[from];

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, ...offset }}
      whileInView={reduce ? undefined : { opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration, ease: "easeOut", delay }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
