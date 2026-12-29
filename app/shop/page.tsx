import { Suspense } from "react";
import { ProductGridSkeleton } from "@/components/product/product-card";
import { ShopBrowser } from "@/components/product/shop-browser";
import { PageHero } from "@/components/ui/page-hero";
import { getCollections, getProducts } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Shop All Products",
  description:
    "Browse every AL MEHAR LIFE CARE product: BIG Hair shampoo and oil, AZAM-E-GOLD capsules and oil, and AL-MAJOON-E-JOSH. Free shipping across India.",
  path: "/shop",
});

export default async function ShopPage() {
  const [products, collections] = await Promise.all([
    getProducts(),
    getCollections(),
  ]);
  return (
    <>
      <PageHero title="The full shelf" crumbs={[{ label: "Shop", href: "/shop" }]}>
        <p>
          Hair care and wellness products from AL MEHAR LIFE CARE, with free
          shipping across India.
        </p>
      </PageHero>
      <div className="shell pb-20 pt-8 lg:pb-28 lg:pt-10">
        <Suspense fallback={<ProductGridSkeleton count={8} />}>
          <ShopBrowser products={products} collections={collections} />
        </Suspense>
      </div>
    </>
  );
}
