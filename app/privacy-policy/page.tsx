import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read the Designed by Touch privacy policy covering how we collect, use and protect your personal data.",
};

const SECTIONS = [
  {
    title: "1. Information We Collect",
    body: "We collect information you provide directly, such as your name, email address, phone number and message details when you contact us or subscribe to our newsletter. We also collect limited technical data such as browser type and pages visited to improve our site.",
  },
  {
    title: "2. How We Use Your Information",
    body: "We use your information to respond to enquiries, provide the services you request, send newsletters you have opted into, and improve our website and offerings. We do not sell your personal data to third parties.",
  },
  {
    title: "3. Cookies & Analytics",
    body: "Our website uses cookies and analytics tools to understand how visitors use the site and to improve performance and marketing. You can control cookies through your browser settings.",
  },
  {
    title: "4. Data Security",
    body: "We take reasonable technical and organisational measures to protect your personal information against unauthorised access, alteration, disclosure or destruction.",
  },
  {
    title: "5. Your Rights",
    body: "You have the right to access, correct or delete the personal data we hold about you, and to opt out of marketing communications at any time by contacting us.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
        label="Legal"
        title="Privacy Policy"
        description="How Designed by Touch collects, uses and protects your information."
      />

      <section className="bg-base py-16 lg:py-24" aria-label="Privacy policy content">
        <div className="shell max-w-3xl">
          <p className="rounded-2xl border border-accent/30 bg-accent/10 p-4 text-sm text-ink/75">
            ⚠️ This is placeholder policy copy for review. Please have it reviewed by a qualified
            legal professional before launch. Last updated: {new Date().toISOString().slice(0, 10)}.
          </p>
          <div className="mt-8 space-y-8">
            {SECTIONS.map((s) => (
              <div key={s.title}>
                <h2 className="font-display text-xl font-bold text-ink">{s.title}</h2>
                <p className="mt-2 leading-relaxed text-ink/70">{s.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap gap-4">
            <Link href="/" className="btn-accent">Back Home</Link>
            <Link href="/#contact" className="btn-outline">Contact Us</Link>
          </div>
          <p className="mt-8 text-sm text-ink/60">
            Questions about this policy? Email us at {SITE.email}.
          </p>
        </div>
      </section>
    </>
  );
}
