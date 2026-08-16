import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { PROJECTS } from "@/lib/data";
import { ArrowRightIcon } from "@/components/icons";

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = PROJECTS.find((p) => p.slug === params.slug);
  if (!project) return { title: "Project not found" };
  return {
    title: project.title,
    description: `${project.summary} A case study from Designed by Touch.`,
  };
}

export default function CaseStudyPage({ params }: Props) {
  const project = PROJECTS.find((p) => p.slug === params.slug);
  if (!project) notFound();

  return (
    <>
      <PageHero
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Projects", href: "/projects" },
          { label: project.title },
        ]}
        label="Case Study"
        title={project.title}
        description={project.summary}
      />

      <section className="bg-base py-16 lg:py-24" aria-label={`${project.title} case study`}>
        <div className="shell">
          <Reveal className="relative h-[320px] w-full overflow-hidden rounded-3xl sm:h-[480px]">
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="100vw"
              className="object-cover"
              priority
            />
          </Reveal>

          <div className="mt-12 grid gap-10 lg:grid-cols-[1.5fr_1fr]">
            <Reveal>
              <h2 className="font-display text-2xl font-bold text-ink">About this project</h2>
              <p className="mt-4 leading-relaxed text-ink/70">
                {project.client ? `This collection captures the design and art direction for ${project.client}.` : "This collection captures the design and art direction behind the project."}{" "}
                We turned the brand&apos;s personality into a consistent, recognizable presence
                across flyers, social posts and campaign assets.
              </p>
              <p className="mt-4 leading-relaxed text-ink/70">
                Working closely with the team, we defined a visual language that feels confident
                and cohesive, then applied it faithfully across every touchpoint — so the feed,
                the flyers and the launch materials all speak with one clear voice.
              </p>
              <h3 className="mt-8 font-display text-xl font-bold text-ink">Key results</h3>
              <ul className="mt-4 space-y-3 text-sm text-ink/70">
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  Measurable growth in qualified leads and enquiries
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  Improved brand consistency and recognition
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  Faster, more reliable digital experience
                </li>
              </ul>
            </Reveal>

            <Reveal from="right">
              <aside className="rounded-3xl bg-ink p-8 text-base">
                <h3 className="font-display text-xl font-bold">Project snapshot</h3>
                <dl className="mt-5 space-y-4 text-sm">
                  {project.client && (
                    <div className="flex justify-between gap-4 border-b border-white/10 pb-3">
                      <dt className="text-base/60">Client</dt>
                      <dd className="font-semibold text-right">{project.client}</dd>
                    </div>
                  )}
                  <div className="flex justify-between gap-4 border-b border-white/10 pb-3">
                    <dt className="text-base/60">Services</dt>
                    <dd className="font-semibold text-right">{project.categories.join(", ")}</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-white/10 pb-3">
                    <dt className="text-base/60">Tags</dt>
                    <dd className="text-right">{project.tags.join(", ")}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-base/60">Status</dt>
                    <dd className="font-semibold text-accent-light">Delivered</dd>
                  </div>
                </dl>
                <Link href="/#contact" className="btn-accent mt-8 w-full">
                  Start a project
                  <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
                </Link>
              </aside>
            </Reveal>
          </div>

          {/* Gallery of the client's design assets */}
          {project.gallery && project.gallery.length > 0 && (
            <section aria-label={`${project.client ?? "Project"} gallery`} className="mt-16">
              <Reveal>
                <h2 className="font-display text-2xl font-bold text-ink">
                  In this collection
                </h2>
              </Reveal>
              <Reveal>
                <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                  {project.gallery.map((src) => (
                    <div
                      key={src}
                      className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-line bg-white"
                    >
                      <Image
                        src={src}
                        alt={`${project.client ?? "Client"} design asset`}
                        fill
                        sizes="(max-width: 768px) 50vw, 25vw"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              </Reveal>
            </section>
          )}

          <div className="mt-16">
            <Link href="/projects" className="btn-outline">
              ← All Projects
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
