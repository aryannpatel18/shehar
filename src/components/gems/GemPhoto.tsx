"use client";

import { useEffect, useState } from "react";
import Thumb from "@/components/explore/Thumb";
import { LandmarkShape } from "@/components/home/Landmarks";
import type { Gem } from "@/lib/gems";

// One lookup per gem for the session
const cache = new Map<string, Promise<string | null>>();

// Words too common to prove an article is about this place
const COMMON = new Set(["temple", "mandir", "the", "and", "of", "ghat", "beach", "lake", "fort", "park", "garden", "gardens", "museum", "church", "point", "falls", "view", "viewpoint", "road", "market", "street", "hill", "hills", "old", "new", "village", "island", "house", "palace", "gate", "masjid", "mosque", "baoli", "kund", "trail", "walk", "cafe", "sri", "shri", "shree", "monastery", "gompa", "bazaar", "tank", "well", "stepwell", "cave", "caves", "waterfall", "dam", "bridge", "tomb", "complex", "area", "art", "gallery", "centre", "center"]);
const words = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").split(/[^a-z0-9]+/).filter((w) => w.length >= 4 && !COMMON.has(w));

type Page = { title: string; thumbnail?: { source: string } };
const api = (q: string) =>
  fetch(`https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&prop=pageimages&piprop=thumbnail&pithumbsize=640&${q}`)
    .then((r) => (r.ok ? r.json() : null))
    .then((d: { query?: { pages?: Record<string, Page> } } | null) => Object.values(d?.query?.pages ?? {}))
    .catch(() => [] as Page[]);

/**
 * Photo for a gem that has no Wikipedia title of its own: a nearby Wikipedia article (or a title search) whose name
 * contains every distinctive word of the place's name, so a gem never borrows the photo of something else.
 */
function findPhoto(g: Gem): Promise<string | null> {
  let p = cache.get(g.key);
  if (!p) {
    const want = words(g.place.name);
    // Every distinctive word of the place has to be in the article title ("Beatles Ashram" never takes "The Beatles")
    const match = (pages: Page[]) => pages.find((x) => { const t = words(x.title); return x.thumbnail && want.every((w) => t.includes(w)); })?.thumbnail?.source ?? null;
    const [lat, lng] = g.place.ll;
    p = want.length === 0
      ? Promise.resolve(null)
      : api(`generator=geosearch&ggscoord=${lat}|${lng}&ggsradius=2000&ggslimit=30`)
          .then(match)
          .then((src) => src ?? api(`generator=search&gsrlimit=5&gsrsearch=${encodeURIComponent(`${g.place.name} ${g.city.name}`)}`).then(match));
    cache.set(g.key, p);
  }
  return p;
}

/** Gem photo: the place's own photo when it has one, a matched Wikipedia photo, else the city's colour with its landmark silhouette. */
export default function GemPhoto({ gem, width = 640, className = "" }: { gem: Gem; width?: number; className?: string }) {
  const p = gem.place;
  const own = p.kind === "food" || !!p.wiki || !!p.photoFiles?.length;
  const [src, setSrc] = useState<string | null>(null);
  const [state, setState] = useState<"wait" | "ok" | "none">("wait");
  useEffect(() => {
    if (own) return;
    let live = true;
    findPhoto(gem).then((s) => { if (!live) return; setSrc(s); setState(s ? "ok" : "none"); });
    return () => { live = false; };
  }, [own, gem]);

  if (own) return <Thumb place={p} width={width} className={className} />;
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ background: gem.city.color }}>
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(110%_70%_at_75%_0%,rgba(255,255,255,.38),transparent_60%)]" />
      <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMax meet" aria-hidden className="absolute inset-x-[14%] bottom-0 h-[62%] w-[72%] opacity-90">
        <LandmarkShape kind={gem.city.signature} fill="rgba(255,255,255,.9)" shade="rgba(255,255,255,.55)" detail="rgba(0,0,0,.1)" />
      </svg>
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-2 bg-black/10" />
      {state === "wait" && <div aria-hidden className="absolute inset-0 animate-pulse bg-white/10" />}
      {src && (
        // eslint-disable-next-line @next/next/no-img-element -- remote Wikimedia thumbnail, already sized
        <img src={src.replace(/\/(\d+)px-([^/]+)$/, `/${width <= 330 ? 330 : width <= 500 ? 500 : 960}px-$2`)} alt="" loading="lazy" onError={() => setSrc(null)} className="absolute inset-0 h-full w-full object-cover" />
      )}
    </div>
  );
}
