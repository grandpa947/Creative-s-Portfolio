import Image from "next/image";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { PROCESS_STEPS } from "@/lib/data";
import { PlayIcon } from "./icons";

export default function Process() {
  return (
    <section id="process" className="bg-base py-20 lg:py-28" aria-label="Our work process">
      <div className="shell">
        <SectionHeading
          align="center"
          label="Our Work Process"
          title={
            <>
              Step-by-Step to Your{" "}
              <span className="script-accent" aria-hidden="true">
                Growth
              </span>
            </>
          }
          description="A clear, collaborative process that takes you from a blank page to a polished, results-driven launch — without the guesswork."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PROCESS_STEPS.map((step, i) => (
            <Reveal
              key={step.number}
              delay={0.06 * i}
              className="relative overflow-hidden rounded-3xl border border-line bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
            >
              <span className="absolute -right-4 -top-8 font-display text-[7rem] font-bold leading-none text-accent/10">
                {step.number}
              </span>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
                {step.label} {step.number}
              </span>
              <h3 className="mt-4 font-display text-2xl font-bold text-ink">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/65">{step.description}</p>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Video / play block */}
      <Reveal className="shell mt-16">
        <div className="relative overflow-hidden rounded-3xl">
          <Image
            src="/images/clients/novara/carousel-02.jpg"
            alt="Novara brand campaign design used behind the process video play button"
            width={1280}
            height={560}
            className="h-[320px] w-full object-cover sm:h-[440px]"
          />
          <div className="absolute inset-0 bg-ink/20" />
          <a
            href="/video/placeholder"
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            aria-label="Play our process video"
          >
            <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-accent text-white shadow-card transition-transform hover:scale-110 sm:h-24 sm:w-24">
              <span className="absolute inset-0 animate-pulse-ring rounded-full bg-accent" aria-hidden="true" />
              <PlayIcon className="relative h-8 w-8" />
            </span>
          </a>
        </div>
      </Reveal>
    </section>
  );
}
