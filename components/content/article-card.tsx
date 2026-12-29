import Image from "next/image";
import Link from "next/link";
import type { Article } from "@/lib/types";

export function ArticleCard({
  article,
  headingLevel: Heading = "h3",
}: {
  article: Article;
  headingLevel?: "h2" | "h3";
}) {
  return (
    <article className="group relative flex h-full flex-col">
      <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-sand">
        <Image
          src={article.image.url}
          alt={article.image.altText}
          fill
          sizes="(min-width: 768px) 32vw, 92vw"
          className="object-cover transition-transform duration-[1200ms] ease-out-soft group-hover:scale-105"
        />
      </div>
      <p className="mt-5 text-sm text-bronze">{article.category}</p>
      <Heading className="mt-1.5 text-[1.625rem] leading-[1.18] text-forest">
        <Link
          href={`/journal/${article.handle}`}
          className="after:absolute after:inset-0 group-hover:text-bronze"
        >
          {article.title}
        </Link>
      </Heading>
      <p className="mt-3 text-muted">{article.excerpt}</p>
      <span
        aria-hidden="true"
        className="mt-auto pt-5 text-[0.9375rem] font-medium text-forest underline decoration-gold underline-offset-8 group-hover:text-bronze"
      >
        Read More
      </span>
    </article>
  );
}
