import Link from "next/link";
import Logo from "./Logo";
import NewsletterForm from "./NewsletterForm";
import { SITE, SOCIALS } from "@/lib/site";
import { SocialIcon } from "./social";
import { ArrowRightIcon, MailIcon, PhoneIcon, PinIcon } from "./icons";
import Reveal from "./Reveal";

const FOOTER_NAV = [
  { label: "Our Team", href: "/#team" },
  { label: "Career", href: "/#career" },
  { label: "About Us", href: "/#about" },
  { label: "Testimonial", href: "/#testimonials" },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-base">
      {/* Pre-footer CTA banner */}
      <div className="border-b border-white/10">
        <Reveal className="shell flex flex-col items-center justify-between gap-6 py-14 text-center sm:text-left md:flex-row">
          <h2 className="max-w-xl font-display text-3xl font-bold text-base sm:text-4xl">
            Let&apos;s Connect{" "}
            <span className="script-accent text-4xl sm:text-5xl" aria-hidden="true">
              there
            </span>
          </h2>
          <Link href="/#contact" className="btn-accent text-base">
            Contact Us
            <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>

      {/* Main footer */}
      <div className="shell grid grid-cols-1 gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand column */}
        <div>
          <Logo dark href={false} />
          <p className="mt-4 text-sm leading-relaxed text-base/60">
            {SITE.tagline}. We craft modern websites, fast &amp; secure development,
            user-focused UI/UX and bold graphic design for brands that want to be seen.
          </p>
          <ul className="mt-5 flex items-center gap-3">
            {SOCIALS.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-base/70 transition-colors hover:border-accent hover:text-accent"
                >
                  <SocialIcon name={s.icon} className="h-4 w-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Navigation column */}
        <nav aria-label="Footer navigation">
          <h3 className="font-display text-lg font-bold text-base">Quick Links</h3>
          <ul className="mt-4 space-y-3 text-sm text-base/60">
            {FOOTER_NAV.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="transition-colors hover:text-accent">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact column */}
        <div>
          <h3 className="font-display text-lg font-bold text-base">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm text-base/60">
            <li>
              <a href={SITE.phoneHref} className="inline-flex items-center gap-2 hover:text-accent">
                <PhoneIcon className="h-4 w-4 text-accent" aria-hidden="true" />
                {SITE.phone}
              </a>
            </li>
            <li>
              <a href={SITE.emailHref} className="inline-flex items-center gap-2 hover:text-accent">
                <MailIcon className="h-4 w-4 text-accent" aria-hidden="true" />
                {SITE.email}
              </a>
            </li>
            <li className="inline-flex items-center gap-2">
              <PinIcon className="h-4 w-4 text-accent" aria-hidden="true" />
              <span>
                {SITE.address}
                <br />
                {/* TODO: Replace with the real office address and published map. */}
                <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="text-accent-light underline-offset-2 hover:underline">
                  Get Directions
                </a>
              </span>
            </li>
          </ul>
        </div>

        {/* Newsletter column */}
        <div>
          <h3 className="font-display text-lg font-bold text-base">Get the latest information</h3>
          <div className="mt-4">
            <NewsletterForm variant="dark" compact />
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="shell flex flex-col items-center justify-between gap-3 py-6 text-xs text-base/50 sm:flex-row">
          <p>© 2026 {SITE.name}. All Rights Reserved.</p>
          <ul className="flex items-center gap-5">
            <li>
              <Link href="/privacy-policy" className="transition-colors hover:text-accent">
                User Terms &amp; Conditions
              </Link>
            </li>
            <li>
              <Link href="/privacy-policy" className="transition-colors hover:text-accent">
                Privacy Policy
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
