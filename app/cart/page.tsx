import type { Metadata } from "next";
import { CartView } from "@/components/cart/cart-view";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Your Cart",
    description: "Review the products in your AL MEHAR LIFE CARE cart.",
    path: "/cart",
  }),
  robots: { index: false },
};

export default function CartPage() {
  return (
    <div className="shell min-h-[32rem] pb-20 pt-4 lg:pb-28 lg:pt-6">
      <Breadcrumbs items={[{ label: "Cart", href: "/cart" }]} />
      <h1 className="title-lg mb-8 mt-4 text-forest lg:mb-10">Your cart</h1>
      <CartView />
    </div>
  );
}
