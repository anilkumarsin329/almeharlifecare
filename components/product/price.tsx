import { cx, discountPercent, formatMoney } from "@/lib/format";
import type { Product } from "@/lib/types";

export function Price({
  product,
  size = "md",
}: {
  product: Pick<Product, "price" | "compareAtPrice">;
  size?: "md" | "lg";
}) {
  const discount = discountPercent(product);
  return (
    <span className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1 tabular-nums">
      <span
        className={cx(
          "font-medium text-forest",
          size === "lg" ? "text-2xl" : "text-[1.0625rem]",
        )}
      >
        <span className="sr-only">Price </span>
        {formatMoney(product.price)}
      </span>
      {product.compareAtPrice && discount !== null && (
        <>
          <s className={cx("text-muted", size === "lg" ? "text-lg" : "text-sm")}>
            <span className="sr-only">Original price </span>
            {formatMoney(product.compareAtPrice)}
          </s>
          {size === "lg" && (
            <span className="text-sm font-medium text-bronze">
              Save {discount}%
            </span>
          )}
        </>
      )}
    </span>
  );
}
