"use client";

import { X } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { buttonClass } from "@/components/ui/button";
import { cx } from "@/lib/format";
import {
  isSortValue,
  searchProducts,
  sortOptions,
  sortProducts,
} from "@/lib/product-query";
import type { Collection, Product } from "@/lib/types";
import { ProductGrid } from "./product-card";

/**
 * Filters live in the URL, so a filtered view can be shared, bookmarked and
 * reached from the search overlay.
 */
export function ShopBrowser({
  products,
  collections,
}: {
  products: Product[];
  collections: Collection[];
}) {
  const params = useSearchParams();
  const query = params.get("q")?.trim() ?? "";
  const category = collections.find(
    ({ handle }) => handle === params.get("category"),
  );
  const sortParam = params.get("sort");
  const sort = isSortValue(sortParam) ? sortParam : "featured";

  const matches = searchProducts(products, query).filter(
    (product) => !category || product.collection === category.handle,
  );
  const results = sortProducts(matches, sort);

  function update(changes: Record<string, string | null>) {
    const next = new URLSearchParams(params);
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    const search = next.toString();
    window.history.replaceState(null, "", search ? `/shop?${search}` : "/shop");
  }

  const filters = [
    { handle: null, title: "All" },
    ...collections.map(({ handle, title }) => ({ handle, title })),
  ];

  return (
    <div>
      <div className="flex flex-col gap-4 border-b border-forest/12 pb-6 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="group"
          aria-label="Filter by category"
          className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0"
        >
          {filters.map(({ handle, title }) => {
            const active = (category?.handle ?? null) === handle;
            return (
              <button
                key={title}
                type="button"
                aria-pressed={active}
                onClick={() => update({ category: handle })}
                className={cx(
                  "min-h-11 whitespace-nowrap rounded-full border px-5 text-[0.9375rem] transition-colors",
                  active
                    ? "border-forest bg-forest text-ivory"
                    : "border-forest/25 text-forest hover:border-forest",
                )}
              >
                {title}
              </button>
            );
          })}
        </div>
        <div className="flex items-center justify-between gap-5">
          <p aria-live="polite" className="text-sm text-muted">
            {results.length} {results.length === 1 ? "product" : "products"}
          </p>
          <SortSelect
            value={sort}
            onChange={(value) =>
              update({ sort: value === "featured" ? null : value })
            }
          />
        </div>
      </div>

      {query && (
        <button
          type="button"
          onClick={() => update({ q: null })}
          aria-label={`Clear search for ${query}`}
          className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-sand px-5 text-[0.9375rem] text-forest hover:bg-[#e2d8c1]"
        >
          Search: “{query}”
          <X aria-hidden="true" className="size-4" />
        </button>
      )}

      <div className="mt-8 lg:mt-10">
        {results.length > 0 ? (
          <ProductGrid products={results} headingLevel="h2" eagerCount={4} />
        ) : (
          <div className="mx-auto max-w-md py-16 text-center">
            <h2 className="title-md text-forest">
              {query
                ? "No products match that search"
                : `${category?.title ?? "This range"} is on its way`}
            </h2>
            <p className="mt-3 text-muted">
              {query
                ? "Check the spelling, or try an ingredient such as neem or amla."
                : "There is nothing on sale here yet. The rest of the shop is open."}
            </p>
            <button
              type="button"
              onClick={() => update({ q: null, category: null })}
              className={buttonClass("primary", "mt-7")}
            >
              Show all products
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function SortSelect({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="flex items-center gap-3 text-sm text-muted">
      Sort by
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="min-h-11 rounded-full border border-forest/25 bg-transparent pl-4 pr-3 text-[0.9375rem] text-forest"
      >
        {sortOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
