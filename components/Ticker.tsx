import { FingerprintIcon } from "./icons";
import { cn } from "@/lib/utils";

const ITEMS = [
  "Content Marketing",
  "Social Media Marketing",
  "Search Engine Optimization",
];

interface TickerProps {
  className?: string;
}

/**
 * Infinite horizontal marquee ticker. Near-black background, alternating
 * text labels separated by fingerprint icons. Pauses on hover.
 */
export default function Ticker({ className }: TickerProps) {
  const row = (ariaHidden: boolean) => (
    <ul
      className="marquee-track flex shrink-0 items-center gap-10 pr-10"
      aria-hidden={ariaHidden || undefined}
    >
      {ITEMS.map((label, i) => (
        <li key={`${ariaHidden}-${label}`} className="flex items-center gap-10">
          <span className="whitespace-nowrap font-display text-xl font-bold uppercase tracking-wide text-base/70 sm:text-2xl">
            {label}
          </span>
          <FingerprintIcon className="h-8 w-8 text-accent" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );

  return (
    <div className={cn("marquee overflow-hidden bg-ink py-5", className)}>
      <div className="flex w-max animate-marquee">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
