"use client";

import { m } from "framer-motion";
import { Eye } from "lucide-react";
import Link from "next/link";
import { useCart, useStore } from "@/components/providers";
import { buttonClass } from "@/components/ui/button";
import { discountPercent } from "@/lib/format";
import type { Product } from "@/lib/types";
import { Price } from "./price";
import { ProductName } from "./product-name";
import { ProductMedia } from "./product-media";
import { WishlistButton } from "./wishlist-button";

export function ProductCard({
  product,
  headingLevel: Heading = "h3",
  eager = false,
}: {
  product: Product;
  headingLevel?: "h2" | "h3";
  eager?: boolean;
}) {
  const { openQuickView } = useStore();
  const { add } = useCart();
  const discount = discountPercent(product);
  const href = `/products/${product.handle}`;

  return (
    <article className="group flex h-full flex-col">
      <div className="relative aspect-[4/5] overflow-hidden rounded-card bg-gradient-to-b from-[#f1ead9] to-[#e2d8c1]">
        <Link href={href} aria-hidden="true" tabIndex={-1}>
          <m.div
            className="absolute inset-0"
            whileHover={{ y: -8, scale: 1.035 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <ProductMedia
              image={product.images[0]}
              decorative
              eager={eager}
              sizes="(min-width: 1024px) 24vw, 48vw"
            />
          </m.div>
        </Link>
        {discount !== null && (
          <span className="pointer-events-none absolute left-2.5 top-2.5 rounded-full bg-forest px-2.5 py-1 text-[0.6875rem] font-medium tabular-nums text-ivory sm:left-4 sm:top-4 sm:px-3 sm:text-xs">
            {discount}% off
          </span>
        )}
        <WishlistButton
          product={product}
          className="absolute right-2 top-2 sm:right-3 sm:top-3"
        />
        <button
          type="button"
          onClick={() => openQuickView(product)}
          aria-label={`Quick view ${product.title}`}
          className="absolute bottom-2.5 right-2.5 grid size-10 place-items-center rounded-full bg-ivory text-forest shadow-float transition duration-300 hover:bg-white sm:bottom-3 sm:right-3 sm:size-11 lg:inset-x-4 lg:bottom-4 lg:flex lg:w-auto lg:justify-center lg:gap-2 lg:text-sm lg:font-medium lg:[@media(hover:hover)]:translate-y-2 lg:[@media(hover:hover)]:opacity-0 lg:[@media(hover:hover)]:group-focus-within:translate-y-0 lg:[@media(hover:hover)]:group-focus-within:opacity-100 lg:[@media(hover:hover)]:group-hover:translate-y-0 lg:[@media(hover:hover)]:group-hover:opacity-100"
        >
          <Eye aria-hidden="true" strokeWidth={1.5} className="size-[1.1rem]" />
          <span className="hidden lg:inline">Quick view</span>
        </button>
      </div>
      <div className="flex flex-1 flex-col pt-3 sm:pt-5">
        <Heading className="text-[1rem] leading-snug text-forest sm:text-[1.4375rem]">
          <Link href={href} className="hover:text-bronze">
            <ProductName>{product.title}</ProductName>
          </Link>
        </Heading>
        <p className="mt-1 text-xs text-muted sm:mt-1.5 sm:text-sm">{product.size}</p>
        <div className="mt-auto pt-3">
          <Price product={product} />
          <button
            type="button"
            onClick={() => add(product)}
            aria-label={`Add ${product.title} to cart`}
            className={buttonClass("outline", "mt-3 w-full px-2 text-sm sm:mt-4 sm:px-7 sm:text-[0.9375rem]")}
          >
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
}

export function ProductGrid({
  products,
  headingLevel,
  eagerCount = 0,
}: {
  products: Product[];
  headingLevel?: "h2" | "h3";
  eagerCount?: number;
}) {
  return (
    <ul className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-4 lg:gap-x-7 lg:gap-y-14">
      {products.map((product, index) => (
        <li key={product.id}>
          <ProductCard
            product={product}
            headingLevel={headingLevel}
            eager={index < eagerCount}
          />
        </li>
      ))}
    </ul>
  );
}

export function ProductGridSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div
      role="status"
      aria-label="Loading products"
      className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-7"
    >
      {Array.from({ length: count }, (_, index) => (
        <div key={index}>
          <div className="skeleton aspect-[4/5] rounded-card" />
          <div className="skeleton mt-4 h-5 w-4/5 rounded-full" />
          <div className="skeleton mt-2 h-4 w-2/5 rounded-full" />
          <div className="skeleton mt-4 h-11 rounded-full" />
        </div>
      ))}
    </div>
  );
}
