/*
 * SafeBite service worker — offline shell for the installed PWA.
 *
 * Strategies:
 * - Navigations: network-first, so online visits always get the fresh
 *   shell; any route falls back to the cached shell offline (the app is
 *   client-rendered, so every route is index.html).
 * - /assets/*: cache-first. Vite content-hashes those files, so a
 *   cached copy is always the correct one.
 * - Other same-origin GETs (fonts, icons, images): stale-while-
 *   revalidate.
 * - Cross-origin and /api requests bypass the worker entirely, so
 *   analysis payloads and uploaded label images are never stored.
 *
 * Updates apply on the next cold start: there is deliberately no
 * skipWaiting(), so a running page never swaps caches underneath
 * itself. Bump VERSION to purge stored caches.
 *
 * A deploy does not change these bytes, so install does not re-run:
 * every successful online navigation re-walks the chunk graph from
 * the freshly served shell (match-first) to refresh the precache.
 */

const VERSION = "v1";
const PRECACHE = `safebite-precache-${VERSION}`;
const RUNTIME = `safebite-runtime-${VERSION}`;
const SHELL_URL = "/index.html";

// Shell files that must exist for the app to boot offline. A missing
// file fails installation, which only disables offline support — the
// app itself keeps working.
const CRITICAL_URLS = [
  "/manifest.webmanifest",
  "/favicon.svg",
  "/app-icon.svg",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/icons/icon-maskable-512.png",
  "/fonts/inter-latin-400.woff2",
  "/fonts/noto-sans-myanmar-myanmar.woff2",
  "/fonts/noto-sans-myanmar-latin.woff2",
];

// Public images used by the first screens. Best-effort: a missing or
// renamed file must never fail installation.
const BEST_EFFORT_URLS = [
  "/logo.svg",
  "/images/home-label-example.jpg",
  "/images/home-label-example-480.webp",
  "/images/home-label-example-800.webp",
  "/images/home-example-almonds.jpg",
  "/images/home-example-almonds-400.webp",
  "/images/home-example-oats.jpg",
  "/images/home-example-oats-400.webp",
];

// Vercel's SPA rewrite answers any missing file with index.html;
// never store an HTML response under a non-navigation URL.
const isStorable = (response) =>
  response.ok && !(response.headers.get("content-type") ?? "").includes("text/html");

// Vite preview serves assets with `Vary: Origin` (it echoes CORS
// headers), but requests differ in whether they carry an Origin header
// (cors-mode loads do, plain loads don't) — so a stored response would
// only ever match one of them. The app is same-origin only, so drop
// those headers before storing and every same-origin request matches.
const toCacheable = (response) => {
  try {
    response.headers.delete("vary");
    response.headers.delete("access-control-allow-origin");
    return response;
  } catch {
    const headers = new Headers(response.headers);
    headers.delete("vary");
    headers.delete("access-control-allow-origin");
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  }
};

// Vite names content-hashed files like `name-AbC123xy.js` (8-char hash).
const CHUNK_PATTERN = /[\w-]+-[A-Za-z0-9_-]{8}\.js/g;

const cacheUrl = async (cache, url) => {
  const response = await fetch(url);
  // A missing file comes back as the SPA shell (text/html); never
  // store that under an asset URL, and never fail installation.
  if (isStorable(response)) await cache.put(url, toCacheable(response));
};

// Entries live in PRECACHE (install) and RUNTIME (first network use);
// lookups must search both.
const findCachedResponse = async (request) => {
  for (const name of await caches.keys()) {
    const cache = await caches.open(name);
    const cached = await cache.match(request);
    if (cached) return { cache, response: cached };
  }
  return null;
};

// Sync path: only fetch when the URL is missing from every cache, so
// re-walking an unchanged build costs cache lookups, not downloads.
const cacheMissing = async (cache, url) => {
  if (await findCachedResponse(url)) return;
  await cacheUrl(cache, url);
};

// Walk the dynamic-import graph (entry → vendor → route chunks) so all
// startup and route code is available offline even though those
// requests normally happen before this worker controls the page.
const precacheChunkGraph = async (cache, seedUrls) => {
  let frontier = seedUrls.filter((url) => url.endsWith(".js"));
  const seen = new Set(frontier);

  while (frontier.length > 0) {
    const current = frontier;
    frontier = [];

    // Read from any cache: a chunk may already live in RUNTIME from a
    // first network use, and its imports must still be discovered.
    const texts = await Promise.all(
      current.map(async (url) => {
        const found = await findCachedResponse(url);
        return found ? found.response.text() : "";
      }),
    );

    for (const text of texts) {
      for (const name of text.match(CHUNK_PATTERN) ?? []) {
        const chunkUrl = `/assets/${name}`;
        if (seen.has(chunkUrl)) continue;
        seen.add(chunkUrl);
        frontier.push(chunkUrl);
      }
    }

    await Promise.allSettled(frontier.map((url) => cacheMissing(cache, url)));
  }
};

const installShell = async () => {
  const cache = await caches.open(PRECACHE);

  // A fresh copy of the shell; its HTML names the current hashed
  // bundle files.
  const shellResponse = await fetch(SHELL_URL);
  if (!shellResponse.ok) {
    throw new Error(`SafeBite SW: shell fetch failed (${shellResponse.status})`);
  }
  await cache.put(SHELL_URL, toCacheable(shellResponse.clone()));

  const html = await shellResponse.text();
  const seedUrls = [...new Set(html.match(/\/assets\/[\w.-]+/g) ?? [])];

  // Every URL is fetched individually and failures are skipped: a
  // missing file must only weaken offline support, never installation.
  await Promise.allSettled([...CRITICAL_URLS, ...seedUrls].map((url) => cacheUrl(cache, url)));
  await precacheChunkGraph(cache, seedUrls);

  await Promise.allSettled(BEST_EFFORT_URLS.map((url) => cacheUrl(cache, url)));
};

// A deploy does not change sw.js bytes, so install does not re-run and
// the install-time walk would keep the previous build's hashes. Re-walk
// the graph from the freshly served shell: match-first, so an unchanged
// build fetches nothing and a changed one only fetches what is missing.
const syncPrecache = async (html) => {
  try {
    const cache = await caches.open(PRECACHE);
    const seedUrls = [...new Set(html.match(/\/assets\/[\w.-]+/g) ?? [])];
    await Promise.allSettled(seedUrls.map((url) => cacheMissing(cache, url)));
    await precacheChunkGraph(cache, seedUrls);
  } catch {
    // Best-effort: the page is already being served from the network.
  }
};

const purgeOutdatedCaches = async () => {
  const keys = await caches.keys();
  await Promise.all(
    keys
      .filter((key) => key.startsWith("safebite-") && key !== PRECACHE && key !== RUNTIME)
      .map((key) => caches.delete(key)),
  );
};

const handleNavigation = async (request, event) => {
  try {
    const response = await fetch(request);
    // Only an HTML response is the shell: a direct navigation to an
    // asset must never overwrite the offline fallback.
    if (response.ok && (response.headers.get("content-type") ?? "").includes("text/html")) {
      // Every route serves the same shell; keep the newest copy where
      // the offline fallback looks for it.
      const cache = await caches.open(PRECACHE);
      await cache.put(SHELL_URL, toCacheable(response.clone()));
      // Refresh the offline graph in the background (kept alive by
      // waitUntil) so a deploy that left sw.js unchanged still gets
      // its newly hashed chunks cached.
      const html = await response.clone().text();
      event.waitUntil(syncPrecache(html));
    }
    return response;
  } catch (error) {
    const cached = await caches.match(SHELL_URL);
    if (cached) return cached;
    throw error;
  }
};

const handleCacheFirst = async (request) => {
  const cached = await caches.match(request);
  if (cached) return cached;

  const response = await fetch(request);
  if (isStorable(response)) {
    const cache = await caches.open(RUNTIME);
    await cache.put(request, toCacheable(response.clone()));
  }
  return response;
};

const refreshInBackground = async (request) => {
  try {
    const found = await findCachedResponse(request);
    if (!found) return;

    const response = await fetch(request);
    if (isStorable(response)) {
      await found.cache.put(request, toCacheable(response));
    }
  } catch {
    // Offline refresh is fine: the cached copy already served the page.
  }
};

const serveFromCacheOrNetwork = async (request) => {
  const found = await findCachedResponse(request);
  if (found) return found.response;

  const response = await fetch(request);
  if (isStorable(response)) {
    const cache = await caches.open(RUNTIME);
    await cache.put(request, toCacheable(response.clone()));
  }
  return response;
};

self.addEventListener("install", (event) => {
  event.waitUntil(installShell());
});

self.addEventListener("activate", (event) => {
  event.waitUntil(Promise.all([purgeOutdatedCaches(), self.clients.claim()]));
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/api")) return;

  if (request.mode === "navigate") {
    event.respondWith(handleNavigation(request, event));
    return;
  }

  if (url.pathname.startsWith("/assets/")) {
    event.respondWith(handleCacheFirst(request));
    return;
  }

  // waitUntil is called synchronously so the worker stays alive for the
  // background refresh even when the cached copy answers immediately.
  event.waitUntil(refreshInBackground(request));
  event.respondWith(serveFromCacheOrNetwork(request));
});
