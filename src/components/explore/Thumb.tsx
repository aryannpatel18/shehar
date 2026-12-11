"use client";

import { useEffect, useState } from "react";
import type { Place } from "@/data/types";
import { groupOf, KIND } from "./kinds";
import { loadFoodPhotos } from "../ui/FoodPhotos";

// One lookup per article for the session
const cache = new Map<string, Promise<string | null>>();

/** Lead image of a Wikipedia article (the REST summary thumbnail), or null. */
function leadImage(title: string, width: number): Promise<string | null> {
  let p = cache.get(title);
  if (!p) {
    p = fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title.replace(/ /g, "_"))}`)
      .then((r) => (r.ok ? r.json() : null))
      // Logos (SVG) and animations (GIF) are not photos of the place
      .then((d: { thumbnail?: { source: string }; originalimage?: { source: string } } | null) => (d?.thumbnail && !/\.(svg|gif)/i.test(d.thumbnail.source) ? d.thumbnail.source : null))
      .catch(() => null);
    cache.set(title, p);
  }
  // Wikimedia only renders thumbnails at standard widths; other widths return an error page
  const step = width <= 330 ? 330 : width <= 500 ? 500 : 960;
  return p.then((src) => (src ? src.replace(/\/(\d+)px-([^/]+)$/, `/${step}px-$2`) : null));
}

const ICONS = {
  food: <path d="M7 3v8M4 3v5a3 3 0 0 0 6 0V3M7 11v10M17 3c-2 2-3 5-3 8h3v10" />,
  cafe: <path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM16 10h1.5a2.5 2.5 0 0 1 0 5H16M8 3c-1 1.5 1 2 0 4M12 3c-1 1.5 1 2 0 4" />,
  sight: <path d="M12 3c-1 2-4 3-4 6h8c0-3-3-4-4-6zM5 10h14M6.5 12v7M12 12v7M17.5 12v7M4 20.5h16" />,
};

/** Photo for a place: its own Commons photo (or a dish photo), else the Wikipedia lead image, else a coloured tile with the kind's icon. */
/** Commons file name to a sized image URL (Special:FilePath redirects to the thumbnail). */
const commons = (file: string, width: number) => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file.replace(/^File:/, ""))}?width=${width}`;

export default function Thumb({ place, width = 480, className = "", showDish = true }: { place: Place; width?: number; className?: string; showDish?: boolean }) {
  const dish = place.menu?.[0]?.name;
  const isFood = place.kind === "food";
  // Food spots: real photos come from Google Places (with a key) or the shop's own Commons photo; cafes never fall back to a generic dish photo
  const own = isFood ? null : place.photoFiles?.[0] ?? null;
  const [wikiSrc, setWikiSrc] = useState<string | null>(null);
  const [foodSrc, setFoodSrc] = useState<{ id: string; src: string } | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (own || isFood || !place.wiki) return;
    let live = true;
    leadImage(place.wiki, width).then((s) => live && s && setWikiSrc(s));
    return () => { live = false; };
  }, [own, isFood, place.wiki, width]);
  useEffect(() => {
    if (!isFood) return;
    let live = true;
    loadFoodPhotos(place).then((ps) => {
      const first = ps[0];
      if (!live || !first) return;
      const src = first.sourceName === "Google Maps" ? first.src.replace(/([?&])w=\d+/, `$1w=${Math.min(1600, Math.max(200, width))}`) : first.src;
      setFoodSrc({ id: place.id, src });
    });
    return () => { live = false; };
  }, [isFood, place, width]);
  const src = own ? commons(own, width) : isFood ? (foodSrc?.id === place.id ? foodSrc.src : null) : wikiSrc;

  const g = groupOf(place);
  const k = KIND[g];
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ background: `radial-gradient(120% 90% at 80% 0%, ${k.bg}, ${k.deep})` }}>
      {(!src || failed) && (
        <>
          <svg aria-hidden className="absolute inset-0 h-full w-full opacity-[.12]"><defs><pattern id={`dots-${g}`} width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.6" fill="#fff" /></pattern></defs><rect width="100%" height="100%" fill={`url(#dots-${g})`} /></svg>
          <svg viewBox="0 0 24 24" aria-hidden className={`absolute text-white/90 ${dish && showDish ? "top-[18%] right-[10%] h-[34%] w-[34%]" : "top-1/2 left-1/2 h-[38%] w-[38%] -translate-x-1/2 -translate-y-1/2"}`} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            {ICONS[g]}
          </svg>
          {dish && showDish && <span className="font-display absolute bottom-[11%] left-[7%] line-clamp-2 max-w-[52%] text-[22px] leading-[1.02] text-white drop-shadow-[0_1px_2px_rgba(0,0,0,.25)]">{dish}</span>}
        </>
      )}
      {src && !failed && (
        // eslint-disable-next-line @next/next/no-img-element -- remote Commons / partner thumbnails, already sized
        <img src={src} alt="" loading="lazy" onError={() => setFailed(true)} className="absolute inset-0 h-full w-full object-cover" />
      )}
    </div>
  );
}
