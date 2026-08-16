import Image from "next/image";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { TEAM } from "@/lib/data";
import { SocialIcon } from "./social";

const TEAM_SOCIALS = [
  { name: "facebook" as const, href: "https://facebook.com" },
  { name: "twitter" as const, href: "https://x.com" },
  { name: "linkedin" as const, href: "https://linkedin.com" },
  { name: "instagram" as const, href: "https://instagram.com" },
];

export default function Team() {
  return (
    <section id="team" className="bg-base py-20 lg:py-28" aria-label="Meet our team">
      <div className="shell">
        <SectionHeading
          align="center"
          label="Our Team"
          title={
            <>
              Meet Our{" "}
              <span className="script-accent" aria-hidden="true">
                Expert
              </span>{" "}
              Team
            </>
          }
        />

        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM.map((member, i) => (
            <Reveal key={member.name} delay={0.06 * i} as="article" className="group">
              <div className="overflow-hidden rounded-3xl border border-line bg-white transition-all duration-300 group-hover:-translate-y-1.5 group-hover:shadow-card-hover">
                <div className="relative overflow-hidden">
                  {/* TODO: replace with a real team headshot — currently showing a sample of each member's design work */}
                  <Image
                    src={member.image}
                    alt={`Design showcase by ${member.name}, ${member.role} at Designed by Touch`}
                    width={480}
                    height={560}
                    className="h-80 w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-96"
                  />
                  {/* Vertical social stack revealed on hover */}
                  <div className="absolute right-4 top-1/2 flex -translate-y-1/2 flex-col gap-2 opacity-0 transition-all duration-300 group-hover:opacity-100">
                    {TEAM_SOCIALS.map((s) => (
                      <a
                        key={s.name}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${member.name} on ${s.name}`}
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-white shadow transition-transform hover:scale-110"
                      >
                        <SocialIcon name={s.name} className="h-4 w-4" />
                      </a>
                    ))}
                  </div>
                </div>
                <div className="p-5 text-center">
                  <h3 className="font-display text-xl font-bold text-ink">{member.name}</h3>
                  <p className="mt-1 text-sm font-medium text-accent">{member.role}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
