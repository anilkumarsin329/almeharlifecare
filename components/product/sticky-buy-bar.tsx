"use client";

import { AnimatePresence, m } from "framer-motion";
import { useEffect, useState } from "react";
import { useCart } from "@/components/providers";
import { Button } from "@/components/ui/button";
import type { Product } from "@/lib/types";
import { Price } from "./price";

/** On small screens, keeps Add to cart in reach once the main one scrolls off. */
export function StickyBuyBar({
  product,
  watch,
}: {
  product: Product;
  /** id of the purchase controls this bar stands in for */
  watch: string;
}) {
  const { add } = useCart();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const target = document.getElementById(watch);
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0),
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, [watch]);

  return (
    <AnimatePresence>
      {visible && (
        <m.div
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-4 border-t border-forest/12 bg-ivory px-5 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 lg:hidden"
        >
          <div className="min-w-0">
            <p className="truncate font-display text-lg font-medium leading-tight text-forest">
              {product.shortTitle}
            </p>
            <Price product={product} />
          </div>
          <Button onClick={() => add(product)} className="shrink-0 px-6">
            Add to cart
          </Button>
        </m.div>
      )}
    </AnimatePresence>
  );
}
