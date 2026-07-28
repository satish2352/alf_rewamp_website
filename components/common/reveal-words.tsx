"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export type WordSegment = {
  text: string;
  /* Colour/weight applied to every word in this segment */
  className?: string;
};

type Props = {
  segments: WordSegment[];
  className?: string;
  delay?: number;
  stagger?: number;
};

/**
 * Headline that lifts into place one word at a time. Words stay as real
 * inline text nodes separated by spaces, so the line still wraps naturally.
 */
export function RevealWords({
  segments,
  className,
  delay = 0,
  stagger = 0.05,
}: Props) {
  const reduce = useReducedMotion();
  let order = 0;

  return (
    <span className={cn(className)}>
      {segments.map((segment, si) => (
        <span key={si} className={segment.className}>
          {segment.text.split(" ").map((word) => {
            const index = order++;
            return (
              <span key={`${si}-${index}`}>
                <motion.span
                  className="inline-block"
                  initial={reduce ? false : { opacity: 0, y: "0.45em" }}
                  whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "0px 0px -80px 0px" }}
                  transition={{
                    duration: 0.8,
                    ease: "easeOut",
                    delay: delay + index * stagger,
                  }}
                >
                  {word}
                </motion.span>{" "}
              </span>
            );
          })}
        </span>
      ))}
    </span>
  );
}
