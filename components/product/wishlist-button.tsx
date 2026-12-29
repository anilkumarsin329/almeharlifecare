"use client";

import { m } from "framer-motion";
import { Heart } from "lucide-react";
import { useWishlist } from "@/components/providers";
import { cx } from "@/lib/format";
import type { Product } from "@/lib/types";

export function WishlistButton({
  product,
  className,
}: {
  product: Product;
  className?: string;
}) {
  const wishlist = useWishlist();
  const saved = wishlist.has(product.handle);
  return (
    <m.button
      type="button"
      whileTap={{ scale: 0.88 }}
      aria-pressed={saved}
      aria-label={`Save ${product.title} to wishlist`}
      onClick={() => wishlist.toggle(product)}
      className={cx(
        "grid size-11 place-items-center rounded-full bg-ivory text-forest shadow-float transition-colors hover:bg-white",
        className,
      )}
    >
      <Heart
        aria-hidden="true"
        strokeWidth={1.5}
        className={cx("size-[1.15rem]", saved && "fill-bronze text-bronze")}
      />
    </m.button>
  );
}
