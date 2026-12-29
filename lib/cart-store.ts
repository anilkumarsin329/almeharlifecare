import { createPersistedStore } from "./persisted-store";

export type CartEntry = { handle: string; quantity: number };

export const MAX_QUANTITY = 10;

const clamp = (quantity: number) =>
  Math.min(MAX_QUANTITY, Math.max(1, Math.round(quantity)));

function parseCart(raw: unknown): CartEntry[] {
  if (!Array.isArray(raw)) return [];
  return raw.flatMap((entry) =>
    entry &&
    typeof entry.handle === "string" &&
    Number.isFinite(entry.quantity) &&
    entry.quantity > 0
      ? [{ handle: entry.handle, quantity: clamp(entry.quantity) }]
      : [],
  );
}

export const cartStore = createPersistedStore<CartEntry[]>(
  "almehar.cart.v1",
  [],
  parseCart,
);

export const wishlistStore = createPersistedStore<string[]>(
  "almehar.wishlist.v1",
  [],
  (raw) =>
    Array.isArray(raw)
      ? raw.filter((item): item is string => typeof item === "string")
      : [],
);

export function addToCart(handle: string, quantity = 1) {
  cartStore.set((entries) => {
    const existing = entries.find((entry) => entry.handle === handle);
    if (!existing) return [...entries, { handle, quantity: clamp(quantity) }];
    return entries.map((entry) =>
      entry === existing
        ? { ...entry, quantity: clamp(entry.quantity + quantity) }
        : entry,
    );
  });
}

export function setCartQuantity(handle: string, quantity: number) {
  cartStore.set((entries) =>
    entries.map((entry) =>
      entry.handle === handle ? { ...entry, quantity: clamp(quantity) } : entry,
    ),
  );
}

export function removeFromCart(handle: string) {
  cartStore.set((entries) =>
    entries.filter((entry) => entry.handle !== handle),
  );
}

export function toggleWishlist(handle: string) {
  wishlistStore.set((handles) =>
    handles.includes(handle)
      ? handles.filter((item) => item !== handle)
      : [...handles, handle],
  );
}
