import type { Metadata } from "next";
import Link from "next/link";
import { FingerprintIcon } from "@/components/icons";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you're looking for doesn't exist. Return to Designed by Touch.",
};

export default function NotFound() {
  return (
    <section className="dot-grid bg-base" aria-label="Page not found">
      <div className="shell flex flex-col items-center py-24 text-center lg:py-32">
        <FingerprintIcon className="h-16 w-16 text-accent" aria-hidden="true" />
        <p className="mt-6 font-display text-7xl font-bold text-ink sm:text-8xl">404</p>
        <h1 className="mt-4 font-display text-3xl font-bold text-ink sm:text-4xl">
          Page not found
        </h1>
        <p className="mt-4 max-w-md text-base leading-relaxed text-ink/65">
          Looks like this page took a wrong turn. Let&apos;s get you back on track.
        </p>
        <Link href="/" className="btn-accent mt-8">
          Go Home
        </Link>
        <a href={SITE.phoneHref} className="mt-4 text-sm font-semibold text-accent">
          {SITE.phone}
        </a>
      </div>
    </section>
  );
}
