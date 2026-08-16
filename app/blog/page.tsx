import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { BLOG_POSTS } from "@/lib/data";
import { ArrowRightIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Our Latest News & Blogs",
  description:
    "Design and growth insights from Designed by Touch — guides to profitable ad campaigns, SEO strategies that work and why long-form content still dominates.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Blog" }]}
        label="News & Blogs"
        title="Our latest news & blogs"
        description="Practical guides and honest advice on website design, development, UI/UX, graphic design and digital growth."
      />

      <section className="bg-base py-16 lg:py-24" aria-label="Blog articles">
        <div className="shell grid grid-cols-1 gap-6 md:grid-cols-3">
          {BLOG_POSTS.map((post, i) => (
            <Reveal key={post.slug} delay={0.06 * i} as="article">
              <Link
                href={`/blog/${post.slug}`}
                className="group block h-full overflow-hidden rounded-3xl border border-line bg-white transition-all hover:-translate-y-1.5 hover:shadow-card-hover"
              >
                <div className="relative overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    width={480}
                    height={320}
                    className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1 text-xs font-bold text-white">
                    {post.category}
                  </span>
                </div>
                <div className="p-6">
                  <p className="text-xs text-ink/50">{post.date}</p>
                  <h2 className="mt-2 font-display text-lg font-bold leading-snug text-ink group-hover:text-accent">
                    {post.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-ink/65">{post.excerpt}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent">
                    Read More
                    <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
