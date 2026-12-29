"use client";

import { useStore } from "@/components/providers";
import { Button } from "@/components/ui/button";

/** Checkout is out of scope here, so the button says exactly that. */
export function CheckoutButton() {
  const { notify } = useStore();
  return (
    <>
      <Button
        className="w-full"
        onClick={() =>
          notify("Checkout isn’t connected in this preview. No order was placed.", "info")
        }
      >
        Checkout
      </Button>
      <p className="mt-3 text-center text-[0.8125rem] text-muted">
        Preview store: no payment is taken and no order is placed.
      </p>
    </>
  );
}
