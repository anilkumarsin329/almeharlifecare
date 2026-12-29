import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CollectionProducts } from "@/components/product/collection-products";
import { ProductGrid } from "@/components/product/product-card";
import { ButtonLink } from "@/components/ui/button";
import { PageHero } from "@/components/ui/page-hero";
import {
  getBestSellers,
  getCollection,
  getCollections,
  getProducts,
} from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";

export async function generateStaticParams() {
  return (await getCollections()).map(({ handle }) => ({ slug: handle }));
}

export async function generateMetadata({
  params,
}: PageProps<"/collections/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const collection = await getCollection(slug);
  if (!collection) return { title: "Collection not found" };
  return pageMetadata({
    title: collection.title,
    description: collection.longDescription,
    path: `/collections/${slug}`,
    image: collection.image,
  });
}

export default async function CollectionPage({
  params,
}: PageProps<"/collections/[slug]">) {
  const { slug } = await params;
  const collection = await getCollection(slug);
  if (!collection) notFound();

  const products = (await getProducts()).filter(
    (product) => product.collection === collection.handle,
  );

  return (
    <>
      <PageHero
        title={collection.title}
        image={collection.image}
        crumbs={[
          { label: "Shop", href: "/shop" },
          { label: collection.title, href: `/collections/${slug}` },
        ]}
      >
        <p>{collection.longDescription}</p>
      </PageHero>
      <div className="shell pb-20 pt-10 lg:pb-28 lg:pt-14">
        {products.length > 0 ? (
          <CollectionProducts products={products} />
        ) : (
          <ComingSoon title={collection.title} />
        )}
      </div>
    </>
  );
}

async function ComingSoon({ title }: { title: string }) {
  const bestSellers = await getBestSellers();
  return (
    <>
      <div className="mx-auto max-w-xl py-8 text-center lg:py-12">
        <h2 className="title-lg text-forest">Not on the shelf yet</h2>
        <p className="mt-4 text-[1.0625rem] text-muted">
          We don’t have a {title.toLowerCase()} product on sale at the moment.
          In the meantime, read about balanced everyday eating, or see what
          is available now.
        </p>
        <ButtonLink
          href="/journal/why-a-balanced-diet-matters"
          variant="outline"
          className="mt-7"
        >
          Read about balanced eating
        </ButtonLink>
      </div>
      <h2 className="title-md mb-8 mt-12 text-forest">Available now</h2>
      <ProductGrid products={bestSellers} />
    </>
  );
}
