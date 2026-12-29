import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import type { Policy } from "@/data/policies";
import { footerNav, site } from "@/data/site";
import { cx } from "@/lib/format";
import { Prose } from "./prose";

export function PolicyPage({ policy, path }: { policy: Policy; path: string }) {
  return (
    <>
      <PageHero title={policy.title} crumbs={[{ label: policy.title, href: path }]}>
        {policy.updated && <p>{policy.updated}</p>}
      </PageHero>
      <div className="shell grid gap-x-20 gap-y-12 py-12 lg:grid-cols-[15rem_1fr] lg:py-20">
        <nav aria-label="Policies" className="lg:sticky lg:top-24 lg:self-start">
          <ul className="no-scrollbar -mx-5 flex overflow-x-auto px-5 sm:mx-0 sm:px-0 lg:block lg:border-l lg:border-forest/15">
            {footerNav.support.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={href === path ? "page" : undefined}
                  className={cx(
                    "flex min-h-11 items-center whitespace-nowrap border-b-2 px-4 text-[0.9375rem] lg:-ml-px lg:border-b-0 lg:border-l-2",
                    href === path
                      ? "border-gold font-medium text-forest"
                      : "border-transparent text-muted hover:text-forest",
                  )}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="max-w-[68ch] space-y-10">
          {policy.sections.map(({ heading, blocks }, index) => (
            <section key={index}>
              {heading && (
                <h2 className="mb-3 text-[1.625rem] leading-tight text-forest">
                  {heading}
                </h2>
              )}
              <Prose blocks={blocks} />
            </section>
          ))}
          <p className="border-t border-forest/15 pt-6 text-muted">
            Questions? Write to{" "}
            <a
              href={`mailto:${site.email}`}
              className="text-forest underline decoration-gold underline-offset-4"
            >
              {site.email}
            </a>{" "}
            or call{" "}
            <a
              href={site.phone.href}
              className="whitespace-nowrap text-forest underline decoration-gold underline-offset-4"
            >
              {site.phone.display}
            </a>
            .
          </p>
        </div>
      </div>
    </>
  );
}
