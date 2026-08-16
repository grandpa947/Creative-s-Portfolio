import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import ServiceIcon from "@/components/ServiceIcon";
import Reveal from "@/components/Reveal";
import Contact from "@/components/Contact";
import { SERVICES } from "@/lib/data";
import { ArrowRightIcon } from "@/components/icons";

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = SERVICES.find((s) => s.slug === params.slug);
  if (!service) return { title: "Service not found" };
  return {
    title: service.name,
    description: `${service.name} — ${service.tag}. ${service.blurb} Get a free quote from Designed by Touch today.`,
  };
}

export default function ServicePage({ params }: Props) {
  const service = SERVICES.find((s) => s.slug === params.slug);
  if (!service) notFound();

  const others = SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <>
      <PageHero
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.name },
        ]}
        label="Service"
        title={service.name}
        description={service.tag}
      />

      <section className="bg-base py-16 lg:py-24" aria-label={`${service.name} details`}>
        <div className="shell grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-accent text-white">
              <ServiceIcon icon={service.icon} className="h-6 w-6" />
            </span>
            <h2 className="mt-5 font-display text-3xl font-bold text-ink sm:text-4xl">
              {service.name} — {service.tag}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink/65">{service.description}</p>
            <ul className="mt-6 space-y-3 text-sm text-ink/70">
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Tailored to your brand &amp; business goals
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Transparent process and milestone reviews
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Support after launch
              </li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/#contact" className="btn-accent">
                Get A Free Quote
                <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/projects" className="btn-outline">
                See Related Work
              </Link>
            </div>
          </Reveal>

          <Reveal from="right">
            <div className="overflow-hidden rounded-3xl">
              <Image
                src={service.image}
                alt={`${service.name} service illustration`}
                width={640}
                height={480}
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
        </div>

        {/* Other services */}
        <div className="shell mt-20">
          <h3 className="font-display text-2xl font-bold text-ink">Explore other services</h3>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {others.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group flex items-center gap-4 rounded-2xl border border-line bg-white p-5 transition-all hover:-translate-y-1 hover:border-accent/40 hover:shadow-card"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-accent/10 text-accent">
                  <ServiceIcon icon={s.icon} className="h-5 w-5" />
                </span>
                <span>
                  <span className="block font-display font-bold text-ink">{s.name}</span>
                  <span className="block text-xs text-ink/60">{s.tag}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Contact />
    </>
  );
}
