"use client";

import { Truck, Wallet } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart, useStore } from "@/components/providers";
import { Button } from "@/components/ui/button";
import { addToCart } from "@/lib/cart-store";
import type { Product } from "@/lib/types";
import { QuantityInput } from "./quantity-input";
import { WishlistButton } from "./wishlist-button";

/** Quantity, add to cart and demo buy now; shared by the page and quick view. */
export function PurchaseControls({
  product,
  showBuyNow = false,
}: {
  product: Product;
  showBuyNow?: boolean;
}) {
  const [quantity, setQuantity] = useState(1);
  const { add } = useCart();
  const { notify } = useStore();
  const router = useRouter();

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <QuantityInput
          label={`Quantity of ${product.title}`}
          value={quantity}
          onChange={setQuantity}
        />
        <WishlistButton
          product={product}
          className="size-[3.125rem] border border-forest/25 bg-transparent shadow-none"
        />
        <Button
          onClick={() => add(product, quantity)}
          className="min-w-full flex-1 sm:min-w-48"
        >
          Add to cart
        </Button>
      </div>
      {showBuyNow && (
        <>
          <Button
            variant="gold"
            className="mt-3 w-full"
            onClick={() => {
              addToCart(product.handle, quantity);
              notify("Added to your cart. Checkout isn’t connected in this preview.", "info");
              router.push("/cart");
            }}
          >
            Buy now
          </Button>
          <p className="mt-2.5 text-[0.8125rem] text-muted">
            Preview only: Buy now takes you to the cart, and no payment is taken.
          </p>
        </>
      )}
    </div>
  );
}

export function DeliveryNotes() {
  return (
    <ul className="space-y-3 text-[0.9375rem]">
      <li className="flex gap-3">
        <Truck
          aria-hidden="true"
          strokeWidth={1.5}
          className="mt-0.5 size-5 shrink-0 text-bronze"
        />
        <span>
          Free shipping across India, with delivery estimated at 5–7 business
          days
        </span>
      </li>
      <li className="flex gap-3">
        <Wallet
          aria-hidden="true"
          strokeWidth={1.5}
          className="mt-0.5 size-5 shrink-0 text-bronze"
        />
        <span>Cash on Delivery, where available</span>
      </li>
    </ul>
  );
}
