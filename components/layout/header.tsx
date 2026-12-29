"use client";

import { AnimatePresence, m } from "framer-motion";
import { ChevronDown, Menu, Search, ShoppingBag, User } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useCart, useStore } from "@/components/providers";
import { Logo } from "@/components/ui/logo";
import { mainNav } from "@/data/site";
import { cx } from "@/lib/format";
import { isActive } from "@/lib/navigation";
import type { Collection } from "@/lib/types";
import { MobileMenu } from "./mobile-menu";

const iconButton =
  "relative grid size-11 place-items-center rounded-full text-forest transition-colors hover:bg-sand";

export function Header({
  collections,
  pathname,
}: {
  collections: Collection[];
  /** Null while the route is still unknown, e.g. in a prerendered shell. */
  pathname: string | null;
}) {
  const { openPanel, notify } = useStore();
  const { count } = useCart();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
    <header
      className={cx(
        "sticky top-0 z-40 bg-ivory transition-shadow duration-300",
        scrolled && "shadow-[0_1px_0_rgb(22_61_50/0.12),0_16px_40px_-32px_rgb(16_40_32/0.5)]",
      )}
    >
      <div
        className={cx(
          "shell flex items-center justify-between gap-4 transition-[height] duration-300",
          scrolled ? "h-16" : "h-[4.5rem] lg:h-[5.25rem]",
        )}
      >
        <div className="flex items-center gap-1 lg:flex-1">
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => openPanel("menu")}
            className={cx(iconButton, "-ml-3 lg:hidden")}
          >
            <Menu aria-hidden="true" strokeWidth={1.5} className="size-[1.375rem]" />
          </button>
          <Logo />
        </div>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1 xl:gap-2">
            {mainNav.map((item) => (
              <li key={item.href}>
                {item.href === "/shop" ? (
                  <ShopMenu
                    // Remounting on navigation closes the menu.
                    key={pathname}
                    collections={collections}
                    active={isActive(pathname, "/shop")}
                  />
                ) : (
                  <NavLink
                    href={item.href}
                    active={isActive(pathname, item.href)}
                  >
                    {item.label}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="-mr-2.5 flex items-center justify-end sm:gap-1 lg:flex-1">
          <button
            type="button"
            aria-label="Search products"
            onClick={() => openPanel("search")}
            className={iconButton}
          >
            <Search aria-hidden="true" strokeWidth={1.5} className="size-5" />
          </button>
          <button
            type="button"
            aria-label="Account"
            onClick={() =>
              notify("Customer accounts will open with the live store", "info")
            }
            className={cx(iconButton, "hidden sm:grid")}
          >
            <User aria-hidden="true" strokeWidth={1.5} className="size-5" />
          </button>
          <button
            type="button"
            aria-label={`Cart, ${count} ${count === 1 ? "item" : "items"}`}
            onClick={() => openPanel("cart")}
            className={iconButton}
          >
            <ShoppingBag aria-hidden="true" strokeWidth={1.5} className="size-5" />
            {count > 0 && (
              <m.span
                key={count}
                initial={{ scale: 0.5 }}
                animate={{ scale: 1 }}
                aria-hidden="true"
                className="absolute right-0.5 top-0.5 grid h-[1.125rem] min-w-[1.125rem] place-items-center rounded-full bg-forest px-1 text-[0.6875rem] font-medium leading-none text-ivory tabular-nums"
              >
                {count}
              </m.span>
            )}
          </button>
        </div>
      </div>
    </header>
    <MobileMenu collections={collections} pathname={pathname} />
    </>
  );
}

const navItem =
  "relative inline-flex min-h-11 items-center gap-1 px-3 text-[0.9375rem] text-ink transition-colors hover:text-bronze after:absolute after:inset-x-3 after:bottom-2 after:h-px after:origin-left after:scale-x-0 after:bg-gold after:transition-transform after:duration-300 hover:after:scale-x-100";

function NavLink({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cx(navItem, active && "text-forest after:scale-x-100")}
    >
      {children}
    </Link>
  );
}

function ShopMenu({
  collections,
  active,
}: {
  collections: Collection[];
  active: boolean;
}) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const close = () => setOpen(false);

  return (
    <div
      ref={rootRef}
      onPointerEnter={(event) => event.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(event) => event.pointerType === "mouse" && setOpen(false)}
      onBlur={(event) => {
        if (!rootRef.current?.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !open) return;
        setOpen(false);
        buttonRef.current?.focus();
      }}
      className="flex items-center"
    >
      <Link
        href="/shop"
        onClick={close}
        className={cx(navItem, "pr-1", active && "text-forest after:scale-x-100")}
      >
        Shop
      </Link>
      <button
        ref={buttonRef}
        type="button"
        aria-label="Shop categories"
        aria-expanded={open}
        aria-controls="shop-menu"
        onClick={() => setOpen(!open)}
        className="grid h-11 w-7 place-items-center text-ink hover:text-bronze"
      >
        <ChevronDown
          aria-hidden="true"
          className={cx("size-3.5 transition-transform", open && "rotate-180")}
        />
      </button>
      <AnimatePresence>
        {open && (
          <m.div
            id="shop-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-x-0 top-full border-t border-forest/10 bg-ivory shadow-soft"
          >
            <div className="shell grid grid-cols-[1fr_1fr_1fr_auto] gap-8 py-8">
              {collections.map((collection) => (
                <Link
                  key={collection.handle}
                  href={`/collections/${collection.handle}`}
                  onClick={close}
                  className="group flex items-center gap-5"
                >
                  <span className="relative size-24 shrink-0 overflow-hidden rounded-2xl bg-sand">
                    <Image
                      src={collection.image.url}
                      alt=""
                      fill
                      sizes="96px"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      style={{ objectPosition: collection.image.position }}
                    />
                  </span>
                  <span>
                    <span className="font-display text-[1.375rem] font-medium leading-tight text-forest group-hover:text-bronze">
                      {collection.title}
                    </span>
                    <span className="mt-1 block max-w-[22ch] text-sm leading-snug text-muted">
                      {collection.description}
                    </span>
                  </span>
                </Link>
              ))}
              <Link
                href="/shop"
                onClick={close}
                className="self-center whitespace-nowrap text-[0.9375rem] font-medium text-forest underline decoration-gold underline-offset-8 hover:text-bronze"
              >
                View all products
              </Link>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
