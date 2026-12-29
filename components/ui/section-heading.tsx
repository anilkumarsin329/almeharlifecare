import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "./reveal";

/** Title and intro on the left, optional link on the right. */
export function SectionHeading({
  title,
  children,
  link,
}: {
  title: string;
  children?: ReactNode;
  link?: { href: string; label: string };
}) {
  return (
    <Reveal className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between lg:mb-14">
      <div>
        <h2 className="title-lg text-forest">{title}</h2>
        {children && (
          <p className="mt-4 max-w-[52ch] text-[1.0625rem] text-muted">
            {children}
          </p>
        )}
      </div>
      {link && (
        <Link
          href={link.href}
          className="inline-flex min-h-11 shrink-0 items-center text-[0.9375rem] font-medium text-forest underline decoration-gold underline-offset-8 transition-colors hover:text-bronze"
        >
          {link.label}
        </Link>
      )}
    </Reveal>
  );
}
