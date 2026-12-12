"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import * as maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import type { Place } from "@/data/types";
import type { HomeCity, LandmarkModel } from "@/lib/home";
import { dioramaStyle } from "@/components/map/style";
import { LandmarkLayer } from "@/components/map/landmarkLayer";

maplibregl.setWorkerUrl("/maplibre/maplibre-gl-worker.mjs");

const INDIA = { center: [80.5, 22.6] as [number, number], zoom: 3.7 };
/** How long the camera lingers on each city, turning slowly, before flying on. */
const HOLD = 4200;

/**
 * The home page's flying tour: a real 3D map that flies from city to city across India,
 * tilting in over each one so its landmark models rise up. Starts only when it is on screen.
 */
export default function FlyMap({ cities, models }: { cities: HomeCity[]; models: LandmarkModel[] }) {
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<maplibregl.Map | null>(null);
  const [i, setI] = useState(-1);
  // Rendered only in the browser, so the motion setting can be read straight away
  const [playing, setPlaying] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [onScreen, setOnScreen] = useState(false);
  const [seen, setSeen] = useState(false);
  const [ready, setReady] = useState(false);
  // True once the visitor has dragged, zoomed or picked a city: the tour stops and the map is theirs
  const [exploring, setExploring] = useState(false);
  const playRef = useRef(playing);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [tiles, setTiles] = useState(false);
  const [arrived, setArrived] = useState(-1);
  // The city whose flight the visitor cut short, so its card stays hidden
  const [lost, setLost] = useState(-2);
  const iRef = useRef(-1), arrivedRef = useRef(-1), cut = useRef(false);
  const city = i >= 0 && lost !== i ? cities[i] : null;

  // Build the map once the section comes near the screen, and keep it
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { setOnScreen(e.isIntersecting); if (e.isIntersecting) setSeen(true); }, { rootMargin: "200px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!seen || map.current || !box.current) return;
    const narrow = window.innerWidth < 700;
    const style = dioramaStyle(models as unknown as Place[]);
    // Borders, so India reads as India when zoomed out
    style.layers.splice(style.layers.findIndex((l) => l.id === "water") + 1, 0,
      { id: "border", type: "line", source: "omt", "source-layer": "boundary", filter: ["all", ["<=", ["get", "admin_level"], 4], ["!=", ["get", "maritime"], 1]],
        paint: { "line-color": ["match", ["get", "admin_level"], 2, "#c23a1e", "#d9a066"], "line-width": ["match", ["get", "admin_level"], 2, 1.6, 0.8], "line-dasharray": [3, 2] } });
    const m = new maplibregl.Map({
      container: box.current,
      style,
      center: INDIA.center,
      zoom: narrow ? INDIA.zoom - 0.6 : INDIA.zoom,
      pitch: 25,
      // Visitors can explore it, but page scrolling still wins: zoom needs Ctrl + scroll, and two fingers on phones
      cooperativeGestures: true,
      minZoom: 3,
      maxPitch: 75,
      pixelRatio: Math.min(window.devicePixelRatio || 1, 2),
      attributionControl: { compact: true, customAttribution: '<a href="https://openfreemap.org" target="_blank">OpenFreeMap</a> © <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a>' },
    });
    map.current = m;
    m.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), "top-right");
    // The tour can start as soon as the style is in; tiles may take a while on a slow connection
    m.once("style.load", () => {
      m.addLayer(new LandmarkLayer(models as unknown as Place[]));
      setReady(true);
    });
    m.once("load", () => setTiles(true));
    // Any move the visitor makes takes over from the tour
    const takeOver = (e: { originalEvent?: unknown }) => {
      if (!e.originalEvent) return;
      playRef.current = false; setPlaying(false); setExploring(true); clearTimeout(timer.current);
      // Stopped partway through a flight: the card should not name a city the camera never reached
      if (arrivedRef.current !== iRef.current) { cut.current = true; setLost(iRef.current); }
    };
    for (const ev of ["dragstart", "zoomstart", "rotatestart", "pitchstart"] as const) m.on(ev, takeOver);
    // Big labelled dots for every city: a click flies there; the card then opens the city
    cities.forEach((c, n) => {
      const el = document.createElement("button");
      el.type = "button";
      el.className = "fly-dot";
      el.setAttribute("aria-label", `Fly to ${c.name}`);
      el.style.setProperty("--c", c.color);
      el.style.setProperty("--d", `${n * 40}ms`);
      el.innerHTML = `<span class="fly-dot-pip"></span><span class="fly-dot-name">${c.name}</span>`;
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        playRef.current = false; setPlaying(false); setExploring(true); clearTimeout(timer.current);
        // Cities that sit on top of each other when zoomed out: zoom in on the group first so each can be picked
        const at = m.project(c.center);
        const near = cities.filter((o) => { const p = m.project(o.center); return Math.hypot(p.x - at.x, p.y - at.y) < 30; });
        if (near.length > 1 && m.getZoom() < 7) {
          const b = near.reduce((bb, o) => bb.extend(o.center), new maplibregl.LngLatBounds(near[0].center, near[0].center));
          if (arrivedRef.current !== iRef.current) { cut.current = true; setLost(iRef.current); }
          m.fitBounds(b, { padding: window.innerWidth < 700 ? { top: 70, bottom: 70, left: 40, right: 100 } : { top: 140, bottom: 140, left: 140, right: 200 }, maxZoom: 8.2, pitch: 30, bearing: 0, duration: 1800 });
          return;
        }
        setLost(-1);
        setI(n);
      });
      new maplibregl.Marker({ element: el, anchor: "left", offset: [-9, 0] }).setLngLat(c.center).addTo(m);
    });
    const zoomClass = () => { const z = m.getZoom(); box.current?.classList.toggle("fly-close", z > 8.5); box.current?.classList.toggle("fly-far", z < 5); };
    zoomClass();
    m.on("zoom", zoomClass);
    return () => { m.remove(); map.current = null; };
  }, [seen, cities, models]);

  const next = () => setI((n) => (n + 1) % cities.length);

  // Fly to the chosen city (or back out over India), turn slowly, and move on while the tour plays
  useEffect(() => {
    const m = map.current;
    if (!m || !ready) return;
    let stop = false;
    iRef.current = i;
    cut.current = false;
    const narrow = window.innerWidth < 700;
    if (i < 0) m.flyTo({ center: INDIA.center, zoom: narrow ? INDIA.zoom - 0.6 : INDIA.zoom, pitch: 25, bearing: 0, duration: 3200, essential: true });
    else {
      const c = cities[i];
      m.flyTo({ center: c.center, zoom: Math.min(c.zoom, 14.6) - 0.3, pitch: 62, bearing: c.bearing - 25, duration: 5200, curve: 1.7, essential: true });
    }
    m.once("moveend", () => {
      if (stop || cut.current) return;
      // A drag can end the flight before the drag itself is reported, so only count it as arrived when the camera got there
      const target = i < 0 ? INDIA.center : cities[i].center;
      const c0 = m.getCenter();
      if (Math.hypot(c0.lng - target[0], c0.lat - target[1]) > 0.03) { cut.current = true; setLost(i); return; }
      arrivedRef.current = i;
      setArrived(i);
      if (!playRef.current || i < 0) return;
      m.easeTo({ bearing: cities[i].bearing + 15, duration: HOLD, easing: (t) => t });
      timer.current = setTimeout(next, HOLD);
    });
    return () => { stop = true; clearTimeout(timer.current); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, ready, cities]);

  // Pause when off screen or paused; resume moves straight on to the next city
  useEffect(() => {
    const on = playing && onScreen;
    playRef.current = on;
    if (!on) { clearTimeout(timer.current); return; }
    if (ready) { timer.current = setTimeout(next, 800); return () => clearTimeout(timer.current); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, onScreen, ready]);

  const backToIndia = () => { playRef.current = false; setPlaying(false); setLost(-2); setI(-1); };
  const go = (d: number) => { setLost(-1); setI((n) => (Math.max(n, d < 0 ? 0 : -1) + d + cities.length) % cities.length); };

  return (
    <section id="fly" aria-label="Fly across India" className="relative scroll-mt-0 isolate overflow-hidden bg-[#0c3a42] text-white">
      <div ref={box} style={{ position: "relative" }} className="fly-map h-[min(92svh,860px)] min-h-[560px] w-full bg-[#3fa9e6]" />
      {!tiles && (
        <div aria-live="polite" className="pointer-events-none absolute inset-0 grid place-items-center">
          <span className="flex items-center gap-2.5 rounded-full bg-[#0c3a42]/80 px-5 py-2.5 text-[14.5px] font-semibold text-white backdrop-blur">
            <span className="h-2.5 w-2.5 animate-ping rounded-full bg-[var(--brass-lt)]" />Loading the map…
          </span>
        </div>
      )}
      {/* Soft edges so the map melts into the page */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#0c3a42] via-[#0c3a42]/60 to-transparent" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-[#0c3a42] via-[#0c3a42]/80 to-transparent" />

      <div className="pointer-events-none absolute inset-x-0 top-0 mx-auto max-w-[1280px] px-[max(5vw,20px)] pt-10 md:pt-14">
        <p className="eyebrow !text-[var(--brass-lt)]">01 · Fly across India</p>
        <h2 className="font-display mt-3 max-w-[18ch] text-[clamp(36px,5vw,64px)] leading-[0.98] tracking-[-0.025em] [text-shadow:0_2px_24px_rgba(12,58,66,.6)]">
          {cities.length} cities, every one in <em className="text-[var(--brass-lt)]">3D</em>
        </h2>
        <p className="mt-4 inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-full bg-black/25 px-4 py-2 text-[13.5px] font-medium text-white/95 backdrop-blur">
          <span className="hidden md:inline">👆 Drag to explore</span><span aria-hidden className="hidden md:inline">·</span><span className="hidden md:inline">Ctrl + scroll to zoom</span><span className="md:hidden">👆 Two fingers to move</span><span aria-hidden>·</span><span>Tap a city to fly in</span>
        </p>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto flex max-w-[1280px] flex-wrap items-end justify-between gap-5 px-[max(5vw,20px)] pb-8 md:pb-12">
        <div className="pointer-events-auto -mx-3 min-h-[150px] max-w-[min(100%,540px)] rounded-[22px] bg-[#0c3a42]/70 px-3 py-3 backdrop-blur-sm md:mx-0 md:bg-transparent md:p-0 md:backdrop-blur-none">
          <AnimatePresence mode="wait">
            {city ? (
              <motion.div key={city.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}>
                <p className="flex items-center gap-2 text-[13px] font-semibold tracking-[.12em] text-white/85 uppercase">
                  <span className="h-2.5 w-2.5 rounded-full ring-2 ring-white/80" style={{ background: city.color }} />{arrived === i ? `Now over ${city.state}` : `Flying to ${city.name}…`}
                </p>
                <p className="font-display mt-2 text-[clamp(48px,7vw,88px)] leading-[0.9] [text-shadow:0_2px_30px_rgba(12,58,66,.7)]">{city.name}</p>
                <p className="mt-3 text-[16px] text-white/90">{city.landmark} · <span className="num">{city.food}</span> food spots · <span className="num">{city.sights}</span> sights</p>
                <Link href={`/${city.id}`} className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--brass-lt)] px-6 text-[15px] font-semibold text-[var(--ink)] transition-colors hover:bg-white">
                  Open {city.name} <span aria-hidden>→</span>
                </Link>
              </motion.div>
            ) : (
              <motion.p key="intro" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="max-w-[40ch] text-[17px] leading-[1.6] text-white/90">
                {exploring
                  ? "Look around, then tap any city dot to fly there."
                  : "Sit back for a quick tour, or take over: drag the map and tap any city to fly in and see its forts, temples and palaces rise up."}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
        <div className="pointer-events-auto flex items-center gap-2">
          {!playing && (
            <button onClick={() => { setPlaying(true); setExploring(false); }} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-5 text-[15px] font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--brass-lt)]">
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden><path d="M8 5l11 7-11 7z" fill="currentColor" /></svg>Resume tour
            </button>
          )}
          <CtrlButton label="Back to all of India" onClick={backToIndia}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18" /></CtrlButton>
          <CtrlButton label="Previous city" onClick={() => go(-1)}><path d="M15 5l-7 7 7 7" /></CtrlButton>
          {playing && <CtrlButton label="Pause tour" onClick={() => setPlaying(false)}><path d="M9 5v14M15 5v14" /></CtrlButton>}
          <CtrlButton label="Next city" onClick={() => go(1)}><path d="M9 5l7 7-7 7" /></CtrlButton>
        </div>
      </div>
    </section>
  );
}

function CtrlButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button onClick={onClick} aria-label={label} title={label}
      className="grid h-12 w-12 place-items-center rounded-full bg-white/15 text-white ring-1 ring-white/30 backdrop-blur transition-colors hover:bg-white hover:text-[var(--ink)]">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{children}</svg>
    </button>
  );
}
