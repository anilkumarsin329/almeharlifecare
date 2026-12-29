"use client";

import { m } from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";

let hasNavigated = false;

/**
 * Fades each new page in. The first page is left alone so server-rendered
 * content paints at once. Opacity only: a transform here would break the
 * sticky elements inside.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const [animate] = useState(() => hasNavigated);

  useEffect(() => {
    hasNavigated = true;
  }, []);

  return (
    <m.div
      initial={animate ? { opacity: 0 } : false}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      {children}
    </m.div>
  );
}
