import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import ServiceIcon from "@/components/ServiceIcon";
import Reveal from "@/components/Reveal";
import { SERVICES } from "@/lib/data";
import { ArrowUpRightIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Explore our four core services: modern & responsive Website Design, fast & secure Web Development, user-focused UI/UX Design and Graphic Design for brand visibility. Get a free quote.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
        label="Our Services"
        title="Services built to make your brand impossible to ignore"
        description="From striking websites to bulletproof builds, user-focused interfaces to bold brand graphics — pick the service you need or combine them for a complete digital experience."
      />

      <section className="bg-base py-16 lg:py-24" aria-label="All services">
        <div className="shell grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, i) => (
            <Reveal key={service.slug} delay={0.06 * i} as="article">
              <Link
                href={`/services/${service.slug}`}
                className={cn(
                  "group flex h-full flex-col rounded-3xl border p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover",
                  service.featured
                    ? "border-accent bg-accent text-base"
                    : "border-line bg-white"
                )}
              >
                <div className="relative h-40 overflow-hidden rounded-2xl">
                  <Image
                    src={service.image}
                    alt={`Illustration for ${service.name}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <span
                  className={cn(
                    "mt-5 inline-flex h-11 w-11 items-center justify-center rounded-full",
                    service.featured ? "bg-base text-accent" : "bg-accent/10 text-accent"
                  )}
                >
                  <ServiceIcon icon={service.icon} className="h-5 w-5" />
                </span>
                <h2 className="mt-4 font-display text-xl font-bold">{service.name}</h2>
                <p className="mt-1 text-sm font-semibold uppercase tracking-wide opacity-80">
                  {service.tag}
                </p>
                <p className="mt-3 flex-1 text-sm leading-relaxed opacity-80">{service.blurb}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent">
                  Learn more
                  <ArrowUpRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
