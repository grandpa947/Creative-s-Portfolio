"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Delay in seconds before the reveal starts (for staggering). */
  delay?: number;
  /** Direction the element slides in from. */
  from?: "up" | "left" | "right" | "none";
  as?: "div" | "li" | "article" | "figure";
}

const offsets: Record<string, { x: number; y: number }> = {
  up: { x: 0, y: 32 },
  left: { x: -32, y: 0 },
  right: { x: 32, y: 0 },
  none: { x: 0, y: 0 },
};

/**
 * Scroll-reveal wrapper using Framer Motion. Respects prefers-reduced-motion.
 */
export default function Reveal({
  children,
  className,
  delay = 0,
  from = "up",
  as = "div",
}: RevealProps) {
  const reduce = useReducedMotion();
  const offset = reduce ? { x: 0, y: 0 } : offsets[from];
  const Tag = motion[as] as typeof motion.div;

  return (
    <Tag
      className={className}
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
}
