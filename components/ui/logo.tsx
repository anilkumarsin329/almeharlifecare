import Image from "next/image";
import Link from "next/link";
import { cx } from "@/lib/format";

export function Logo({
  tone = "dark",
  className,
}: {
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <Link
      href="/"
      aria-label="AL MEHAR LIFE CARE, home"
      className={cx("inline-flex items-center gap-2.5 sm:gap-3", className)}
    >
      <span
        className={cx(
          "grid size-11 shrink-0 place-items-center rounded-full sm:size-12",
          tone === "light" && "bg-ivory p-0.5",
        )}
      >
        <Image
          src="/images/brand/logo.png"
          alt=""
          width={96}
          height={96}
          className="size-full"
        />
      </span>
      <span
        className={cx(
          "whitespace-nowrap font-display text-[1.1875rem] font-semibold leading-none sm:text-[1.375rem]",
          tone === "light" ? "text-ivory" : "text-forest",
        )}
      >
        AL MEHAR
        <span
          className={cx(
            "mt-1 block font-sans text-[0.625rem] font-medium tracking-[0.215em] sm:text-[0.6875rem]",
            tone === "light" ? "text-gold" : "text-bronze",
          )}
        >
          LIFE CARE
        </span>
      </span>
    </Link>
  );
}
