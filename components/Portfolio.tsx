import Image from "next/image";
import Link from "next/link";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { PROJECTS } from "@/lib/data";
import { ArrowUpRightIcon } from "./icons";

export default function Portfolio() {
  return (
    <section id="work" className="bg-base py-20 lg:py-28" aria-label="Our work">
      <div className="shell">
        <SectionHeading
          label="Our Work"
          title={
            <>
              Work That Drives{" "}
              <span className="script-accent" aria-hidden="true">
                Results
              </span>
            </>
          }
        />

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
          {PROJECTS.map((project, i) => (
            <Reveal key={project.slug} delay={0.05 * i} as="article">
              <Link
                href={`/projects/${project.slug}`}
                className="group block h-full overflow-hidden rounded-3xl border border-line bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover"
              >
                <div className="relative h-64 w-full overflow-hidden sm:h-72">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-accent text-white shadow-card transition-transform duration-300 group-hover:rotate-45">
                    <ArrowUpRightIcon className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>
                <div className="p-6">
                  <ul className="flex flex-wrap gap-2">
                    {project.categories.map((cat) => (
                      <li
                        key={cat}
                        className="rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent"
                      >
                        {cat}
                      </li>
                    ))}
                  </ul>
                  <h3 className="mt-3 font-display text-xl font-bold text-ink transition-colors group-hover:text-accent sm:text-2xl">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/65">{project.summary}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
