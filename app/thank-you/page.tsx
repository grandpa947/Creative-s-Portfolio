import type { Metadata } from "next";
import Link from "next/link";
import { FingerprintIcon } from "@/components/icons";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Thank You",
  description: "Thank you for contacting Designed by Touch. We'll be in touch within 24 hours.",
};

export default function ThankYouPage({
  searchParams,
}: {
  searchParams: { type?: string };
}) {
  const type = searchParams.type === "newsletter" ? "newsletter subscription" : "enquiry";

  return (
    <section className="dot-grid bg-base" aria-label="Thank you">
      <div className="shell flex flex-col items-center py-24 text-center lg:py-32">
        <span className="flex h-20 w-20 items-center justify-center rounded-full bg-accent/10 text-accent">
          <FingerprintIcon className="h-10 w-10" aria-hidden="true" />
        </span>
        <h1 className="mt-8 max-w-2xl font-display text-4xl font-bold leading-tight text-ink sm:text-5xl">
          Thank you for your{" "}
          <span className="script-accent" aria-hidden="true">
            {type === "newsletter subscription" ? "subscription" : "message"}
          </span>
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-ink/65">
          We&apos;ve received your {type}. A member of our team will get back to you within 24
          hours. In the meantime, feel free to explore more of our work.
        </p>
        <div className="mt-8">
          <p className="text-sm text-ink/60">Or reach us directly:</p>
          <a href={SITE.phoneHref} className="mt-2 inline-block font-display text-xl font-bold text-accent">
            {SITE.phone}
          </a>
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/" className="btn-accent">
            Back Home
          </Link>
          <Link href="/projects" className="btn-outline">
            View Our Work
          </Link>
        </div>
      </div>
    </section>
  );
}
