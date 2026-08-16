import Image from "next/image";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { WHY_CHOOSE_FEATURES } from "@/lib/data";
import type { ElementType } from "react";
import { BadgeIcon, ChartIcon, TrophyIcon, ReportIcon } from "./icons";

const ICONS: Record<(typeof WHY_CHOOSE_FEATURES)[number]["icon"], ElementType> = {
  badge: BadgeIcon,
  chart: ChartIcon,
  trophy: TrophyIcon,
  report: ReportIcon,
};

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-base py-20 lg:py-28" aria-label="Why choose us">
      <div className="shell grid items-center gap-12 lg:grid-cols-2">
        {/* Left photo with orange blob */}
        <Reveal from="left" className="relative">
          <div className="relative overflow-hidden rounded-3xl">
            <Image
              src="/images/clients/designed-by-touch/final.jpg"
              alt="Designed by Touch branded design asset shown in the why-us section"
              width={640}
              height={760}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-8 -right-6 h-40 w-40 rounded-full bg-accent/90 blur-[2px] sm:-right-10 sm:h-52 sm:w-52" aria-hidden="true" />
          <div className="absolute -bottom-4 right-0 rounded-b-3xl bg-accent px-6 py-4 text-base shadow-card sm:right-2">
            <p className="font-display text-2xl font-bold">Why us?</p>
            <p className="text-xs uppercase tracking-wider text-base/80">Results, not promises</p>
          </div>
        </Reveal>

        {/* Right 2x2 features */}
        <div>
          <SectionHeading
            label="Why Choose Us"
            title={
              <>
                Why Our Clients Believe We&apos;re{" "}
                <span className="script-accent" aria-hidden="true">
                  Different
                </span>
              </>
            }
          />
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {WHY_CHOOSE_FEATURES.map((feature, i) => {
              const Icon = ICONS[feature.icon];
              return (
                <Reveal
                  key={feature.title}
                  delay={0.05 * i}
                  className="group rounded-2xl border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-card"
                >
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-ink">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/65">{feature.description}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
