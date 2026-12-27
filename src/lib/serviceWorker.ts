/**
 * Registers the offline service worker. PWA support is progressive
 * enhancement: registration runs early so the worker controls the page
 * as soon as possible, but it never blocks rendering and failures are
 * swallowed so the app works with or without it.
 */
export const registerServiceWorker = (): void => {
  if (!import.meta.env.PROD || !("serviceWorker" in navigator)) {
    return;
  }

  navigator.serviceWorker.register("/sw.js").catch(() => {
    // Offline support is optional; the app must keep working without it.
  });
};
