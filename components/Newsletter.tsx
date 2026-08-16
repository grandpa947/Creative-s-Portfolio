import Reveal from "./Reveal";
import NewsletterForm from "./NewsletterForm";
import { FingerprintIcon } from "./icons";

export default function Newsletter() {
  return (
    <section id="newsletter" className="bg-base py-20 lg:py-24" aria-label="Newsletter signup">
      <div className="shell">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-ink px-6 py-14 text-center sm:px-12">
            <FingerprintIcon
              className="absolute -left-6 -top-6 h-24 w-24 text-accent/20"
              aria-hidden="true"
            />
            <FingerprintIcon
              className="absolute -bottom-8 -right-6 h-28 w-28 text-accent/15"
              aria-hidden="true"
            />
            <h2 className="mx-auto max-w-2xl font-display text-3xl font-bold text-base sm:text-4xl">
              Subscribe for Digital{" "}
              <span className="script-accent text-4xl sm:text-5xl" aria-hidden="true">
                Growth
              </span>{" "}
              Tips &amp; Updates
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-base/60">
              Join our newsletter for practical design &amp; growth tips. No spam — just value,
              straight to your inbox.
            </p>
            <div className="mx-auto mt-8 max-w-lg">
              <NewsletterForm variant="dark" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
