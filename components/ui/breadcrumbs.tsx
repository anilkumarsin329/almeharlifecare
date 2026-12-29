import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { site } from "@/data/site";
import { JsonLd } from "./json-ld";

export type Crumb = { label: string; href: string };

/** The last crumb is the current page and is not a link. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const crumbs = [{ label: "Home", href: "/" }, ...items];
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-2 text-sm opacity-80">
        {crumbs.map(({ label, href }, index) => {
          const last = index === crumbs.length - 1;
          return (
            <li key={href} className="flex items-center gap-2">
              {last ? (
                <span aria-current="page">{label}</span>
              ) : (
                <>
                  <Link
                    href={href}
                    className="inline-flex min-h-10 items-center underline-offset-4 hover:underline"
                  >
                    {label}
                  </Link>
                  <ChevronRight aria-hidden="true" className="size-3.5 opacity-60" />
                </>
              )}
            </li>
          );
        })}
      </ol>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: crumbs.map(({ label, href }, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: label,
            item: new URL(href, site.url).toString(),
          })),
        }}
      />
    </nav>
  );
}
