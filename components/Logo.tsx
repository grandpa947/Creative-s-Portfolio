import Link from "next/link";
import Image from "next/image";
import { FingerprintIcon } from "./icons";
import { cn } from "@/lib/utils";

interface LogoProps {
  /** Render the logo as a link to the homepage (default true). */
  href?: boolean;
  /** Dark variant for use on near-black backgrounds (light text). */
  dark?: boolean;
  className?: string;
  /** Id used to label the decorative <title> uniquely when repeated. */
  id?: string;
  /** Use the real brand mark (public/images/logo.png) instead of the SVG fingerprint. */
  useImage?: boolean;
  /** Size of the mark above the wordmark, in the same units as Tailwind h-/w- classes. */
  markSize?: string;
}

const MARK_IMAGE = "/images/logo.png";

/**
 * The "Designed by Touch" logo lockup:
 * an orange fingerprint mark above a black serif "Designed by Touch"
 * wordmark with the handwritten-script orange "by" nested between the words.
 * Uses the real brand mark (public/images/logo.png) by default,
 * falling back to the SVG fingerprint icon when `useImage` is false.
 */
export default function Logo({
  href = true,
  dark = false,
  className,
  id = "logo",
  useImage = true,
  markSize = "h-9 w-9",
}: LogoProps) {
  const wordClass = dark ? "text-base" : "text-ink";

  const mark = useImage ? (
    // Real brand mark — a square (1:1) PNG served via next/image.
    <Image
      src={MARK_IMAGE}
      alt="Designed by Touch fingerprint mark"
      width={1254}
      height={1254}
      priority={false}
      className={cn(markSize, "object-contain", className)}
    />
  ) : (
    <FingerprintIcon
      className={cn(markSize, "text-accent", className)}
      aria-hidden="true"
    />
  );

  const lockup = (
    <span className="flex flex-col items-center gap-1">
      {mark}
      <span className="flex items-baseline justify-center gap-1 font-display">
        <span className={cn("text-xl font-bold tracking-tight sm:text-2xl", wordClass)}>
          Designed
        </span>
        <span className="script-accent -rotate-3 text-xl sm:text-2xl" aria-hidden="true">
          by
        </span>
        <span className={cn("text-xl font-bold tracking-tight sm:text-2xl", wordClass)}>
          Touch
        </span>
      </span>
      <svg className="sr-only" aria-hidden="true" focusable="false">
        <title>{id}</title>
      </svg>
    </span>
  );

  if (!href) return <span className="inline-flex">{lockup}</span>;

  return (
    <Link
      href="/"
      className={cn("group inline-flex", className)}
      aria-label="Designed by Touch — home"
    >
      {lockup}
    </Link>
  );
}
