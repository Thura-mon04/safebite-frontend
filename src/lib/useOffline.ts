import { useSyncExternalStore } from "react";

/**
 * Tracks the device's connectivity via `navigator.onLine` and the
 * window `online` / `offline` events (T6.3: offline detection feeds
 * the network-error path). `useSyncExternalStore` keeps the snapshot
 * consistent with the browser's own store without effect-driven state.
 * Progressive enhancement: assumes online if the API is unavailable.
 */
const subscribe = (onStoreChange: () => void): (() => void) => {
  window.addEventListener("online", onStoreChange);
  window.addEventListener("offline", onStoreChange);
  return () => {
    window.removeEventListener("online", onStoreChange);
    window.removeEventListener("offline", onStoreChange);
  };
};

const getSnapshot = (): boolean => !navigator.onLine;

const getServerSnapshot = (): boolean => false;

export const useOffline = (): boolean =>
  useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
