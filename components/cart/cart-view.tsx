"use client";

import Link from "next/link";
import { useCart, useHydrated } from "@/components/providers";
import { formatMoney, rupees } from "@/lib/format";
import { CartLineItem } from "./cart-line";
import { CheckoutButton } from "./checkout-button";
import { EmptyCart } from "./empty-cart";

export function CartView() {
  const hydrated = useHydrated();
  const { lines, count, subtotal, savings } = useCart();

  if (!hydrated) return <CartSkeleton />;
  if (lines.length === 0) return <EmptyCart />;

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_23rem] lg:gap-16 xl:grid-cols-[1fr_26rem]">
      <section aria-label="Items in your cart">
        <ul className="divide-y divide-forest/12 border-y border-forest/12">
          {lines.map((line) => (
            <li key={line.product.handle}>
              <CartLineItem line={line} />
            </li>
          ))}
        </ul>
        <Link
          href="/shop"
          className="mt-5 inline-flex min-h-11 items-center text-[0.9375rem] text-forest underline decoration-gold underline-offset-8 hover:text-bronze"
        >
          Continue shopping
        </Link>
      </section>

      <section
        aria-label="Order summary"
        className="self-start rounded-card bg-sand/70 p-6 sm:p-8 lg:sticky lg:top-24"
      >
        <h2 className="text-[1.75rem] text-forest">Order summary</h2>
        <dl className="mt-5 space-y-3 text-[0.9375rem] tabular-nums">
          <div className="flex justify-between">
            <dt>
              Subtotal, {count} {count === 1 ? "item" : "items"}
            </dt>
            <dd>{formatMoney(rupees(subtotal))}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Shipping across India</dt>
            <dd>Free</dd>
          </div>
          <div className="flex justify-between border-t border-forest/15 pt-4 text-lg font-medium text-forest">
            <dt>Estimated total</dt>
            <dd>{formatMoney(rupees(subtotal))}</dd>
          </div>
        </dl>
        {savings > 0 && (
          <p className="mt-2 text-sm text-bronze">
            You save {formatMoney(rupees(savings))} on original prices.
          </p>
        )}
        <p className="mb-6 mt-2 text-sm text-muted">
          Taxes included. Estimated delivery is 5–7 business days.
        </p>
        <CheckoutButton />
      </section>
    </div>
  );
}

function CartSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading your cart"
      className="grid gap-10 lg:grid-cols-[1fr_23rem] lg:gap-16"
    >
      <div className="space-y-5">
        {[0, 1].map((row) => (
          <div key={row} className="flex gap-5">
            <div className="skeleton aspect-[4/5] w-24 rounded-xl" />
            <div className="flex-1 space-y-3 pt-2">
              <div className="skeleton h-5 w-1/2 rounded-full" />
              <div className="skeleton h-4 w-1/4 rounded-full" />
            </div>
          </div>
        ))}
      </div>
      <div className="skeleton h-72 rounded-card" />
    </div>
  );
}
