import type { Money, Product } from "./types";

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function formatMoney({ amount }: Money): string {
  return inr.format(amount);
}

export function rupees(amount: number): Money {
  return { amount, currencyCode: "INR" };
}

/** Whole-number discount, rounded down so the badge never overstates it. */
export function discountPercent(
  product: Pick<Product, "price" | "compareAtPrice">,
): number | null {
  const { price, compareAtPrice } = product;
  if (!compareAtPrice || compareAtPrice.amount <= price.amount) return null;
  return Math.floor(
    ((compareAtPrice.amount - price.amount) / compareAtPrice.amount) * 100,
  );
}

export function cx(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}
