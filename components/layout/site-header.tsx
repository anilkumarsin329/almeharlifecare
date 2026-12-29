"use client";

import { usePathname } from "next/navigation";
import { Suspense } from "react";
import type { Collection } from "@/lib/types";
import { Header } from "./header";

/**
 * `usePathname` suspends when a dynamic route is prerendered without its
 * params, so the fallback is the same header without an active link.
 */
export function SiteHeader({ collections }: { collections: Collection[] }) {
  return (
    <Suspense fallback={<Header collections={collections} pathname={null} />}>
      <HeaderWithPath collections={collections} />
    </Suspense>
  );
}

function HeaderWithPath({ collections }: { collections: Collection[] }) {
  return <Header collections={collections} pathname={usePathname()} />;
}
