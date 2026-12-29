import { ArticleCard } from "@/components/content/article-card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Article } from "@/lib/types";

export function JournalPreview({ articles }: { articles: Article[] }) {
  return (
    <section className="bg-white">
      <div className="shell section-y">
        <SectionHeading
          title="Wellness journal"
          link={{ href: "/journal", label: "Read the journal" }}
        >
          Short, practical reading on herbs, food and daily routine.
        </SectionHeading>
        <ul className="grid gap-12 md:grid-cols-3 md:gap-8 lg:gap-10">
          {articles.slice(0, 3).map((article, index) => (
            <li key={article.handle}>
              <Reveal delay={index * 0.08} className="h-full">
                <ArticleCard article={article} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
