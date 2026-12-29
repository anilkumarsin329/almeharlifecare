"use client";

import { Minus, Plus } from "lucide-react";
import { MAX_QUANTITY } from "@/lib/cart-store";
import { cx } from "@/lib/format";

export function QuantityInput({
  value,
  onChange,
  label,
  size = "md",
}: {
  value: number;
  onChange: (value: number) => void;
  label: string;
  size?: "sm" | "md";
}) {
  const button = cx(
    "grid place-items-center text-forest transition-colors hover:text-bronze disabled:text-muted/40",
    size === "sm" ? "size-10" : "size-12",
  );
  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex items-center rounded-full border border-forest/25"
    >
      <button
        type="button"
        aria-label="Decrease quantity"
        disabled={value <= 1}
        onClick={() => onChange(value - 1)}
        className={button}
      >
        <Minus aria-hidden="true" className="size-4" />
      </button>
      <span
        aria-live="polite"
        className="min-w-6 text-center text-[0.9375rem] font-medium tabular-nums"
      >
        {value}
      </span>
      <button
        type="button"
        aria-label="Increase quantity"
        disabled={value >= MAX_QUANTITY}
        onClick={() => onChange(value + 1)}
        className={button}
      >
        <Plus aria-hidden="true" className="size-4" />
      </button>
    </div>
  );
}
