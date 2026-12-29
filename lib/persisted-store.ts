/**
 * A tiny localStorage-backed store for `useSyncExternalStore`.
 * The server snapshot is always the fallback, so markup never mismatches.
 */
export function createPersistedStore<T>(
  key: string,
  fallback: T,
  parse: (raw: unknown) => T,
) {
  const listeners = new Set<() => void>();
  let value = fallback;
  let loaded = false;

  function read(): T {
    try {
      const raw = window.localStorage.getItem(key);
      return raw === null ? fallback : parse(JSON.parse(raw));
    } catch {
      return fallback;
    }
  }

  function getSnapshot(): T {
    if (!loaded) {
      value = read();
      loaded = true;
    }
    return value;
  }

  function notify() {
    listeners.forEach((listener) => listener());
  }

  function onStorage(event: StorageEvent) {
    if (event.key !== key && event.key !== null) return;
    value = read();
    notify();
  }

  return {
    getSnapshot,
    getServerSnapshot: () => fallback,
    subscribe(listener: () => void) {
      if (listeners.size === 0) window.addEventListener("storage", onStorage);
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
        if (listeners.size === 0) {
          window.removeEventListener("storage", onStorage);
        }
      };
    },
    set(update: (current: T) => T) {
      value = update(getSnapshot());
      try {
        window.localStorage.setItem(key, JSON.stringify(value));
      } catch {
        // Storage can be full or blocked; the in-memory value still works.
      }
      notify();
    },
  };
}
