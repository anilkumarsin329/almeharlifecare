"use client";

import { X } from "lucide-react";
import Link from "next/link";
import { useStore } from "@/components/providers";
import { Overlay } from "@/components/ui/overlay";
import { ProductName } from "./product-name";
import { Price } from "./price";
import { ProductMedia } from "./product-media";
import { PurchaseControls } from "./purchase-controls";

export function QuickView() {
  const { quickView: product, closeOverlays } = useStore();

  return (
    <Overlay
      open={product !== null}
      placement="center"
      label={product ? `Quick view: ${product.title}` : "Quick view"}
      onClose={closeOverlays}
    >
      {product && (
        <div className="grid md:grid-cols-[0.9fr_1fr]">
          <button
            type="button"
            aria-label="Close quick view"
            onClick={closeOverlays}
            className="absolute right-3 top-3 z-10 grid size-11 place-items-center rounded-full bg-ivory text-forest shadow-float hover:bg-white"
          >
            <X aria-hidden="true" strokeWidth={1.5} className="size-5" />
          </button>
          <div className="relative aspect-[5/4] bg-gradient-to-b from-[#f1ead9] to-[#e2d8c1] md:aspect-auto md:min-h-[32rem]">
            <ProductMedia
              image={product.images[0]}
              sizes="(min-width: 768px) 420px, 92vw"
              className="p-3"
              eager
            />
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-9">
            <h2 className="title-md text-forest md:pr-10">
              <ProductName>{product.title}</ProductName>
            </h2>
            <p className="mt-2 text-sm text-muted">{product.size}</p>
            <div className="mt-4">
              <Price product={product} size="lg" />
            </div>
            <p className="mt-4 leading-relaxed">{product.description[0]}</p>
            <div className="mt-7">
              <PurchaseControls key={product.id} product={product} />
            </div>
            <Link
              href={`/products/${product.handle}`}
              onClick={closeOverlays}
              className="mt-5 inline-flex min-h-11 items-center self-start text-[0.9375rem] font-medium text-forest underline decoration-gold underline-offset-8 hover:text-bronze"
            >
              View full details
            </Link>
          </div>
        </div>
      )}
    </Overlay>
  );
}
