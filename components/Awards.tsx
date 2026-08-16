import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { AWARDS } from "@/lib/data";
import { ArrowUpRightIcon } from "./icons";

function LaurelIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      className={className}
      aria-hidden="true"
    >
      <path d="M8 2c-1.5 1.5-1.5 4 0 5.5M16 2c1.5 1.5 1.5 4 0 5.5" />
      <path d="M8 2c-3 1-5 4-4.5 7M16 2c3 1 5 4 4.5 7" />
      <path d="M8 7.5c2 3 6 3 8 0" />
      <path d="M9.5 8.5c-.5 4 1 8 2.5 11.5m2.5-11.5c.5 4-1 8-2.5 11.5" />
      <path d="M9.5 8.5H14M9 16h6" />
    </svg>
  );
}

export default function Awards() {
  return (
    <section id="awards" className="bg-ink py-20 lg:py-28" aria-label="Our awards">
      <div className="shell grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        {/* Left: laurel */}
        <Reveal from="left" className="flex flex-col items-start lg:items-center">
          <LaurelIcon className="h-28 w-28 animate-float text-accent sm:h-36 sm:w-36" />
          <div className="mt-8 lg:text-center">
            <SectionHeading
              dark
              label="Our Award"
              title={
                <>
                  Our Journey to Award-Winning{" "}
                  <span className="script-accent" aria-hidden="true">
                    Success
                  </span>
                </>
              }
            />
          </div>
        </Reveal>

        {/* Right: award list */}
        <div className="divide-y divide-white/10">
          {AWARDS.map((award, i) => (
            <Reveal
              key={award.name}
              delay={0.05 * i}
              as="article"
              className="group flex items-center justify-between gap-4 py-6 sm:py-8"
            >
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-accent-light">
                  {award.category}
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-base sm:text-2xl">
                  {award.name}
                </h3>
              </div>
              <div className="flex items-center gap-5">
                <span className="font-display text-lg font-bold text-base/50">{award.year}</span>
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition-all duration-300 group-hover:border-accent group-hover:bg-accent">
                  <ArrowUpRightIcon className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
