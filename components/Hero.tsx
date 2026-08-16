import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";
import { ArrowRightIcon, FingerprintIcon, SparkleIcon } from "./icons";

const HERO_PHOTOS = [
  { src: "/images/clients/novara/carousel-01.jpg", alt: "Novara brand campaign design showing a product-focused social post", span: "row-span-2" },
  { src: "/images/clients/mayven-scents/final-2.jpg", alt: "Mayven Scents launch art direction design", span: "" },
  { src: "/images/clients/hope-of-glory/day-1.jpg", alt: "Hope of Glory Church event flyer design", span: "" },
  { src: "/images/clients/fairy-fingers/post-1.jpg", alt: "Fairy Fingers social media design", span: "" },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="dot-grid relative overflow-hidden bg-base"
      aria-label="Introduction"
    >
      <div className="shell grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
        {/* Left copy */}
        <div>
          <Reveal>
            <SectionLabel>Elevate Your Brand With Us</SectionLabel>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.1] text-ink sm:text-5xl lg:text-6xl">
              Empowering Your{" "}
              <span className="script-accent block text-5xl sm:text-6xl" aria-hidden="true">
                Success
              </span>
              with Digital Expertise
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink/65">
              We design modern, responsive websites, build fast &amp; secure web
              applications, craft user-focused UI/UX and shape bold brand identities —
              so your business looks as good as it performs, on every screen.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Link href="/#services" className="btn-accent">
                Explore More
                <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 border-b-2 border-accent pb-1 text-sm font-semibold text-ink transition-colors hover:text-accent"
              >
                <FingerprintIcon className="h-4 w-4 text-accent" aria-hidden="true" />
                View All Services
              </Link>
            </div>
          </Reveal>
        </div>

        {/* Right collage */}
        <Reveal from="right" delay={0.1} className="relative">
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div className="grid grid-cols-2 gap-4">
              {HERO_PHOTOS.map((photo, i) => (
                <div
                  key={photo.src + i}
                  className={`relative overflow-hidden rounded-3xl ${
                    i === 0 ? "row-span-2" : ""
                  }`}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={i === 0 ? 400 : 400}
                    height={i === 0 ? 640 : 360}
                    className="h-full w-full object-cover"
                    sizes="(max-width: 768px) 40vw, 400px"
                  />
                </div>
              ))}
            </div>

            {/* Circular rating badge with orange ring */}
            <div className="absolute -right-4 -top-6 flex h-28 w-28 animate-spin-slow items-center justify-center rounded-full border-2 border-dashed border-accent bg-base p-1 shadow-card sm:h-32 sm:w-32">
              <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-ink text-center text-base">
                <span className="font-display text-2xl font-bold sm:text-3xl">5.0</span>
                <span className="text-[10px] uppercase tracking-wider text-base/70">
                  Client Rating
                </span>
              </div>
            </div>

            {/* Sparkle accents */}
            <SparkleIcon
              className="absolute -left-4 top-10 h-8 w-8 animate-float text-accent"
              aria-hidden="true"
            />
            <SparkleIcon
              className="absolute -bottom-6 right-12 h-6 w-6 text-accent/70"
              aria-hidden="true"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
