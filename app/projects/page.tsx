import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { PROJECTS } from "@/lib/data";
import { ArrowUpRightIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Our Work & Case Studies",
  description:
    "Browse real design work from Designed by Touch — brand and social campaigns for Novara, Mayven Scents, Sassie Nails, Fairy Fingers, Steadora and Hope of Glory Church.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Projects" }]}
        label="Our Work"
        title="Work that drives results"
        description="A selection of real client projects — from brand and social campaigns to retail flyers and full art direction — where thoughtful design made the difference."
      />

      <section className="bg-base py-16 lg:py-24" aria-label="Project case studies">
        <div className="shell grid grid-cols-1 gap-8 md:grid-cols-2">
          {PROJECTS.map((project, i) => (
            <Reveal key={project.slug} delay={0.05 * i} as="article">
              <Link
                href={`/projects/${project.slug}`}
                className="group block h-full overflow-hidden rounded-3xl border border-line bg-white shadow-sm transition-all hover:-translate-y-1.5 hover:shadow-card-hover"
              >
                <div className="relative h-64 w-full overflow-hidden sm:h-72">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-accent text-white transition-transform group-hover:rotate-45">
                    <ArrowUpRightIcon className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>
                <div className="p-6">
                  <ul className="flex flex-wrap gap-2">
                    {project.categories.map((c) => (
                      <li
                        key={c}
                        className="rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent"
                      >
                        {c}
                      </li>
                    ))}
                  </ul>
                  <h2 className="mt-3 font-display text-xl font-bold text-ink group-hover:text-accent sm:text-2xl">
                    {project.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink/65">{project.summary}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
