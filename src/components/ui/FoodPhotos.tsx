"use client";

import { useEffect, useRef, useState } from "react";
import type { Place } from "@/data/types";

/** One photo with the credit that has to be shown next to it. */
export interface FoodPhoto {
  key: string;
  src: string;
  alt: string;
  /** Short label over the photo, e.g. a dish name for dish photos. */
  label?: string;
  credit: string;
  creditUrl?: string;
  /** Where the credit links to the source (Google Maps or the Commons file page). */
  sourceName: "Google Maps" | "Wikimedia Commons";
  sourceUrl?: string;
}

type GooglePhoto = { name: string; author: string; authorUri?: string; mapsUri?: string };

const cache = new Map<string, Promise<FoodPhoto[]>>();

const strip = (html?: string) => (html ?? "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();

/** Restaurant photos from Google Places (when the site has an API key), else Wikimedia photos of the shop or its dishes. */
export function loadFoodPhotos(place: Place): Promise<FoodPhoto[]> {
  let p = cache.get(place.id);
  if (!p) {
    p = fromGoogle(place)
      .catch(() => [] as FoodPhoto[])
      .then((g) => (g.length ? g : fromCommons(place)))
      .catch(() => []);
    cache.set(place.id, p);
  }
  return p;
}

async function fromGoogle(place: Place): Promise<FoodPhoto[]> {
  const qs = new URLSearchParams(
    place.googlePlaceId
      ? { id: place.googlePlaceId }
      : { q: place.mapsQuery ?? `${place.name}, ${place.area}`, lat: String(place.ll[0]), lng: String(place.ll[1]) },
  );
  const r = await fetch(`/api/place-photos?${qs}`);
  if (!r.ok) return [];
  const d = (await r.json()) as { photos?: GooglePhoto[] };
  return (d.photos ?? []).map((g) => ({
    key: g.name,
    src: `/api/place-photos/media?w=800&name=${encodeURIComponent(g.name)}`,
    alt: `${place.name}, photo by ${g.author}`,
    credit: g.author,
    creditUrl: g.authorUri,
    sourceName: "Google Maps",
    sourceUrl: g.mapsUri,
  }));
}

async function fromCommons(place: Place): Promise<FoodPhoto[]> {
  const own = (place.photoFiles ?? []).map((file) => ({ file, label: undefined as string | undefined }));
  // Cafes only ever show photos of the cafe itself, never a generic cup of coffee or tea
  const dishes = (place.style === "cafe" ? [] : place.menu ?? []).filter((m) => m.photo).map((m) => ({ file: m.photo!, label: `${m.name} (typical, not from this shop)` }));
  const list = [...own, ...dishes].filter((x, i, a) => a.findIndex((y) => y.file === x.file) === i).slice(0, 6);
  if (!list.length) return [];
  const titles = list.map((x) => `File:${x.file.replace(/^File:/, "")}`);
  const url = `https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=800&titles=${encodeURIComponent(titles.join("|"))}`;
  const r = await fetch(url);
  if (!r.ok) return [];
  type Info = { thumburl?: string; descriptionurl?: string; extmetadata?: Record<string, { value?: string }> };
  const d = (await r.json()) as { query?: { normalized?: { from: string; to: string }[]; pages?: Record<string, { title: string; imageinfo?: Info[] }> } };
  const norm = new Map((d.query?.normalized ?? []).map((n) => [n.from, n.to]));
  const pages = Object.values(d.query?.pages ?? {});
  const out: FoodPhoto[] = [];
  list.forEach((x, i) => {
    const t = norm.get(titles[i]) ?? titles[i];
    const info = pages.find((pg) => pg.title === t)?.imageinfo?.[0];
    if (!info?.thumburl) return;
    const m = info.extmetadata ?? {};
    const author = strip(m.Artist?.value) || "Unknown author";
    const lic = strip(m.LicenseShortName?.value);
    out.push({
      key: t,
      src: info.thumburl,
      alt: x.label ?? place.name,
      label: x.label,
      credit: lic ? `${author}, ${lic}` : author,
      sourceName: "Wikimedia Commons",
      sourceUrl: info.descriptionurl,
    });
  });
  return out;
}

/** Swipeable photo carousel for a food spot, with the author credit for the photo in view. */
export default function FoodPhotos({ place }: { place: Place }) {
  const [loaded, setLoaded] = useState<{ id: string; photos: FoodPhoto[] } | null>(null);
  const [at, setAt] = useState(0);
  const el = useRef<HTMLDivElement>(null);
  const photos = loaded?.id === place.id ? loaded.photos : null;

  useEffect(() => {
    let live = true;
    loadFoodPhotos(place).then((p) => {
      if (!live) return;
      setLoaded({ id: place.id, photos: p });
      setAt(0);
    });
    return () => { live = false; };
  }, [place]);

  if (photos && !photos.length) return null;
  const go = (i: number) => {
    const s = el.current;
    if (!s || !photos?.length) return;
    s.scrollTo({ left: ((i + photos.length) % photos.length) * s.clientWidth, behavior: "smooth" });
  };
  const cur = photos?.[at];

  return (
    <figure className="mt-5" aria-label={`Photos of ${place.name}`}>
      <div className="relative overflow-hidden rounded-[16px] bg-[var(--paper2)]">
        <div
          ref={el}
          onScroll={(e) => setAt(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
          className="flex aspect-[4/3] snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {!photos && <div className="h-full w-full shrink-0 animate-pulse bg-[var(--paper2)]" />}
          {photos?.map((p, i) => (
            <div key={p.key} className="relative h-full w-full shrink-0 snap-center">
              {/* eslint-disable-next-line @next/next/no-img-element -- remote images that are already sized */}
              <img src={p.src} alt={p.alt} loading={i ? "lazy" : "eager"} referrerPolicy="no-referrer" className="h-full w-full object-cover" />
              {p.label && <span className="absolute left-2 top-2 rounded-full bg-black/55 px-2.5 py-1 text-[12px] text-white backdrop-blur-sm">{p.label}</span>}
            </div>
          ))}
        </div>
        {photos && photos.length > 1 && (
          <>
            <button onClick={() => go(at - 1)} aria-label="Previous photo" className="gal-arrow left-2">‹</button>
            <button onClick={() => go(at + 1)} aria-label="Next photo" className="gal-arrow right-2">›</button>
            <div className="pointer-events-none absolute inset-x-0 bottom-2 flex justify-center gap-1.5">
              {photos.map((p, i) => <span key={p.key} className={`h-1.5 rounded-full bg-white shadow transition-all ${i === at ? "w-4 opacity-100" : "w-1.5 opacity-60"}`} />)}
            </div>
          </>
        )}
      </div>
      {cur && (
        <figcaption className="mt-1.5 text-xs text-[var(--mute)]">
          Photo:{" "}
          {cur.creditUrl ? <a className="underline" target="_blank" rel="noopener" href={cur.creditUrl}>{cur.credit}</a> : cur.credit}
          {" · "}
          {cur.sourceUrl
            ? <a className="underline" target="_blank" rel="noopener" href={cur.sourceUrl} translate="no">{cur.sourceName}</a>
            : <span translate="no">{cur.sourceName}</span>}
        </figcaption>
      )}
    </figure>
  );
}
