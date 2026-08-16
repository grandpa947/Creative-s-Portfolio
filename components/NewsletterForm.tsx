"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { FormEvent } from "react";
import { SITE } from "@/lib/site";
import { EmailSendIcon } from "./icons";

interface NewsletterFormProps {
  /** Visual theme of the surrounding panel. */
  variant?: "dark" | "light";
  compact?: boolean;
}

/**
 * Newsletter signup form. Validates the email client-side, then redirects
 * to the thank-you page.
 * TODO: Wire this form to a real newsletter API / backend before launch.
 */
export default function NewsletterForm({ variant = "dark", compact = false }: NewsletterFormProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const value = email.trim();
    if (!value) {
      setError("Please enter your email address.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError(null);
    // TODO: POST the subscription to the newsletter backend/API here.
    router.push("/thank-you?type=newsletter");
  };

  const dark = variant === "dark";

  return (
    <form onSubmit={submit} noValidate className="w-full">
      <div
        className={`flex w-full flex-col gap-3 ${
          compact ? "sm:flex-row" : "sm:flex-row items-stretch"
        }`}
      >
        <label htmlFor={compact ? "footer-newsletter-email" : "newsletter-email"} className="sr-only">
          Email address
        </label>
        <input
          id={compact ? "footer-newsletter-email" : "newsletter-email"}
          type="email"
          name="email"
          autoComplete="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={`w-full rounded-full border px-5 py-3.5 text-sm outline-none transition-colors ${
            dark
              ? "border-white/20 bg-ink-light text-base placeholder:text-base/50 focus:border-accent"
              : "border-line bg-base text-ink placeholder:text-ink/50 focus:border-accent"
          }`}
        />
        <button
          type="submit"
          className="btn-accent shrink-0"
          aria-label="Subscribe to the newsletter"
        >
          <EmailSendIcon className="h-4 w-4" aria-hidden="true" />
          Subscribe
        </button>
      </div>
      {error && (
        <p role="alert" className="mt-2 text-xs font-medium text-accent">
          {error}
        </p>
      )}
      <p className={`mt-2 text-xs ${dark ? "text-base/50" : "text-ink/50"}`}>
        {SITE.responseTime}. Unsubscribe anytime.
      </p>
    </form>
  );
}
