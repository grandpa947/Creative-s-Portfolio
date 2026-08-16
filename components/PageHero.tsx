import Breadcrumbs, { type Crumb } from "./Breadcrumbs";
import SectionLabel from "./SectionLabel";

interface PageHeroProps {
  crumbs: Crumb[];
  label: string;
  title: string;
  description?: string;
}

/** Shared header block for secondary pages: breadcrumbs + label + title. */
export default function PageHero({ crumbs, label, title, description }: PageHeroProps) {
  return (
    <section className="dot-grid border-b border-line bg-base">
      <div className="shell py-14 lg:py-16">
        <Breadcrumbs items={crumbs} />
        <div className="mt-6">
          <SectionLabel>{label}</SectionLabel>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-tight text-ink sm:text-5xl">
            {title}
          </h1>
          {description && (
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink/65">{description}</p>
          )}
        </div>
      </div>
    </section>
  );
}
