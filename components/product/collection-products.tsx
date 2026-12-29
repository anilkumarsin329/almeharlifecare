"use client";

import { useState } from "react";
import { sortProducts, type SortValue } from "@/lib/product-query";
import type { Product } from "@/lib/types";
import { ProductGrid } from "./product-card";
import { SortSelect } from "./shop-browser";

export function CollectionProducts({ products }: { products: Product[] }) {
  const [sort, setSort] = useState<SortValue>("featured");
  return (
    <>
      <div className="mb-8 flex items-center justify-between border-b border-forest/12 pb-6 lg:mb-10">
        <p className="text-sm text-muted">
          {products.length} {products.length === 1 ? "product" : "products"}
        </p>
        <SortSelect
          value={sort}
          onChange={(value) => setSort(value as SortValue)}
        />
      </div>
      <ProductGrid
        products={sortProducts(products, sort)}
        headingLevel="h2"
        eagerCount={4}
      />
    </>
  );
}
