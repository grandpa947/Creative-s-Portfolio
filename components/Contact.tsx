"use client";

import { useState } from "react";
import type { FormEvent, ChangeEvent } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { SERVICES } from "@/lib/data";
import { SITE } from "@/lib/site";
import { ArrowRightIcon, PinIcon, SparkleIcon, PlayIcon } from "./icons";

interface FormState {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

const INITIAL: FormState = { name: "", email: "", phone: "", service: "", message: "" };

interface Errors {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  message?: string;
}

export default function Contact() {
  const router = useRouter();
  const [form, setForm] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);

  const set =
    (key: keyof FormState) =>
    (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  /**
   * Client-side validation. NOTE: this must be mirrored on the server
   * when the form is wired to a backend/API — never trust client input alone.
   * TODO: POST this payload to the backend/API (e.g. /api/quote) before launch.
   */
  const validate = (): Errors => {
    const next: Errors = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.email.trim()) next.email = "Please enter your email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = "Please enter a valid email.";
    if (!form.phone.trim()) next.phone = "Please enter your phone number.";
    if (!form.service) next.service = "Please select a service.";
    if (!form.message.trim()) next.message = "Please enter your message.";
    return next;
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    setSubmitting(true);
    // TODO: Replace with a POST to the backend/API that sends the enquiry.
    setTimeout(() => router.push("/thank-you?type=quote"), 400);
  };

  const fieldClass = (hasError: boolean) =>
    `w-full rounded-xl border bg-white px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-ink/40 focus:border-accent ${
      hasError ? "border-accent" : "border-line"
    }`;

  return (
    <section id="contact" className="bg-base py-20 lg:py-28" aria-label="Contact us">
      <div className="shell grid gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading
            label="Contact Us"
            title={
              <>
                Get Your Free{" "}
                <span className="script-accent" aria-hidden="true">
                  Quote
                </span>{" "}
                Today
              </>
            }
            description="Tell us about your project and we'll get back to you within 24 hours with a clear, itemised quote. No obligations, no hidden fees."
          />

          <form onSubmit={submit} noValidate className="mt-8 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-1.5 block text-sm font-semibold text-ink">
                  Your Name <span className="text-accent" aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={set("name")}
                  aria-required="true"
                  aria-invalid={!!errors.name}
                  placeholder="Jane Doe"
                  className={fieldClass(!!errors.name)}
                />
                {errors.name && (
                  <p role="alert" className="mt-1 text-xs font-medium text-accent">{errors.name}</p>
                )}
              </div>
              <div>
                <label htmlFor="contact-email" className="mb-1.5 block text-sm font-semibold text-ink">
                  Email <span className="text-accent" aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={set("email")}
                  aria-required="true"
                  aria-invalid={!!errors.email}
                  placeholder="jane@example.com"
                  className={fieldClass(!!errors.email)}
                />
                {errors.email && (
                  <p role="alert" className="mt-1 text-xs font-medium text-accent">{errors.email}</p>
                )}
              </div>
            </div>



            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-phone" className="mb-1.5 block text-sm font-semibold text-ink">
                  Phone <span className="text-accent" aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={set("phone")}
                  aria-required="true"
                  aria-invalid={!!errors.phone}
                  placeholder="+254 700 000 000"
                  className={fieldClass(!!errors.phone)}
                />
                {errors.phone && (
                  <p role="alert" className="mt-1 text-xs font-medium text-accent">{errors.phone}</p>
                )}
              </div>
              <div>
                <label htmlFor="contact-service" className="mb-1.5 block text-sm font-semibold text-ink">
                  Service Interested In <span className="text-accent" aria-hidden="true">*</span>
                </label>
                <select
                  id="contact-service"
                  value={form.service}
                  onChange={set("service")}
                  aria-required="true"
                  aria-invalid={!!errors.service}
                  className={fieldClass(!!errors.service)}
                >
                  <option value="">Select a service…</option>
                  {SERVICES.map((s) => (
                    <option key={s.slug} value={s.slug}>
                      {s.name}
                    </option>
                  ))}
                </select>
                {errors.service && (
                  <p role="alert" className="mt-1 text-xs font-medium text-accent">{errors.service}</p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="mb-1.5 block text-sm font-semibold text-ink">
                Your Message <span className="text-accent" aria-hidden="true">*</span>
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={form.message}
                onChange={set("message")}
                aria-required="true"
                aria-invalid={!!errors.message}
                placeholder="Tell us about your project…"
                className={fieldClass(!!errors.message)}
              />
              {errors.message && (
                <p role="alert" className="mt-1 text-xs font-medium text-accent">{errors.message}</p>
              )}
            </div>

            <div className="flex flex-col gap-4 pt-2">
              <button type="submit" disabled={submitting} className="btn-accent w-full sm:w-auto">
                {submitting ? "Sending…" : "Send Message"}
                <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
              </button>
              <p className="text-sm font-semibold text-accent">{SITE.responseTime}</p>
            </div>
          </form>
        </div>

        {/* Right visual + directions */}
        <Reveal from="right" className="relative">
          <div className="relative overflow-hidden rounded-3xl">
            <Image
              src="/images/clients/designed-by-touch/open-flyer.jpg"
              alt="Designed by Touch branded flyer design shown in the contact section"
              width={640}
              height={720}
              className="h-[520px] w-full object-cover sm:h-[600px]"
            />
            <PhonesCallout />
          </div>
          <SparkleIcon className="absolute -left-5 top-10 h-8 w-8 text-accent" aria-hidden="true" />
          <SparkleIcon className="absolute -bottom-5 right-10 h-6 w-6 text-accent/60" aria-hidden="true" />
          <a
            href={SITE.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent"
          >
            <PinIcon className="h-4 w-4" aria-hidden="true" />
            Get Directions — {SITE.address}
            {/* TODO: Replace with the real office address + published map embed. */}
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function PhonesCallout() {
  return (
    <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-ink/85 p-5 text-base backdrop-blur">
      <p className="text-xs uppercase tracking-wider text-base/60">Prefer to talk?</p>
      <a
        href={SITE.phoneHref}
        className="mt-1 block font-display text-xl font-bold hover:text-accent-light sm:text-2xl"
      >
        {SITE.phone}
      </a>
      <span className="mt-3 inline-flex h-12 w-12 items-center justify-center rounded-full bg-accent text-white">
        <PlayIcon className="h-5 w-5" aria-hidden="true" />
      </span>
    </div>
  );
}

