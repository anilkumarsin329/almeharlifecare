import Image from "next/image";
import Link from "next/link";
import { ArticleCard } from "@/components/content/article-card";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { getArticles } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Wellness Journal",
  description:
    "Short, practical reading from AL MEHAR LIFE CARE on Ayurvedic living, balanced food and reading product labels.",
  path: "/journal",
});

export default async function JournalPage() {
  const [lead, ...rest] = await getArticles();
  return (
    <>
      <PageHero
        title="Wellness journal"
        crumbs={[{ label: "Journal", href: "/journal" }]}
      >
        <p>Short, practical reading on herbs, food and daily routine.</p>
      </PageHero>
      <div className="shell section-y">
        <article className="group relative grid items-center gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-sand">
            <Image
              src={lead.image.url}
              alt={lead.image.altText}
              fill
              loading="eager"
              sizes="(min-width: 1024px) 52vw, 92vw"
              className="object-cover transition-transform duration-[1200ms] ease-out-soft group-hover:scale-[1.03]"
            />
          </div>
          <div>
            <p className="text-sm text-bronze">
              {lead.category}, {lead.readingTime}
            </p>
            <h2 className="title-lg mt-2 text-forest">
              <Link
                href={`/journal/${lead.handle}`}
                className="after:absolute after:inset-0 group-hover:text-bronze"
              >
                {lead.title}
              </Link>
            </h2>
            <p className="mt-4 max-w-[46ch] text-[1.0625rem] text-muted">
              {lead.excerpt}
            </p>
            <span
              aria-hidden="true"
              className="mt-6 inline-block text-[0.9375rem] font-medium text-forest underline decoration-gold underline-offset-8"
            >
              Read More
            </span>
          </div>
        </article>
        <ul className="mt-16 grid gap-12 border-t border-forest/12 pt-16 md:grid-cols-2 md:gap-10 lg:mt-24 lg:pt-24">
          {rest.map((article) => (
            <li key={article.handle}>
              <Reveal className="h-full">
                <ArticleCard article={article} headingLevel="h2" />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
