import type { ReactNode } from "react";
import SectionLabel from "./SectionLabel";
import Reveal from "./Reveal";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  label: string;
  labelLight?: boolean;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  /** On near-black backgrounds. */
  dark?: boolean;
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeading({
  label,
  labelLight = false,
  title,
  description,
  action,
  dark = false,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-5",
        align === "center" ? "items-center text-center" : "items-start",
        className
      )}
    >
      <Reveal>
        <SectionLabel light={labelLight}>{label}</SectionLabel>
      </Reveal>
      <Reveal
        delay={0.05}
        className={cn(
          "font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]",
          dark ? "text-base" : "text-ink"
        )}
      >
        {title}
      </Reveal>
      {description && (
        <Reveal
          delay={0.1}
          className={cn(
            "max-w-2xl text-base leading-relaxed",
            dark ? "text-base/60" : "text-ink/65"
          )}
        >
          {description}
        </Reveal>
      )}
      {action && <Reveal delay={0.15}>{action}</Reveal>}
    </div>
  );
}
