"use client";

import { AnimatePresence, m } from "framer-motion";
import { X } from "lucide-react";
import { useCart, useStore } from "@/components/providers";
import { ButtonLink } from "@/components/ui/button";
import { Overlay } from "@/components/ui/overlay";
import { formatMoney, rupees } from "@/lib/format";
import { CartLineItem } from "./cart-line";
import { EmptyCart } from "./empty-cart";

export function CartDrawer() {
  const { panel, closeOverlays } = useStore();
  const { lines, count, subtotal } = useCart();

  return (
    <Overlay
      open={panel === "cart"}
      placement="right"
      label="Shopping cart"
      onClose={closeOverlays}
    >
      <div className="flex min-h-full flex-col">
        <div className="sticky top-0 z-10 flex h-[4.5rem] items-center justify-between border-b border-forest/10 bg-ivory pl-6 pr-3">
          <h2 className="text-[1.625rem] text-forest">
            Your cart{" "}
            {count > 0 && (
              <span className="font-sans text-sm text-muted">
                {count} {count === 1 ? "item" : "items"}
              </span>
            )}
          </h2>
          <button
            type="button"
            aria-label="Close cart"
            onClick={closeOverlays}
            className="grid size-11 place-items-center rounded-full text-forest hover:bg-sand"
          >
            <X aria-hidden="true" strokeWidth={1.5} className="size-[1.375rem]" />
          </button>
        </div>
        {lines.length === 0 ? (
          <EmptyCart onNavigate={closeOverlays} />
        ) : (
          <>
            <ul className="flex-1 divide-y divide-forest/10 px-6">
              <AnimatePresence initial={false}>
                {lines.map((line) => (
                  <m.li
                    key={line.product.handle}
                    exit={{ opacity: 0, x: 40 }}
                    transition={{ duration: 0.25 }}
                  >
                    <CartLineItem line={line} onNavigate={closeOverlays} />
                  </m.li>
                ))}
              </AnimatePresence>
            </ul>
            <div className="sticky bottom-0 border-t border-forest/10 bg-ivory px-6 pb-6 pt-5">
              <div className="flex items-baseline justify-between">
                <p>Subtotal</p>
                <p className="text-xl font-medium text-forest tabular-nums">
                  {formatMoney(rupees(subtotal))}
                </p>
              </div>
              <p className="mt-1 text-sm text-muted">
                Taxes included. Free shipping across India.
              </p>
              <ButtonLink
                href="/cart"
                onClick={closeOverlays}
                className="mt-5 w-full"
              >
                View cart
              </ButtonLink>
              <button
                type="button"
                onClick={closeOverlays}
                className="mt-1 min-h-11 w-full text-sm text-forest underline decoration-gold underline-offset-4"
              >
                Continue shopping
              </button>
            </div>
          </>
        )}
      </div>
    </Overlay>
  );
}
