/**
 * Central site-wide constants for "Designed by Touch".
 * Contact number is used across the header, contact section, footer and sticky CTA.
 */
export const SITE = {
  name: "Designed by Touch",
  tagline: "Great Design Speaks Louder Than Words",
  description:
    "Designed by Touch crafts modern, responsive websites, fast & secure web development, user-focused UI/UX design and graphic design for standout brand visibility.",
  phone: "+254 723 062820",
  phoneHref: "tel:+254723062820",
  email: "hello@designedbytouch.com",
  emailHref: "mailto:hello@designedbytouch.com",
  address: "Westlands, Nairobi, Kenya",
  // TODO: Replace with the real office address + published map embed before launch.
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Westlands,Nairobi,Kenya",
  // TODO: Replace with the real Google Analytics 4 measurement ID (G-XXXXXXX) before launch.
  gaMeasurementId: "G-XXXXXXXXXX",
  // Trust line shown near the contact form / footer.
  responseTime: "We respond within 24 hours",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "About Us", href: "/#about" },
  { label: "Pricing", href: "/#pricing" },
] as const;

export const SOCIALS = [
  { label: "Facebook", href: "https://facebook.com", icon: "facebook" },
  { label: "Twitter / X", href: "https://x.com", icon: "twitter" },
  { label: "LinkedIn", href: "https://linkedin.com", icon: "linkedin" },
  { label: "Instagram", href: "https://instagram.com", icon: "instagram" },
] as const;
