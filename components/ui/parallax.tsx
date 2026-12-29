"use client";

import { m, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";

/** Drifts its children by a few percent while the frame crosses the screen. */
export function Parallax({
  children,
  className,
  amount = 5,
}: {
  children: ReactNode;
  className?: string;
  amount?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const distance = reduced ? 0 : amount;
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [`${-distance}%`, `${distance}%`],
  );

  return (
    <div ref={ref} className={`relative overflow-hidden ${className ?? ""}`}>
      <m.div style={{ y }} className="absolute inset-x-0 -inset-y-[6%]">
        {children}
      </m.div>
    </div>
  );
}
