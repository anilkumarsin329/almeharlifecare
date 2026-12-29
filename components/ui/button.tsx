import Link from "next/link";
import type { ComponentProps } from "react";
import { cx } from "@/lib/format";

type Variant = "primary" | "gold" | "outline" | "outline-light";

const base =
  "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-7 py-3 text-[0.9375rem] font-medium leading-tight transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary: "bg-forest text-ivory hover:bg-deep",
  gold: "bg-gold text-deep hover:bg-[#d6b985]",
  outline:
    "border border-forest/35 text-forest hover:border-forest hover:bg-forest hover:text-ivory",
  "outline-light":
    "border border-ivory/40 text-ivory hover:border-ivory hover:bg-ivory hover:text-deep",
};

export function buttonClass(variant: Variant = "primary", className?: string) {
  return cx(base, variants[variant], className);
}

export function Button({
  variant,
  className,
  type = "button",
  ...props
}: ComponentProps<"button"> & { variant?: Variant }) {
  return (
    <button type={type} className={buttonClass(variant, className)} {...props} />
  );
}

export function ButtonLink({
  variant,
  className,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant; className?: string }) {
  return <Link className={buttonClass(variant, className)} {...props} />;
}
