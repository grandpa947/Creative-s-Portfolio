"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { PhoneIcon } from "./icons";

/**
 * Fixed, sticky "Get A Quote" CTA bar shown on mobile viewports only.
 * Links to the contact section and offers a direct tel: call.
 */
export default function StickyCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-ink/95 px-4 py-3 backdrop-blur transition-transform duration-300 md:hidden ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="flex items-center gap-3">
        <a
          href={SITE.phoneHref}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-accent/15 text-accent"
          aria-label={`Call us at ${SITE.phone}`}
        >
          <PhoneIcon className="h-5 w-5" />
        </a>
        <Link
          href="/#contact"
          className="btn-accent flex-1 py-3.5 text-base"
          aria-label="Get a quote"
        >
          Get A Quote
        </Link>
      </div>
    </div>
  );
}
