"use client";

import { m, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";

/** Layers arch, foliage and products, separating them slightly on scroll. */
export function HeroStage({
  backdrop,
  foliage,
  products,
}: {
  backdrop: ReactNode;
  foliage: ReactNode;
  products: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const travel = reduced ? 0 : 1;
  const backdropY = useTransform(scrollYProgress, [0, 1], [0, 70 * travel]);
  const foliageY = useTransform(scrollYProgress, [0, 1], [0, 30 * travel]);

  return (
    <div
      ref={ref}
      className="relative mx-auto mt-14 w-full max-w-[35rem] sm:max-w-[40rem] lg:mt-0 lg:max-w-none lg:self-end"
    >
      <div className="relative mx-auto aspect-[0.98] w-[84%] sm:w-[76%] lg:aspect-[0.86] lg:w-[80%] 3xl:w-[72%]">
        <m.div style={{ y: backdropY }} className="absolute inset-0">
          <div className="rise-in absolute inset-0 [animation-duration:1.2s]">
            {backdrop}
          </div>
        </m.div>
        <m.div style={{ y: foliageY }} className="absolute inset-0">
          {foliage}
        </m.div>
      </div>
      <div className="rise-in absolute inset-x-[-3%] bottom-[-1.5%] [animation-delay:180ms] [animation-duration:1.1s] lg:inset-x-[1%]">
        {products}
      </div>
    </div>
  );
}
