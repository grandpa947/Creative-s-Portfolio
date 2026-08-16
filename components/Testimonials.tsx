"use client";

import { useState } from "react";
import Link from "next/link";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { TESTIMONIALS } from "@/lib/data";
import type { Testimonial } from "@/lib/data";
import { ArrowLeftIcon, ArrowRightIcon, StarIcon } from "./icons";

interface TestimonialsProps {
  /** Props-driven so real client reviews can be dropped in later. */
  // TODO: Replace TESTIMONIALS data with real, approved client reviews before launch.
  testimonials?: Testimonial[];
}

function Stars({ count, className }: { count: number; className?: string }) {
  return (
    <div className={`flex gap-1 ${className ?? ""}`} aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <StarIcon
          key={i}
          className={`h-4 w-4 ${i < count ? "text-accent" : "text-base/30"}`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export default function Testimonials({ testimonials = TESTIMONIALS }: TestimonialsProps) {
  const [index, setIndex] = useState(0);
  const current = testimonials[index % testimonials.length];

  const next = () => setIndex((i) => (i + 1) % testimonials.length);
  const prev = () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="testimonials" className="bg-base py-20 lg:py-28" aria-label="Testimonials">
      <div className="shell">
        <SectionHeading
          label="Testimonials"
          title={
            <>
              Testimonials: Trusted by Our{" "}
              <span className="script-accent" aria-hidden="true">
                Clients
              </span>
            </>
          }
          action={
            <Link href="/#testimonials" className="btn-outline">
              All Testimonials
              <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
            </Link>
          }
        />

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Left aggregate card */}
          <Reveal from="left">
            <div className="flex h-full flex-col items-center justify-center gap-4 rounded-3xl bg-ink p-10 text-center">
              <p className="font-display text-7xl font-bold text-base">4.9</p>
              <Stars count={5} className="justify-center" />
              <p className="text-sm text-base/60">40+ Reviews</p>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-base/70">
                Our average rating from clients and partners — built on clear communication,
                on-time delivery and design that genuinely performs.
              </p>
            </div>
          </Reveal>

          {/* Right carousel card */}
          <Reveal from="right">
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-line bg-white p-8 shadow-sm sm:p-10">
              <div>
                <Stars count={current.rating} />
                <blockquote className="mt-5 text-lg font-medium leading-relaxed text-ink sm:text-xl">
                  “{current.quote}”
                </blockquote>
                <div className="mt-6 flex items-center gap-4">
                  <div className="flex items-center">
                    <p className="font-display text-lg font-bold text-ink">{current.name}</p>
                    <p className="ml-3 text-sm text-ink/60">{current.role}</p>
                  </div>
                </div>
                {/* Reviewer avatar stack */}
                <div className="mt-5 flex -space-x-2">
                  {testimonials.slice(0, 4).map((t, i) => (
                    <span
                      key={t.name + i}
                      className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-ink-light text-xs font-bold text-base"
                      aria-hidden="true"
                    >
                      {t.name.charAt(0)}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex items-center gap-3">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous testimonial"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-line text-ink transition-colors hover:bg-accent hover:text-white"
                >
                  <ArrowLeftIcon className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next testimonial"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-line text-ink transition-colors hover:bg-accent hover:text-white"
                >
                  <ArrowRightIcon className="h-5 w-5" aria-hidden="true" />
                </button>
                <span className="ml-auto text-sm text-ink/50">
                  {index + 1} / {testimonials.length}
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
