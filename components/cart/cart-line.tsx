"use client";

import Link from "next/link";
import { useStore, type CartLine } from "@/components/providers";
import { ProductMedia } from "@/components/product/product-media";
import { ProductName } from "@/components/product/product-name";
import { QuantityInput } from "@/components/product/quantity-input";
import { removeFromCart, setCartQuantity } from "@/lib/cart-store";
import { formatMoney, rupees } from "@/lib/format";

export function CartLineItem({
  line,
  onNavigate,
}: {
  line: CartLine;
  onNavigate?: () => void;
}) {
  const { notify } = useStore();
  const { product, quantity, total } = line;
  const href = `/products/${product.handle}`;

  return (
    <div className="flex gap-3 py-5 sm:gap-5">
      <Link
        href={href}
        onClick={onNavigate}
        tabIndex={-1}
        aria-hidden="true"
        className="relative aspect-[4/5] w-20 shrink-0 self-start overflow-hidden rounded-xl bg-sand sm:w-24"
      >
        <ProductMedia image={product.images[0]} decorative sizes="96px" />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <Link
              href={href}
              onClick={onNavigate}
              className="font-display text-[1.125rem] font-medium leading-tight text-forest hover:text-bronze sm:text-[1.25rem]"
            >
              <ProductName>{product.title}</ProductName>
            </Link>
            <p className="mt-1 text-sm text-muted">{product.size}</p>
          </div>
          <p className="shrink-0 font-medium text-forest tabular-nums">
            {formatMoney(rupees(total))}
          </p>
        </div>
        <div className="mt-auto flex items-center justify-between gap-3 pt-3">
          <QuantityInput
            size="sm"
            label={`Quantity of ${product.title}`}
            value={quantity}
            onChange={(next) => setCartQuantity(product.handle, next)}
          />
          <button
            type="button"
            aria-label={`Remove ${product.title} from cart`}
            onClick={() => {
              removeFromCart(product.handle);
              notify(`${product.shortTitle} removed from your cart`);
            }}
            className="min-h-11 text-sm text-muted underline decoration-forest/25 underline-offset-4 hover:text-danger"
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}
