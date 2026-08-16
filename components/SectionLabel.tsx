import { FingerprintIcon } from "./icons";
import { cn } from "@/lib/utils";

interface SectionLabelProps {
  children: string;
  className?: string;
  /** Light theme for use on near-black backgrounds. */
  light?: boolean;
  icon?: boolean;
}

/** Small eyebrow pill label used at the top of each section. */
export default function SectionLabel({
  children,
  className,
  light = false,
  icon = true,
}: SectionLabelProps) {
  return (
    <span
      className={cn(
        "pill-label",
        light && "border-accent/40 bg-accent/15 text-accent-light",
        className
      )}
    >
      {icon && <FingerprintIcon className="h-4 w-4 text-accent" aria-hidden="true" />}
      {children}
    </span>
  );
}
