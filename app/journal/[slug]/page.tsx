import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArticleCard } from "@/components/content/article-card";
import { Prose } from "@/components/content/prose";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { getArticle, getArticles } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";

export async function generateStaticParams() {
  return (await getArticles()).map(({ handle }) => ({ slug: handle }));
}

export async function generateMetadata({
  params,
}: PageProps<"/journal/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) return { title: "Article not found" };
  return pageMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/journal/${slug}`,
    image: article.image,
  });
}

export default async function ArticlePage({
  params,
}: PageProps<"/journal/[slug]">) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();
  const more = (await getArticles()).filter(({ handle }) => handle !== slug);

  return (
    <>
      <article>
        <header className="shell pt-4 lg:pt-6">
          <Breadcrumbs
            items={[
              { label: "Journal", href: "/journal" },
              { label: article.title, href: `/journal/${slug}` },
            ]}
          />
          <div className="mx-auto max-w-4xl pb-10 pt-10 text-center lg:pb-14 lg:pt-16">
            <p className="text-bronze">
              {article.category}, {article.readingTime}
            </p>
            <h1 className="title-lg mt-3 text-forest">{article.title}</h1>
            <p className="mx-auto mt-5 max-w-[52ch] text-lg text-muted">
              {article.excerpt}
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-sand sm:aspect-[16/9] lg:aspect-[2.2]">
            <Image
              src={article.image.url}
              alt={article.image.altText}
              fill
              preload
              sizes="(min-width: 1376px) 78rem, 94vw"
              className="object-cover"
            />
          </div>
        </header>
        <div className="shell py-12 lg:py-20">
          <div className="mx-auto max-w-[66ch]">
            <Prose blocks={article.body} />
            <p className="mt-10 border-t border-forest/15 pt-6 text-sm text-muted">
              This article is general information, not medical advice.
            </p>
          </div>
        </div>
      </article>
      <section className="bg-white">
        <div className="shell section-y">
          <h2 className="title-lg mb-10 text-forest">Keep reading</h2>
          <ul className="grid gap-12 md:grid-cols-2 md:gap-10">
            {more.slice(0, 2).map((item) => (
              <li key={item.handle}>
                <ArticleCard article={item} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
