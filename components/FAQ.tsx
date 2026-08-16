"use client";

import { useState } from "react";
import Link from "next/link";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { FAQS } from "@/lib/data";
import { SITE } from "@/lib/site";
import { PhoneIcon, PlusIcon } from "./icons";
import { cn } from "@/lib/utils";
import type { Faq } from "@/lib/data";

interface FaqProps {
  faqs?: Faq[];
}

export default function Faq({ faqs = FAQS }: FaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-base py-20 lg:py-28" aria-label="Frequently asked questions">
      <div className="shell grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <SectionHeading
            label="FAQs"
            title={
              <>
                Question?{" "}
                <span className="script-accent" aria-hidden="true">
                  Look here.
                </span>
              </>
            }
          />

          <div className="mt-8 space-y-3">
            {faqs.map((faq, i) => {
              const open = openIndex === i;
              return (
                <Reveal key={faq.question} delay={0.03 * i}>
                  <div
                    className={cn(
                      "overflow-hidden rounded-2xl border transition-colors",
                      open ? "border-accent bg-white shadow-sm" : "border-line bg-white"
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(open ? null : i)}
                      aria-expanded={open}
                      aria-controls={`faq-panel-${i}`}
                      id={`faq-button-${i}`}
                      className={cn(
                        "flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors",
                        open ? "text-accent" : "text-ink"
                      )}
                    >
                      <span className="font-display text-base font-bold sm:text-lg">
                        {faq.question}
                      </span>
                      <span
                        className={cn(
                          "flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-transform duration-300",
                          open ? "rotate-45 bg-accent text-white" : "bg-accent/10 text-accent"
                        )}
                        aria-hidden="true"
                      >
                        <PlusIcon className="h-4 w-4" />
                      </span>
                    </button>
                    <div
                      id={`faq-panel-${i}`}
                      role="region"
                      aria-labelledby={`faq-button-${i}`}
                      className={cn(
                        "grid transition-all duration-300 ease-in-out",
                        open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      )}
                    >
                      <div className="min-h-0">
                        <p className="px-5 pb-5 text-sm leading-relaxed text-ink/65">{faq.answer}</p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Side prompt card */}
        <Reveal from="right">
          <div className="sticky top-28 rounded-3xl bg-ink p-8 text-base">
            <h3 className="font-display text-2xl font-bold">
              Have any{" "}
              <span className="script-accent text-3xl" aria-hidden="true">
                different
              </span>{" "}
              questions?
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-base/60">
              Send us a message and our team will get back to you within 24 hours.
            </p>
            <Link href="/#contact" className="btn-outline-light mt-6">
              Contact Us
            </Link>
            <a
              href={SITE.phoneHref}
              className="mt-5 flex items-center gap-3 rounded-2xl border border-white/15 p-4 transition-colors hover:border-accent"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-white">
                <PhoneIcon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-xs text-base/50">24/7 Phone Support</span>
                <span className="block font-display font-bold">{SITE.phone}</span>
              </span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
