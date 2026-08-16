"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Logo from "./Logo";
import { NAV_LINKS, SITE, SOCIALS } from "@/lib/site";
import { SocialIcon } from "./social";
import { ArrowRightIcon, CloseIcon, MailIcon, MenuIcon, PhoneIcon, PinIcon } from "./icons";
import { cn } from "@/lib/utils";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      {/* Utility bar — near-black */}
      <div className="hidden bg-ink text-base/80 md:block">
        <div className="shell flex items-center justify-between py-2.5 text-xs">
          <ul className="flex items-center gap-6">
            <li>
              <a href={SITE.phoneHref} className="inline-flex items-center gap-2 hover:text-accent-light">
                <PhoneIcon className="h-4 w-4 text-accent" aria-hidden="true" />
                {SITE.phone}
              </a>
            </li>
            <li>
              <a href={SITE.emailHref} className="inline-flex items-center gap-2 hover:text-accent-light">
                <MailIcon className="h-4 w-4 text-accent" aria-hidden="true" />
                {SITE.email}
              </a>
            </li>
            <li>
              <span className="inline-flex items-center gap-2">
                <PinIcon className="h-4 w-4 text-accent" aria-hidden="true" />
                {SITE.address}
              </span>
            </li>
          </ul>
          <ul className="flex items-center gap-4">
            {SOCIALS.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="text-base/70 transition-colors hover:text-accent"
                >
                  <SocialIcon name={s.icon} className="h-4 w-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Main nav */}
      <div
        className={cn(
          "border-b border-line bg-base/95 backdrop-blur transition-shadow",
          scrolled && "shadow-sm"
        )}
      >
        <div className="shell flex items-center justify-between py-4">
          <Logo />

          <nav aria-label="Main navigation" className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-ink/80 transition-colors hover:text-accent"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/#contact" className="btn-accent hidden sm:inline-flex">
              Get A Quote
              <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink lg:hidden"
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? (
                <CloseIcon className="h-5 w-5" aria-hidden="true" />
              ) : (
                <MenuIcon className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          className={cn(
            "grid overflow-hidden transition-all duration-300 lg:hidden",
            open ? "grid-rows-[1fr] border-t border-line" : "grid-rows-[0fr]"
          )}
        >
          <div className="min-h-0">
            <nav aria-label="Mobile navigation" className="shell flex flex-col py-4">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-line py-3 text-base font-medium text-ink transition-colors hover:text-accent"
                >
                  {link.label}
                </Link>
              ))}
              <a
                href={SITE.phoneHref}
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-ink"
              >
                <PhoneIcon className="h-4 w-4 text-accent" aria-hidden="true" />
                {SITE.phone}
              </a>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
