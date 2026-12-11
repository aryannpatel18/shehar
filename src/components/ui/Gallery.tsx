"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";

export interface Photo { src: string; large: string; file: string; caption?: string }

// Photos per article, kept for the session so going back to a place is instant
const cache = new Map<string, Promise<Photo[]>>();

/** Drawings, maps, logos and flags that Wikipedia articles carry alongside the real photos. */
const NOT_A_PHOTO = /\.(svg|gif|tiff?)$|(^|[\s_(:-])(maps?|locator|logo|flag|icon|floor[\s_]?plan|site[\s_]?plan|diagram|seal|emblem|coat[\s_]of[\s_]arms|stamp)([\s_).,-]|$)/i;

/** Wikimedia thumbnails come in fixed steps; pick a step and fall back to the URL as given. */
const sized = (src: string, w: number) => src.replace(/\/(\d+)px-([^/]+)$/, `/${w}px-$2`);

function loadPhotos(title: string, skip: string[]): Promise<Photo[]> {
  const key = `${title}|${skip.join("|")}`;
  let p = cache.get(key);
  if (!p) {
    p = fetch(`https://en.wikipedia.org/api/rest_v1/page/media-list/${encodeURIComponent(title.replace(/ /g, "_"))}`)
      .then((r) => (r.ok ? r.json() : { items: [] }))
      .then((d: { items?: { type: string; title: string; showInGallery?: boolean; caption?: { text?: string }; srcset?: { src: string; scale: string }[] }[] }) =>
        (d.items ?? [])
          .filter((i) => i.type === "image" && i.showInGallery !== false && i.srcset?.length && !NOT_A_PHOTO.test(i.title) && !skip.some((w) => i.title.toLowerCase().includes(w.toLowerCase())))
          .slice(0, 10)
          .map((i) => {
            const best = [...i.srcset!].sort((a, b) => parseFloat(b.scale) - parseFloat(a.scale))[0].src;
            const src = best.startsWith("//") ? `https:${best}` : best;
            return { src: sized(src, 500), large: sized(src, 1280), file: i.title, caption: i.caption?.text };
          }))
      .catch(() => []);
    cache.set(key, p);
  }
  return p;
}

/** Swipeable photo strip for a landmark, with a full-screen viewer. Photos come from Wikimedia Commons. */
export default function Gallery({ title, name, skip = [] }: { title: string; name: string; skip?: string[] }) {
  const [photos, setPhotos] = useState<Photo[] | null>(null);
  const [at, setAt] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const strip = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let live = true;
    loadPhotos(title, skip).then((p) => live && setPhotos(p));
    return () => { live = false; };
    // skip is a fixed list from the city data
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [title]);

  const go = useCallback((i: number, behavior: ScrollBehavior = "smooth") => {
    const el = strip.current;
    if (!el || !photos?.length) return;
    const n = (i + photos.length) % photos.length;
    el.scrollTo({ left: n * el.clientWidth, behavior });
  }, [photos]);

  if (photos && !photos.length) return null;

  return (
    <figure className="mt-5" aria-label={`Photos of ${name}`}>
      <div className="relative overflow-hidden rounded-[16px] bg-[var(--paper2)]">
        <div
          ref={strip}
          onScroll={(e) => setAt(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
          className="flex aspect-video sm:aspect-[4/3] snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {!photos && <div className="h-full w-full shrink-0 animate-pulse bg-[var(--paper2)]" />}
          {photos?.map((p, i) => (
            <button key={p.file} onClick={() => setOpen(i)} className="relative h-full w-full shrink-0 snap-center cursor-zoom-in" aria-label={`Open photo ${i + 1} of ${photos.length}`}>
              {/* eslint-disable-next-line @next/next/no-img-element -- remote Commons thumbnails, already sized */}
              <img src={p.src} alt={p.caption || name} loading={i ? "lazy" : "eager"} className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
        {photos && photos.length > 1 && (
          <>
            <button onClick={() => go(at - 1)} aria-label="Previous photo" className="gal-arrow left-2">‹</button>
            <button onClick={() => go(at + 1)} aria-label="Next photo" className="gal-arrow right-2">›</button>
            <div className="pointer-events-none absolute inset-x-0 bottom-2 flex justify-center gap-1.5">
              {photos.map((p, i) => <span key={p.file} className={`h-1.5 rounded-full bg-white shadow transition-all ${i === at ? "w-4 opacity-100" : "w-1.5 opacity-60"}`} />)}
            </div>
          </>
        )}
      </div>
      <figcaption className="mt-1.5 text-xs text-[var(--mute)]">
        Photos from <a className="underline" target="_blank" rel="noopener" href={photos?.[at] ? `https://commons.wikimedia.org/wiki/${encodeURIComponent(photos[at].file)}` : "https://commons.wikimedia.org"}>Wikimedia Commons</a>, where each photo&apos;s author and licence are listed.
      </figcaption>
      <AnimatePresence>{open != null && photos && <Viewer photos={photos} start={open} name={name} onClose={(last) => { setOpen(null); go(last, "instant"); }} />}</AnimatePresence>
    </figure>
  );
}

function Viewer({ photos, start, name, onClose: close }: { photos: Photo[]; start: number; name: string; onClose: (last: number) => void }) {
  const [i, setI] = useState(start);
  const onClose = useCallback(() => close(i), [close, i]);
  // A drag that ends on the backdrop (mid-transition, no photo under the pointer) must not count as a click to close
  const dragged = useRef(0);
  const step = useCallback((d: number) => setI((x) => (x + d + photos.length) % photos.length), [photos.length]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [onClose, step]);
  const p = photos[i];
  return (
    <motion.div role="dialog" aria-modal="true" aria-label={`Photos of ${name}`} onClick={() => { if (Date.now() - dragged.current > 400) onClose(); }}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0d1514]/94 p-4 backdrop-blur-sm">
      <AnimatePresence mode="wait">
        <motion.img key={p.file} src={p.large} alt={p.caption || name} onClick={(e) => e.stopPropagation()}
          drag={photos.length > 1 ? "x" : false} dragConstraints={{ left: 0, right: 0 }} dragElastic={0.6}
          onDragStart={() => { dragged.current = Date.now(); }}
          onDragEnd={(_, info) => { dragged.current = Date.now(); if (Math.abs(info.offset.x) > 60) step(info.offset.x < 0 ? 1 : -1); }}
          initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}
          className="max-h-[82vh] max-w-full touch-pan-y rounded-xl object-contain shadow-2xl" draggable={false} />
      </AnimatePresence>
      <p className="absolute inset-x-4 bottom-4 text-center text-sm text-white/80">
        {i + 1} / {photos.length}{p.caption ? ` · ${p.caption}` : ""} ·{" "}
        <a onClick={(e) => e.stopPropagation()} className="underline" target="_blank" rel="noopener" href={`https://commons.wikimedia.org/wiki/${encodeURIComponent(p.file)}`}>Author and licence</a>
      </p>
      <button onClick={onClose} aria-label="Close" className="gal-arrow right-4 top-4" style={{ transform: "none" }}>×</button>
      {photos.length > 1 && (
        <>
          <button onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Previous photo" className="gal-arrow left-4 max-sm:hidden">‹</button>
          <button onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Next photo" className="gal-arrow right-4 max-sm:hidden">›</button>
        </>
      )}
    </motion.div>
  );
}
