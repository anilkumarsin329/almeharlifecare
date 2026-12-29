"use client";

import { AnimatePresence, m } from "framer-motion";
import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import { ArchOutline } from "@/components/ui/arch";
import { SectionHeading } from "@/components/ui/section-heading";
import { cx } from "@/lib/format";
import type { Ingredient } from "@/lib/types";

export function IngredientShowcase({
  ingredients,
}: {
  ingredients: Ingredient[];
}) {
  const [index, setIndex] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const active = ingredients[index];

  function onKeyDown(event: KeyboardEvent) {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[
      event.key
    ];
    if (!step) return;
    event.preventDefault();
    const next = (index + step + ingredients.length) % ingredients.length;
    setIndex(next);
    tabs.current[next]?.focus();
  }

  return (
    <section className="shell section-y overflow-x-clip">
      <SectionHeading
        title="The herbs behind the labels"
        link={{ href: "/ingredients", label: "See all ingredients" }}
      >
        Every plant here is named on one of our packs or product pages.
      </SectionHeading>

      <div className="grid items-center gap-8 lg:grid-cols-[0.8fr_1fr_1fr] lg:gap-14">
        {/* Tab list */}
        <div
          role="tablist"
          aria-label="Ingredients"
          onKeyDown={onKeyDown}
          className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:-mx-10 sm:px-10 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:border-t lg:border-forest/15 lg:px-0 lg:pb-0"
        >
          {ingredients.map((ingredient, position) => {
            const selected = position === index;
            return (
              <button
                key={ingredient.handle}
                ref={(node) => {
                  tabs.current[position] = node;
                }}
                type="button"
                role="tab"
                id={`ingredient-tab-${ingredient.handle}`}
                aria-selected={selected}
                aria-controls="ingredient-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setIndex(position)}
                className={cx(
                  "min-h-11 shrink-0 rounded-full border px-4 text-[0.875rem] transition-colors duration-300 sm:px-5 sm:text-[0.9375rem] lg:flex lg:items-baseline lg:justify-between lg:rounded-none lg:border-0 lg:border-b lg:border-forest/15 lg:px-0 lg:py-3.5 lg:text-left lg:font-display lg:text-[1.875rem] lg:font-medium lg:leading-tight",
                  selected
                    ? "border-forest bg-forest text-ivory lg:border-forest/15 lg:bg-transparent lg:text-forest"
                    : "border-forest/25 text-forest lg:text-forest/45 lg:hover:text-forest",
                )}
              >
                {ingredient.name}
                <span
                  lang="hi"
                  className={cx(
                    "hidden font-sans text-base transition-opacity lg:inline",
                    selected ? "text-bronze" : "opacity-0",
                  )}
                >
                  {ingredient.hindi}
                </span>
              </button>
            );
          })}
        </div>

        {/* Image */}
        <div className="relative mx-auto aspect-[4/5] w-[72%] max-w-sm sm:w-[60%] lg:w-full">
          <div className="arch absolute inset-0 overflow-hidden bg-sand">
            <AnimatePresence initial={false}>
              <m.div
                key={active.handle}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <Image
                  src={active.image}
                  alt={active.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 32vw, 72vw"
                  className="object-cover"
                />
              </m.div>
            </AnimatePresence>
          </div>
          <ArchOutline className="-inset-2.5 size-[calc(100%+1.25rem)] text-gold" />
        </div>

        {/* Panel */}
        <div
          role="tabpanel"
          id="ingredient-panel"
          aria-labelledby={`ingredient-tab-${active.handle}`}
          className="lg:min-h-64"
        >
          <h3 className="title-lg text-forest">{active.name}</h3>
          <p className="mt-2 text-bronze">
            <span lang="hi" className="lg:hidden">
              {active.hindi},{" "}
            </span>
            <i lang="la">{active.botanical}</i>
          </p>
          <p className="mt-4 max-w-[42ch] text-[1.0625rem] leading-relaxed sm:mt-5">
            {active.description}
          </p>
        </div>
      </div>
    </section>
  );
}
