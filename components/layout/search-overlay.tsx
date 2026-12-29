"use client";

import { Search, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useStore } from "@/components/providers";
import { Price } from "@/components/product/price";
import { ProductMedia } from "@/components/product/product-media";
import { Overlay } from "@/components/ui/overlay";
import { searchProducts } from "@/lib/product-query";

const suggestions = ["Hair oil", "Shampoo", "Majoon", "Amla", "Combo"];

export function SearchOverlay() {
  const { panel, closeOverlays } = useStore();
  return (
    <Overlay
      open={panel === "search"}
      placement="top"
      label="Search products"
      onClose={closeOverlays}
      className="max-h-dvh"
    >
      <SearchPanel onClose={closeOverlays} />
    </Overlay>
  );
}

function SearchPanel({ onClose }: { onClose: () => void }) {
  const { products } = useStore();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const trimmed = query.trim();
  const results = trimmed
    ? searchProducts(products, trimmed)
    : products.filter((product) => product.bestSeller);

  return (
    <div className="shell pb-10 pt-5 lg:pb-14">
      <form
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          onClose();
          router.push(
            trimmed ? `/shop?q=${encodeURIComponent(trimmed)}` : "/shop",
          );
        }}
        className="flex items-center gap-3 border-b border-forest/30 focus-within:border-forest"
      >
        <Search
          aria-hidden="true"
          strokeWidth={1.5}
          className="size-5 shrink-0 text-bronze"
        />
        <input
          data-autofocus
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          aria-label="Search products or ingredients"
          placeholder="Search products or ingredients"
          enterKeyHint="search"
          className="h-16 min-w-0 flex-1 bg-transparent font-display text-2xl text-forest outline-none placeholder:text-muted [&::-webkit-search-cancel-button]:hidden"
        />
        <button
          type="button"
          aria-label="Close search"
          onClick={onClose}
          className="-mr-2 grid size-11 shrink-0 place-items-center rounded-full text-forest hover:bg-sand"
        >
          <X aria-hidden="true" strokeWidth={1.5} className="size-[1.375rem]" />
        </button>
      </form>

      <ul className="no-scrollbar -mx-5 mt-5 flex gap-2 overflow-x-auto px-5">
        {suggestions.map((suggestion) => (
          <li key={suggestion}>
            <button
              type="button"
              onClick={() => setQuery(suggestion)}
              className="min-h-10 whitespace-nowrap rounded-full border border-forest/20 px-4 text-sm text-forest hover:border-forest"
            >
              {suggestion}
            </button>
          </li>
        ))}
      </ul>

      <p aria-live="polite" className="mt-7 text-sm text-muted">
        {!trimmed
          ? "Best sellers"
          : results.length === 0
            ? `Nothing matches “${trimmed}”. Try a product name or an ingredient such as neem.`
            : `${results.length} ${results.length === 1 ? "result" : "results"} for “${trimmed}”`}
      </p>
      <ul className="mt-3 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
        {results.slice(0, 8).map((product) => (
          <li key={product.id}>
            <Link
              href={`/products/${product.handle}`}
              onClick={onClose}
              className="group flex items-center gap-4 py-3"
            >
              <span className="relative aspect-[4/5] w-[4.5rem] shrink-0 overflow-hidden rounded-xl bg-sand">
                <ProductMedia image={product.images[0]} decorative sizes="72px" />
              </span>
              <span>
                <span className="block font-display text-lg font-medium leading-tight text-forest group-hover:text-bronze">
                  {product.title}
                </span>
                <span className="mt-1 block">
                  <Price product={product} />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
