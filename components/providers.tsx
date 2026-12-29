"use client";

import {
  AnimatePresence,
  LazyMotion,
  MotionConfig,
  domAnimation,
  m,
} from "framer-motion";
import { Check, Info, X } from "lucide-react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  addToCart,
  cartStore,
  toggleWishlist,
  wishlistStore,
} from "@/lib/cart-store";
import type { Product } from "@/lib/types";

export type Panel = "cart" | "search" | "menu";
type Toast = { id: number; message: string; tone: "success" | "info" };

type StoreContextValue = {
  products: Product[];
  panel: Panel | null;
  openPanel: (panel: Panel) => void;
  quickView: Product | null;
  openQuickView: (product: Product) => void;
  closeOverlays: () => void;
  notify: (message: string, tone?: Toast["tone"]) => void;
};

const StoreContext = createContext<StoreContextValue | null>(null);

export function useStore(): StoreContextValue {
  const value = useContext(StoreContext);
  if (!value) throw new Error("useStore must be used inside <Providers>");
  return value;
}

const noopSubscribe = () => () => {};

/** False on the server and during hydration, true once stored data is usable. */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}

export type CartLine = { product: Product; quantity: number; total: number };

export function useCart() {
  const { products, notify, openPanel } = useStore();
  const entries = useSyncExternalStore(
    cartStore.subscribe,
    cartStore.getSnapshot,
    cartStore.getServerSnapshot,
  );

  const lines = useMemo<CartLine[]>(
    () =>
      entries.flatMap(({ handle, quantity }) => {
        const product = products.find((item) => item.handle === handle);
        return product
          ? [{ product, quantity, total: product.price.amount * quantity }]
          : [];
      }),
    [entries, products],
  );

  const add = useCallback(
    (product: Product, quantity = 1) => {
      addToCart(product.handle, quantity);
      notify(`${product.shortTitle} added to your cart`);
      openPanel("cart");
    },
    [notify, openPanel],
  );

  return {
    lines,
    count: lines.reduce((sum, line) => sum + line.quantity, 0),
    subtotal: lines.reduce((sum, line) => sum + line.total, 0),
    savings: lines.reduce(
      (sum, { product, quantity }) =>
        sum +
        Math.max(
          0,
          (product.compareAtPrice?.amount ?? 0) - product.price.amount,
        ) *
          quantity,
      0,
    ),
    add,
  };
}

export function useWishlist() {
  const { notify } = useStore();
  const handles = useSyncExternalStore(
    wishlistStore.subscribe,
    wishlistStore.getSnapshot,
    wishlistStore.getServerSnapshot,
  );

  return {
    has: (handle: string) => handles.includes(handle),
    toggle(product: Product) {
      const saved = handles.includes(product.handle);
      toggleWishlist(product.handle);
      notify(
        saved
          ? `${product.shortTitle} removed from your wishlist`
          : `${product.shortTitle} saved to your wishlist`,
      );
    },
  };
}

export function Providers({
  products,
  children,
}: {
  products: Product[];
  children: ReactNode;
}) {
  const [panel, setPanel] = useState<Panel | null>(null);
  const [quickView, setQuickView] = useState<Product | null>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const nextToastId = useRef(0);

  const dismiss = useCallback((id: number) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const notify = useCallback<StoreContextValue["notify"]>(
    (message, tone = "success") => {
      const id = ++nextToastId.current;
      setToasts((current) => [...current.slice(-1), { id, message, tone }]);
      window.setTimeout(() => dismiss(id), 4200);
    },
    [dismiss],
  );

  const closeOverlays = useCallback(() => {
    setPanel(null);
    setQuickView(null);
  }, []);

  const openPanel = useCallback((next: Panel) => {
    setQuickView(null);
    setPanel(next);
  }, []);

  const openQuickView = useCallback((product: Product) => {
    setPanel(null);
    setQuickView(product);
  }, []);

  // Browser back and forward should never leave a drawer hanging open.
  useEffect(() => {
    window.addEventListener("popstate", closeOverlays);
    return () => window.removeEventListener("popstate", closeOverlays);
  }, [closeOverlays]);

  const value = useMemo<StoreContextValue>(
    () => ({
      products,
      panel,
      openPanel,
      quickView,
      openQuickView,
      closeOverlays,
      notify,
    }),
    [products, panel, openPanel, quickView, openQuickView, closeOverlays, notify],
  );

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <StoreContext.Provider value={value}>
          {children}
          <div
            aria-live="polite"
            className="pointer-events-none fixed inset-x-4 bottom-5 z-[60] flex flex-col items-center gap-2 sm:left-6 sm:right-auto sm:items-start"
          >
            <AnimatePresence>
              {toasts.map(({ id, message, tone }) => {
                const Icon = tone === "success" ? Check : Info;
                return (
                  <m.div
                    key={id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.3 }}
                    className="on-dark pointer-events-auto flex max-w-sm items-center gap-3 rounded-2xl bg-deep py-2 pl-4 pr-2 text-sm text-ivory shadow-soft ring-1 ring-ivory/10"
                  >
                    <Icon
                      aria-hidden="true"
                      className="size-4 shrink-0 text-gold"
                    />
                    <span className="py-1">{message}</span>
                    <button
                      type="button"
                      aria-label="Dismiss message"
                      onClick={() => dismiss(id)}
                      className="grid size-9 shrink-0 place-items-center rounded-full text-ivory/70 hover:text-ivory"
                    >
                      <X aria-hidden="true" className="size-4" />
                    </button>
                  </m.div>
                );
              })}
            </AnimatePresence>
          </div>
        </StoreContext.Provider>
      </MotionConfig>
    </LazyMotion>
  );
}
