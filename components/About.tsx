import Image from "next/image";
import Link from "next/link";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import SkillBar from "./SkillBar";
import { SKILL_BARS, STATS } from "@/lib/data";
import { ArrowRightIcon } from "./icons";

export default function About() {
  return (
    <section id="about" className="bg-base py-20 lg:py-28" aria-label="About us">
      <div className="shell grid items-center gap-12 lg:grid-cols-2">
        {/* Left copy + skill bars */}
        <div>
          <SectionHeading
            label="About Us"
            title={
              <>
                Empowering Your{" "}
                <span className="script-accent" aria-hidden="true">
                  Success
                </span>{" "}
                with Digital Expertise
              </>
            }
            description={
              <>
                We&apos;re a team of designers and developers who believe great design speaks
                louder than words. We pair strategy with craft and technology to help brands
                grow — from first sketch to final launch.
              </>
            }
            action={
              <Link href="/#team" className="btn-accent">
                About Us
                <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
              </Link>
            }
          />

          <div className="mt-10 space-y-6">
            {SKILL_BARS.map((bar, i) => (
              <Reveal key={bar.label} delay={0.05 * i}>
                <SkillBar label={bar.label} percent={bar.percent} />
              </Reveal>
            ))}
          </div>
        </div>

        {/* Right: two stacked images with orange duotone overlay */}
        <div className="relative">
          <div className="grid grid-cols-2 gap-4 sm:gap-6">
            <Reveal from="left" className="mt-10">
              <div className="relative overflow-hidden rounded-3xl">
                <Image
                  src="/images/clients/hope-of-glory/day-2.jpg"
                  alt="Hope of Glory Church event flyer design displayed in the about section"
                  width={400}
                  height={520}
                  className="h-full w-full object-cover"
                />
                {/* TODO: replace with real team/office photo */}
              </div>
            </Reveal>
            <Reveal from="left" delay={0.1}>
              <div className="relative overflow-hidden rounded-3xl">
                <Image
                  src="/images/clients/novara/follow-us.jpg"
                  alt="Novara follower-focused social media design shown in the about section"
                  width={400}
                  height={520}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-accent/10 mix-blend-multiply" />
              </div>
            </Reveal>
          </div>
          <Reveal
            from="up"
            delay={0.15}
            className="absolute -bottom-8 left-1/2 -translate-x-1/2"
          >
            <div className="rounded-2xl bg-accent px-8 py-6 text-center text-base shadow-card">
              <p className="font-display text-3xl font-bold">16+</p>
              <p className="text-xs uppercase tracking-wider text-base/80">Years of Experience</p>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Stat strip */}
      <div className="shell mt-24 lg:mt-28">
        <Reveal>
          <dl className="grid grid-cols-1 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {STATS.map((stat, i) => (
              <div
                key={stat.label}
                className={`flex flex-col items-center text-center ${
                  i !== 0 ? "lg:border-l lg:border-line" : ""
                }`}
              >
                <dd className="font-display text-5xl font-bold text-ink sm:text-6xl">
                  {stat.value.split("+")[0]}
                  <span className="text-accent">+</span>
                </dd>
                <dt className="mt-2 text-sm text-ink/60">{stat.label}</dt>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
