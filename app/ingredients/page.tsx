import Image from "next/image";
import Link from "next/link";
import { ArchOutline } from "@/components/ui/arch";
import { ButtonLink } from "@/components/ui/button";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { ingredients } from "@/data/ingredients";
import { getProductsByHandle } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Ingredients",
  description:
    "The herbs named on AL MEHAR LIFE CARE labels, from amla and bhringraj to ashwagandha and saffron, with the products that contain them.",
  path: "/ingredients",
});

export default async function IngredientsPage() {
  const entries = await Promise.all(
    ingredients.map(async (ingredient) => ({
      ingredient,
      products: await getProductsByHandle(ingredient.foundIn),
    })),
  );

  return (
    <>
      <PageHero
        title="What is in it, and what it is"
        crumbs={[{ label: "Ingredients", href: "/ingredients" }]}
        image={{
          url: "/images/ingredients/ashwagandha.webp",
          altText: "Dried ashwagandha roots",
        }}
      >
        <p>
          Twelve plants named on our packs and product pages. The descriptions
          are about the plants themselves; they are not health claims.
        </p>
      </PageHero>

      <div className="shell section-y">
        <ul className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-12 lg:gap-y-20">
          {entries.map(({ ingredient, products }) => (
            <li key={ingredient.handle} id={ingredient.handle}>
              <Reveal>
                <div className="relative mx-2 aspect-[4/5]">
                  <div className="arch absolute inset-0 overflow-hidden bg-sand">
                    <Image
                      src={ingredient.image}
                      alt={ingredient.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 28vw, (min-width: 640px) 44vw, 88vw"
                      className="object-cover"
                    />
                  </div>
                  <ArchOutline className="-inset-2 size-[calc(100%+1rem)] text-gold" />
                </div>
                <h2 className="title-md mt-7 text-forest">
                  {ingredient.name}{" "}
                  <span lang="hi" className="font-sans text-lg text-bronze">
                    {ingredient.hindi}
                  </span>
                </h2>
                <p className="text-sm text-muted">
                  <i lang="la">{ingredient.botanical}</i>
                </p>
                <p className="mt-3 leading-relaxed">{ingredient.description}</p>
                <p className="mt-4 text-sm leading-7 text-muted">
                  Found in{" "}
                  {products.map((product, index) => (
                    <span key={product.id}>
                      {index > 0 && ", "}
                      <Link
                        href={`/products/${product.handle}`}
                        className="text-forest underline decoration-gold underline-offset-4 hover:text-bronze"
                      >
                        {product.shortTitle}
                      </Link>
                    </span>
                  ))}
                </p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <section className="bg-sand">
        <div className="shell flex flex-col gap-7 py-16 lg:flex-row lg:items-center lg:justify-between lg:py-20">
          <div>
            <h2 className="title-lg text-forest">Always read the pack</h2>
            <p className="mt-4 max-w-[58ch] text-[1.0625rem]">
              The label on the product you receive is the final word on its
              ingredients and directions. If you have an allergy, are pregnant
              or take medication, check with a qualified practitioner first.
            </p>
          </div>
          <ButtonLink
            href="/journal/how-to-read-an-ayurvedic-label"
            className="shrink-0 self-start lg:self-auto"
          >
            How to read a label
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
