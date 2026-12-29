import { Leaf } from "lucide-react";
import Image from "next/image";
import { cx } from "@/lib/format";
import type { ProductImage } from "@/lib/types";

/**
 * Fills its positioned parent. Cutouts are contained so the bottle is never
 * cropped, photographs cover, and a missing image falls back to a placeholder.
 */
export function ProductMedia({
  image,
  sizes,
  className,
  eager = false,
  decorative = false,
}: {
  image: ProductImage | undefined;
  sizes: string;
  className?: string;
  eager?: boolean;
  decorative?: boolean;
}) {
  if (!image) return <ImagePlaceholder label="Product photograph to follow" />;
  return (
    <Image
      src={image.url}
      alt={decorative ? "" : image.altText}
      fill
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      className={cx(
        image.kind === "cutout" ? "object-contain" : "object-cover",
        className,
      )}
    />
  );
}

export function ImagePlaceholder({ label }: { label: string }) {
  return (
    <div className="absolute inset-0 grid place-content-center justify-items-center gap-3 bg-sand p-6 text-center text-sm text-muted">
      <Leaf aria-hidden="true" strokeWidth={1.25} className="size-8 text-gold" />
      {label}
    </div>
  );
}
