"use client";

import { m } from "framer-motion";
import { Mail, Phone, X } from "lucide-react";
import Link from "next/link";
import { useStore } from "@/components/providers";
import { Logo } from "@/components/ui/logo";
import { Overlay } from "@/components/ui/overlay";
import { SocialLinks } from "@/components/ui/social-icons";
import { mainNav, site } from "@/data/site";
import { cx } from "@/lib/format";
import { isActive } from "@/lib/navigation";
import type { Collection } from "@/lib/types";

const list = {
  closed: {},
  open: { transition: { staggerChildren: 0.05, delayChildren: 0.12 } },
};
const item = {
  closed: { opacity: 0, x: -16 },
  open: { opacity: 1, x: 0, transition: { duration: 0.4 } },
};

export function MobileMenu({
  collections,
  pathname,
}: {
  collections: Collection[];
  pathname: string | null;
}) {
  const { panel, closeOverlays } = useStore();

  return (
    <Overlay
      open={panel === "menu"}
      placement="left"
      label="Menu"
      onClose={closeOverlays}
    >
      <div className="flex min-h-full flex-col">
        <div className="flex h-[4.5rem] items-center justify-between pl-5 pr-3">
          <Link href="/" onClick={closeOverlays} aria-label="AL MEHAR LIFE CARE, home">
            <Logo />
          </Link>
          <button
            type="button"
            aria-label="Close menu"
            onClick={closeOverlays}
            className="grid size-11 place-items-center rounded-full text-forest hover:bg-sand"
          >
            <X aria-hidden="true" strokeWidth={1.5} className="size-[1.375rem]" />
          </button>
        </div>

        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 pb-8 pt-4">
          <m.ul variants={list} initial="closed" animate="open">
            {mainNav.map(({ label, href }) => (
              <m.li
                key={href}
                variants={item}
                className="border-b border-forest/10"
              >
                <Link
                  href={href}
                  onClick={closeOverlays}
                  aria-current={isActive(pathname, href) ? "page" : undefined}
                  className={cx(
                    "flex min-h-14 items-center font-display text-[1.5rem] font-medium sm:text-[1.625rem]",
                    isActive(pathname, href) ? "text-bronze" : "text-forest",
                  )}
                >
                  {label}
                </Link>
                {href === "/shop" && (
                  <ul className="pb-3">
                    {collections.map((collection) => (
                      <li key={collection.handle}>
                        <Link
                          href={`/collections/${collection.handle}`}
                          onClick={closeOverlays}
                          className="flex min-h-11 items-center border-l border-gold pl-4 text-[0.9375rem] text-ink"
                        >
                          {collection.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </m.li>
            ))}
          </m.ul>
        </nav>

        <div className="on-dark shrink-0 bg-forest px-5 py-6 text-ivory">
          <a
            href={site.phone.href}
            className="flex min-h-11 items-center gap-3 text-[0.9375rem]"
          >
            <Phone aria-hidden="true" strokeWidth={1.5} className="size-4 shrink-0 text-gold" />
            {site.phone.display}
          </a>
          <a
            href={`mailto:${site.email}`}
            className="flex min-h-11 items-center gap-3 text-[0.9375rem]"
          >
            <Mail aria-hidden="true" strokeWidth={1.5} className="size-4 shrink-0 text-gold" />
            <span className="break-all">{site.email}</span>
          </a>
          <SocialLinks className="mt-4" />
        </div>
      </div>
    </Overlay>
  );
}
