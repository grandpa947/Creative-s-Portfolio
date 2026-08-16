import Link from "next/link";
import { ChevronDownIcon } from "./icons";

export interface Crumb {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: Crumb[];
  /**
   * JSON-LD BreadcrumbList for SEO. Rendered inline so it works on
   * server-rendered inner pages.
   */
  jsonLd?: {
    name: string;
    item: string;
  }[];
}

export default function Breadcrumbs({ items, jsonLd }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb">
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: jsonLd.map((item, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: item.name,
                item: item.item,
              })),
            }),
          }}
        />
      )}
      <ol className="flex flex-wrap items-center gap-2 text-sm text-ink/60">
        {items.map((crumb, i) => {
          const isLast = i === items.length - 1;
          return (
            <li key={`${crumb.label}-${i}`} className="flex items-center gap-2">
              {i > 0 && (
                <ChevronDownIcon className="h-4 w-4 -rotate-90 text-ink/40" aria-hidden="true" />
              )}
              {crumb.href && !isLast ? (
                <Link
                  href={crumb.href}
                  className="transition-colors hover:text-accent"
                  aria-current={isLast ? "page" : undefined}
                >
                  {crumb.label}
                </Link>
              ) : (
                <span className="font-semibold text-ink" aria-current="page">
                  {crumb.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
