/*
 * Shehar service worker: keeps the city packs you download working without signal.
 * - Pages: network first, saved copy when offline.
 * - App code (/_next/static, /maplibre): saved on first use, then served from the cache.
 * - Map tiles, fonts and terrain: saved on first use; a city pack fetches a whole city's worth ahead of time.
 * - Photos: served from the cache when there, refreshed in the background.
 */
const V = "v1";
const PAGES = `shehar-pages-${V}`;
const STATIC = `shehar-static-${V}`;
const TILES = `shehar-tiles-${V}`;
const PHOTOS = `shehar-photos-${V}`;
const KEEP = [PAGES, STATIC, TILES, PHOTOS];
// Registered as /sw.js?dev=1 by `next dev`: app code changes without new file names there, so it is never served stale
const DEV = new URL(self.location.href).searchParams.has("dev");

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(PAGES).then((c) => c.addAll(["/offline"]).catch(() => {})).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("shehar-") && !KEEP.includes(k)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

const TILE_HOSTS = ["tiles.openfreemap.org", "s3.amazonaws.com"];
const PHOTO_HOSTS = ["upload.wikimedia.org", "en.wikipedia.org", "commons.wikimedia.org"];

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  if (url.origin === self.location.origin) {
    if (url.pathname.startsWith("/_next/static/") || url.pathname.startsWith("/maplibre/") || url.pathname.startsWith("/_next/image")) {
      e.respondWith(DEV ? networkFirst(req, STATIC) : cacheFirst(req, STATIC));
      return;
    }
    // Live development reloads must never come from a cache
    if (url.pathname.startsWith("/_next/webpack-hmr") || url.pathname.startsWith("/__nextjs")) return;
    e.respondWith(networkFirst(req));
    return;
  }
  if (TILE_HOSTS.includes(url.hostname)) {
    if (url.hostname === "s3.amazonaws.com" && !url.pathname.startsWith("/elevation-tiles-prod/")) return;
    e.respondWith(cacheFirst(req, TILES));
    return;
  }
  if (PHOTO_HOSTS.includes(url.hostname)) {
    e.respondWith(staleWhileRevalidate(req, PHOTOS));
  }
});

async function cacheFirst(req, name) {
  const cache = await caches.open(name);
  const hit = await cache.match(req);
  if (hit) return hit;
  try {
    const res = await fetch(req);
    if (res.ok || res.type === "opaque") cache.put(req, res.clone()).catch(() => {});
    return res;
  } catch (err) {
    return Response.error();
  }
}

async function staleWhileRevalidate(req, name) {
  const cache = await caches.open(name);
  const hit = await cache.match(req);
  const live = fetch(req)
    .then((res) => { if (res.ok || res.type === "opaque") cache.put(req, res.clone()).catch(() => {}); return res; })
    .catch(() => null);
  return hit || (await live) || Response.error();
}

async function networkFirst(req, name = PAGES) {
  const cache = await caches.open(name);
  try {
    const res = await fetch(req);
    // Next.js data requests (RSC) differ by header; keep only full pages and plain data
    if (res.ok && !req.headers.get("RSC")) cache.put(req, res.clone()).catch(() => {});
    return res;
  } catch (err) {
    const hit = (await cache.match(req)) || (await cache.match(req, { ignoreSearch: true }));
    if (hit) return hit;
    if (req.mode === "navigate") return (await cache.match("/offline")) || Response.error();
    return Response.error();
  }
}
