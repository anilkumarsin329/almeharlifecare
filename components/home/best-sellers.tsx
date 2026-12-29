import { ProductGrid } from "@/components/product/product-card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Product } from "@/lib/types";

export function BestSellers({ products }: { products: Product[] }) {
  return (
    <section className="bg-white">
      <div className="shell section-y">
        <SectionHeading
          title="Best sellers"
          link={{ href: "/shop", label: "View all products" }}
        >
          Four favourites from the AL MEHAR LIFE CARE shelf, with free shipping
          across India.
        </SectionHeading>
        <Reveal>
          <ProductGrid products={products} />
        </Reveal>
      </div>
    </section>
  );
}
