import Image from "next/image";
import Link from "next/link";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { BLOG_POSTS } from "@/lib/data";
import { ArrowRightIcon, PlayIcon } from "./icons";

export default function Blog() {
  return (
    <section id="blog" className="bg-ink py-20 lg:py-28" aria-label="Our latest news and blogs">
      <div className="shell">
        <SectionHeading
          dark
          label="News & Blogs"
          align="center"
          title={
            <>
              Our Latest{" "}
              <span className="script-accent" aria-hidden="true">
                News
              </span>{" "}
              &amp; Blogs
            </>
          }
          action={
            <Link href="/blog" className="btn-outline-light">
              View All Blogs
              <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
            </Link>
          }
        />

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {BLOG_POSTS.map((post, i) => (
            <Reveal key={post.slug} delay={0.06 * i} as="article">
              <Link
                href={`/blog/${post.slug}`}
                className="group block h-full overflow-hidden rounded-3xl bg-ink-light transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover"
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
                  {post.isVideo && (
                    <span className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-accent text-white shadow-card">
                      <PlayIcon className="h-5 w-5" aria-hidden="true" />
                    </span>
                  )}
                </div>
                <div className="p-6">
                  <p className="text-xs text-base/50">{post.date}</p>
                  <h3 className="mt-2 font-display text-lg font-bold leading-snug text-base transition-colors group-hover:text-accent-light">
                    {post.title}
                  </h3>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent-light">
                    Read More
                    <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
