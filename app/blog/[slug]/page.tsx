import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { BLOG_POSTS } from "@/lib/data";
import { ArrowRightIcon } from "@/components/icons";

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = BLOG_POSTS.find((p) => p.slug === params.slug);
  if (!post) return { title: "Article not found" };
  return {
    title: post.title,
    description: `${post.excerpt} Read the full article on Designed by Touch.`,
  };
}

export default function BlogPostPage({ params }: Props) {
  const post = BLOG_POSTS.find((p) => p.slug === params.slug);
  if (!post) notFound();

  return (
    <>
      <PageHero
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog" },
          { label: post.category },
        ]}
        label={post.category}
        title={post.title}
        description={`${post.date} • Published by Designed by Touch`}
      />

      <article className="bg-base py-16 lg:py-24" aria-label={post.title}>
        <div className="shell max-w-3xl">
          <Reveal className="overflow-hidden rounded-3xl">
            <Image
              src={post.image}
              alt={post.title}
              width={960}
              height={520}
              className="h-72 w-full object-cover grayscale sm:h-96"
            />
          </Reveal>

          <Reveal className="prose mt-10">
            <p className="leading-relaxed text-ink/75">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
              incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
              exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>
            <h2 className="mt-8 font-display text-2xl font-bold text-ink">Why it matters</h2>
            <p className="mt-4 leading-relaxed text-ink/75">
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu
              fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa
              qui officia deserunt mollit anim id est laborum.
            </p>
            <h2 className="mt-8 font-display text-2xl font-bold text-ink">Key takeaways</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-ink/75">
              <li>Start from a clear, measurable goal before diving into tactics.</li>
              <li>Pair great design with solid technical performance.</li>
              <li>Iterate based on data — never stop optimising.</li>
            </ul>
            <p className="mt-8 leading-relaxed text-ink/75">
              Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque
              laudantium.
            </p>
          </Reveal>

          <Reveal className="mt-12 flex flex-wrap gap-4">
            <Link href="/blog" className="btn-outline">← All Articles</Link>
            <Link href="/#contact" className="btn-accent">
              Get A Quote
              <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </article>
    </>
  );
}
