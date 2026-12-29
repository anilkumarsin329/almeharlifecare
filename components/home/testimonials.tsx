"use client";

import { AnimatePresence, m } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { cx } from "@/lib/format";
import type { Testimonial } from "@/lib/types";

export function Testimonials({
  testimonials,
}: {
  testimonials: Testimonial[];
}) {
  const [index, setIndex] = useState(0);
  const active = testimonials[index];
  const go = (step: number) =>
    setIndex((index + step + testimonials.length) % testimonials.length);
  const arrow =
    "grid size-12 place-items-center rounded-full border border-forest/25 text-forest transition-colors hover:border-forest hover:bg-forest hover:text-ivory";

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Customer testimonials"
      className="shell section-y"
    >
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="title-md text-forest">What customers say</h2>
        <p className="mx-auto mt-4 w-fit rounded-full border border-dashed border-bronze px-4 py-1.5 text-sm text-bronze">
          Sample content, to be replaced with verified reviews
        </p>
        <div
          aria-live="polite"
          className="mt-10 grid min-h-72 place-items-center sm:min-h-60"
        >
          <AnimatePresence mode="wait" initial={false}>
            <m.figure
              key={active.id}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.12}
              onDragEnd={(_, info) => {
                if (Math.abs(info.offset.x) > 60) go(info.offset.x < 0 ? 1 : -1);
              }}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="touch-pan-y"
            >
              <blockquote className="font-display text-[clamp(1.5rem,1.2rem+1.4vw,2.375rem)] font-medium leading-[1.28] text-forest">
                <p>{active.quote}</p>
              </blockquote>
              <figcaption className="mt-7">
                <span className="block font-medium">{active.name}</span>
                <span className="text-sm text-muted">{active.context}</span>
              </figcaption>
            </m.figure>
          </AnimatePresence>
        </div>
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            type="button"
            aria-label="Previous testimonial"
            onClick={() => go(-1)}
            className={arrow}
          >
            <ChevronLeft aria-hidden="true" strokeWidth={1.5} className="size-5" />
          </button>
          <div className="flex">
            {testimonials.map(({ id }, position) => (
              <button
                key={id}
                type="button"
                aria-label={`Show testimonial ${position + 1} of ${testimonials.length}`}
                aria-current={position === index}
                onClick={() => setIndex(position)}
                className="grid h-11 w-8 place-items-center"
              >
                <span
                  className={cx(
                    "h-1.5 rounded-full transition-all duration-300",
                    position === index ? "w-6 bg-forest" : "w-1.5 bg-forest/30",
                  )}
                />
              </button>
            ))}
          </div>
          <button
            type="button"
            aria-label="Next testimonial"
            onClick={() => go(1)}
            className={arrow}
          >
            <ChevronRight aria-hidden="true" strokeWidth={1.5} className="size-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
