"use client";

import { useSyncExternalStore } from "react";
import type { City } from "@/data/types";

/**
 * Offline city packs. The service worker (public/sw.js) saves whatever passes through it;
 * a pack simply fetches a city's pages, app code, map tiles and lead photos ahead of time.
 */

export interface PackInfo { at: number; files: number; mb: number }
type Packs = Record<string, PackInfo>;

const KEY = "shehar.offline.v1";
const TILES = "shehar-tiles-v1";
const PAGES = "shehar-pages-v1";
const PHOTOS = "shehar-photos-v1";
const MAX_TILES = 900;

let packs: Packs = {};
let loaded = false;
const subs = new Set<() => void>();
const load = () => {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try { packs = JSON.parse(localStorage.getItem(KEY) ?? "{}") as Packs; } catch { packs = {}; }
};
const save = (next: Packs) => { packs = next; try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* full */ } subs.forEach((f) => f()); };
const EMPTY: Packs = {};
export const usePacks = () => useSyncExternalStore((f) => { load(); subs.add(f); return () => { subs.delete(f); }; }, () => { load(); return packs; }, () => EMPTY);

export const offlineSupported = () => typeof window !== "undefined" && "serviceWorker" in navigator && "caches" in window;

// Slippy-map tile maths
const lon2x = (lon: number, z: number) => Math.floor(((lon + 180) / 360) * 2 ** z);
const lat2y = (lat: number, z: number) => { const r = (lat * Math.PI) / 180; return Math.floor(((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2) * 2 ** z); };

/** Map area to keep: every in-town place, plus about 1.5 km around. */
function cityBox(city: City, pad = 0.014): [[number, number], [number, number]] {
  const pts = city.places.filter((p) => !p.dayTrip).map((p) => p.ll);
  const lats = pts.map((p) => p[0]), lngs = pts.map((p) => p[1]);
  return [[Math.min(...lats) - pad, Math.min(...lngs) - pad], [Math.max(...lats) + pad, Math.max(...lngs) + pad]];
}

function tileList(city: City, template: string, minZ: number, maxZ: number, pad?: number, cap = MAX_TILES): string[] {
  const [[s, w], [n, e]] = cityBox(city, pad);
  const urls: string[] = [];
  for (let z = minZ; z <= maxZ; z++) {
    const x0 = lon2x(w, z), x1 = lon2x(e, z), y0 = lat2y(n, z), y1 = lat2y(s, z);
    const count = (x1 - x0 + 1) * (y1 - y0 + 1);
    // Big, spread-out places (Goa) stop at a lower zoom rather than download thousands of tiles
    if (urls.length + count > cap && z > 12) break;
    for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) urls.push(template.replace("{z}", String(z)).replace("{x}", String(x)).replace("{y}", String(y)));
  }
  return urls;
}

/** Everything a pack fetches. */
async function packUrls(city: City): Promise<{ pages: string[]; tiles: string[]; photos: string[] }> {
  const tj = await fetch("https://tiles.openfreemap.org/planet").then((r) => r.json() as Promise<{ tiles: string[]; maxzoom?: number }>);
  const tiles = tileList(city, tj.tiles[0], 8, Math.min(tj.maxzoom ?? 14, 14));
  // Terrain: up to z13, the closest zoom the map asks for (see DEM_SOURCES in map/style.ts), with a wider margin
  // because the tilted 3D view looks out past the last place
  if (city.hills) tiles.push(...tileList(city, "https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png", 8, 13, 0.06, 400));
  const pages = [`/${city.id}`, "/", "/saved", "/near", "/crawl", "/offline", "/getaways", "/compare"];
  const photos = city.places.filter((p) => p.wiki).slice(0, 80).map((p) => `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(p.wiki!.replace(/ /g, "_"))}`);
  return { pages, tiles, photos };
}

/** Run a few fetches at a time. */
async function pool<T>(items: T[], n: number, run: (t: T) => Promise<void>) {
  let i = 0;
  await Promise.all(Array.from({ length: n }, async () => { while (i < items.length) { const t = items[i++]; await run(t).catch(() => {}); } }));
}

/** Download a city for offline use. Reports progress from 0 to 1. */
export async function downloadPack(city: City, onProgress: (f: number) => void): Promise<PackInfo> {
  if (!offlineSupported()) throw new Error("Offline maps need a newer browser.");
  const reg = await navigator.serviceWorker.ready;
  // The first visit installs the worker; it takes charge of this page a moment later
  if (!navigator.serviceWorker.controller) await new Promise<void>((res) => { navigator.serviceWorker.addEventListener("controllerchange", () => res(), { once: true }); setTimeout(res, 4000); });
  if (!navigator.serviceWorker.controller || !reg.active) throw new Error("Reload the page once, then try again.");
  await navigator.storage?.persist?.().catch(() => false);

  const { pages, tiles, photos } = await packUrls(city);
  const total = pages.length + tiles.length + photos.length * 2;
  let done = 0, bytes = 0;
  const tick = () => onProgress(Math.min(1, ++done / total));
  const scripts = new Set<string>();

  // Pages and the app code they load
  await pool(pages, 3, async (u) => {
    const res = await fetch(u, { cache: "reload" });
    const html = await res.text();
    bytes += html.length;
    for (const m of html.matchAll(/(?:src|href)="(\/_next\/static\/[^"]+)"/g)) scripts.add(m[1]);
    tick();
  });
  // Code this page already loaded (the map, lazy parts) may have come in before the worker was in charge
  for (const e of performance.getEntriesByType("resource")) {
    const u = new URL(e.name);
    if (u.origin === location.origin && (u.pathname.startsWith("/_next/static/") || u.pathname.startsWith("/maplibre/"))) scripts.add(u.pathname);
  }
  await pool([...scripts], 6, async (u) => { const r = await fetch(u); bytes += Number(r.headers.get("content-length")) || 0; await r.arrayBuffer(); });
  // Map tiles
  await pool(tiles, 8, async (u) => { const r = await fetch(u); bytes += (await r.arrayBuffer()).byteLength; tick(); });
  // Lead photos: the article summary, then its thumbnail at the size the cards ask for
  await pool(photos, 4, async (u) => {
    const d = (await fetch(u).then((r) => r.json())) as { thumbnail?: { source: string } };
    tick();
    const src = d.thumbnail?.source?.replace(/\/(\d+)px-([^/]+)$/, "/330px-$2");
    if (src && !/\.(svg|gif)/i.test(src)) { const r = await fetch(src, { mode: "no-cors" }); bytes += Number(r.headers.get("content-length")) || 25_000; }
    tick();
  });
  onProgress(1);
  load();
  const info: PackInfo = { at: Date.now(), files: total + scripts.size, mb: Math.round((bytes / 1e6) * 10) / 10 };
  save({ ...packs, [city.id]: info });
  return info;
}

/** Remove a city's tiles and photos (shared app code stays). */
export async function removePack(city: City) {
  load();
  try {
    const { tiles, photos } = await packUrls(city);
    const t = await caches.open(TILES), ph = await caches.open(PHOTOS), pg = await caches.open(PAGES);
    await Promise.all([...tiles.map((u) => t.delete(u)), ...photos.map((u) => ph.delete(u)), pg.delete(`/${city.id}`)]);
  } catch { /* offline: leave the files, forget the pack */ }
  const next = { ...packs };
  delete next[city.id];
  save(next);
}

/** How much the browser lets this site keep, and how much it uses. */
export async function storageUse(): Promise<{ used: number; quota: number } | null> {
  const e = await navigator.storage?.estimate?.().catch(() => null);
  return e ? { used: e.usage ?? 0, quota: e.quota ?? 0 } : null;
}
