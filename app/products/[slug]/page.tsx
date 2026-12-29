import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductGallery } from "@/components/product/gallery";
import { ProductName } from "@/components/product/product-name";
import { Price } from "@/components/product/price";
import { ProductGrid } from "@/components/product/product-card";
import {
  DeliveryNotes,
  PurchaseControls,
} from "@/components/product/purchase-controls";
import { StickyBuyBar } from "@/components/product/sticky-buy-bar";
import { Accordion } from "@/components/ui/accordion";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { JsonLd } from "@/components/ui/json-ld";
import { site } from "@/data/site";
import {
  getCollection,
  getProduct,
  getProducts,
  getProductsByHandle,
} from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";

export async function generateStaticParams() {
  return (await getProducts()).map(({ handle }) => ({ slug: handle }));
}

export async function generateMetadata({
  params,
}: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) return { title: "Product not found" };
  return pageMetadata({
    title: product.title,
    description: `${product.summary} ${product.size}. Free shipping across India from AL MEHAR LIFE CARE.`,
    path: `/products/${slug}`,
    image: product.images.find(({ kind }) => kind === "photo"),
  });
}

export default async function ProductPage({
  params,
}: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();

  const [collection, related] = await Promise.all([
    getCollection(product.collection),
    getProductsByHandle(product.related),
  ]);

  return (
    <>
      <div className="shell pt-4 lg:pt-6">
        <Breadcrumbs
          items={[
            { label: "Shop", href: "/shop" },
            ...(collection
              ? [
                  {
                    label: collection.title,
                    href: `/collections/${collection.handle}`,
                  },
                ]
              : []),
            { label: product.shortTitle, href: `/products/${slug}` },
          ]}
        />
      </div>

      <div className="shell grid gap-x-14 gap-y-8 pb-16 pt-4 lg:grid-cols-[1.12fr_1fr] lg:pb-24 lg:pt-6 xl:gap-x-20">
        <ProductGallery images={product.images} title={product.title} />

        <div className="lg:sticky lg:top-24 lg:self-start">
          <h1 className="title-lg text-forest">
            <ProductName>{product.title}</ProductName>
          </h1>
          <p className="mt-3 text-muted">{product.size}</p>
          <div className="mt-5">
            <Price product={product} size="lg" />
            <p className="mt-1 text-sm text-muted">Taxes included</p>
          </div>
          <p className="mt-6 max-w-[56ch] text-[1.0625rem] leading-relaxed">
            {product.description[0]}
          </p>
          {product.includes && (
            <div className="mt-5">
              <h2 className="font-sans text-[0.9375rem] font-medium tracking-normal">
                In the pack
              </h2>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-[0.9375rem] marker:text-gold">
                {product.includes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}
          <div id="purchase" className="mt-8">
            <PurchaseControls product={product} showBuyNow />
          </div>
          <div className="mt-7 border-t border-forest/12 pt-6">
            <DeliveryNotes />
            <Link
              href="/shipping-policy"
              className="mt-3 inline-flex min-h-11 items-center text-sm text-forest underline decoration-gold underline-offset-4 hover:text-bronze"
            >
              Read the shipping policy
            </Link>
          </div>
        </div>
      </div>

      <section className="bg-white">
        <div className="shell section-y grid gap-x-20 gap-y-14 lg:grid-cols-[1fr_1fr]">
          <div>
            <h2 className="title-md text-forest">Overview</h2>
            <div className="mt-5 max-w-[60ch] space-y-4 leading-relaxed">
              {product.description.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <h2 className="title-md mt-14 text-forest">Ingredients</h2>
            <p className="mt-4 text-muted">{product.ingredientsIntro}</p>
            {product.ingredients.length > 0 && (
              <ul className="mt-5 grid border-t border-forest/12 sm:grid-cols-2 sm:gap-x-10">
                {product.ingredients.map(({ name, amount }) => (
                  <li
                    key={name}
                    className="flex justify-between gap-4 border-b border-forest/12 py-2.5 text-[0.9375rem]"
                  >
                    <span>{name}</span>
                    {amount && (
                      <span className="shrink-0 text-muted tabular-nums">
                        {amount}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            )}
            {product.otherIngredients && (
              <p className="mt-4 text-sm leading-relaxed text-muted">
                {product.otherIngredients}
              </p>
            )}
          </div>

          <div>
            <h2 className="title-md text-forest">How to use</h2>
            <ul className="mt-5 max-w-[60ch] list-disc space-y-3 pl-5 leading-relaxed marker:text-gold">
              {product.howToUse.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ul>
            <h2 className="title-md mt-14 text-forest">Specifications</h2>
            <dl className="mt-5 border-t border-forest/12 text-[0.9375rem]">
              {product.specifications.map(({ label, value }) => (
                <div
                  key={label}
                  className="grid grid-cols-[9.5rem_1fr] gap-4 border-b border-forest/12 py-3"
                >
                  <dt className="text-muted">{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="shell section-y grid gap-x-20 gap-y-8 lg:grid-cols-[0.7fr_1fr]">
        <div>
          <h2 className="title-lg text-forest">Questions, answered</h2>
          <p className="mt-4 max-w-[36ch] text-muted">
            Can’t find what you need?{" "}
            <Link
              href="/contact"
              className="text-forest underline decoration-gold underline-offset-4 hover:text-bronze"
            >
              Ask us directly
            </Link>
            .
          </p>
        </div>
        <Accordion
          items={product.faqs.map(({ question, answer }) => ({
            title: question,
            content: answer,
          }))}
        />
      </section>

      {related.length > 0 && (
        <section className="border-t border-forest/10">
          <div className="shell section-y">
            <h2 className="title-lg mb-10 text-forest">You may also like</h2>
            <ProductGrid products={related} />
          </div>
        </section>
      )}

      <StickyBuyBar product={product} watch="purchase" />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: product.title,
          description: product.description.join(" "),
          image: product.images.map(({ url }) => `${site.url}${url}`),
          brand: { "@type": "Brand", name: site.name },
          offers: {
            "@type": "Offer",
            url: `${site.url}/products/${product.handle}`,
            price: product.price.amount,
            priceCurrency: product.price.currencyCode,
            availability: product.availableForSale
              ? "https://schema.org/InStock"
              : "https://schema.org/OutOfStock",
          },
        }}
      />
    </>
  );
}
