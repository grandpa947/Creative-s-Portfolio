import Image from "next/image";
import Link from "next/link";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import ServiceIcon from "./ServiceIcon";
import { SERVICES } from "@/lib/data";
import { ArrowRightIcon, ArrowUpRightIcon } from "./icons";
import { cn } from "@/lib/utils";

export default function Services() {
  return (
    <section id="services" className="bg-ink py-20 lg:py-28" aria-label="Our services">
      <div className="shell">
        <SectionHeading
          dark
          label="Our Services"
          align="center"
          title={
            <>
              Great <span className="script-accent">Design</span> Speaks{" "}
              <span className="script-accent">Louder</span> Than Words
            </>
          }
          action={
            <Link href="/services" className="btn-outline-light">
              View All Services
              <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
            </Link>
          }
        />

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, i) => (
            <Reveal key={service.slug} delay={0.06 * i} as="article">
              <Link
                href={`/services/${service.slug}`}
                className={cn(
                  "group relative flex h-full flex-col overflow-hidden rounded-3xl p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-card-hover",
                  service.featured
                    ? "bg-accent text-base"
                    : "bg-ink-light text-base shadow-card"
                )}
              >
                {/* Background photo */}
                <div className="relative mb-10 h-40 overflow-hidden rounded-2xl">
                  <Image
                    src={service.image}
                    alt={`Illustration for ${service.name}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span
                    className={cn(
                      "absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-full shadow",
                      service.featured
                        ? "bg-base text-accent"
                        : "bg-accent text-white"
                    )}
                  >
                    <ServiceIcon icon={service.icon} className="h-5 w-5" />
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold">{service.name}</h3>
                <p className="mt-1 text-sm font-medium uppercase tracking-wide opacity-80">
                  {service.tag}
                </p>
                <p className="mt-3 flex-1 text-sm leading-relaxed opacity-80">{service.blurb}</p>

                <span
                  className={cn(
                    "mt-5 inline-flex items-center gap-2 text-sm font-semibold",
                    service.featured
                      ? "text-white underline-offset-4 group-hover:underline"
                      : "text-accent underline-offset-4 group-hover:underline"
                  )}
                >
                  Learn more
                  <ArrowUpRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
