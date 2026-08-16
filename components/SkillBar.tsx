"use client";

import { motion, useReducedMotion } from "framer-motion";

interface SkillBarProps {
  label: string;
  percent: number;
}

/** Animated skill/progress bar that fills to `percent` when scrolled into view. */
export default function SkillBar({ label, percent }: SkillBarProps) {
  const reduce = useReducedMotion();
  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="font-medium text-ink">{label}</span>
        <span className="font-display font-bold text-accent">{percent}%</span>
      </div>
      <div
        className="h-2.5 w-full overflow-hidden rounded-full bg-ink/10"
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label}
      >
        <motion.div
          className="h-full rounded-full bg-accent"
          initial={{ width: reduce ? `${percent}%` : "0%" }}
          whileInView={{ width: `${percent}%` }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}
