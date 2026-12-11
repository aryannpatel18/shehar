"use client";

import { useEffect, useRef } from "react";
import * as maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import type { City, Place } from "@/data/types";
import type { Plan } from "@/lib/planner";
import { dioramaStyle } from "./style";
import { LandmarkLayer } from "./landmarkLayer";

// MapLibre's worker is served from public/ (copied there by scripts/copy-maplibre-worker.mjs)
maplibregl.setWorkerUrl("/maplibre/maplibre-gl-worker.mjs");

const ICON = {
  food: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M7 3v8M4 3v5a3 3 0 0 0 6 0V3M7 11v10M17 3c-2 2-3 5-3 8h3v10"/></svg>',
  cafe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM16 10h1.5a2.5 2.5 0 0 1 0 5H16M8 3c-1 1.5 1 2 0 4M12 3c-1 1.5 1 2 0 4"/></svg>',
  sight: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c-1 2-4 3-4 7h8c0-4-3-5-4-7zM5 10h14v2H5zM6 13h2v7H6zm5 0h2v7h-2zm5 0h2v7h-2zM4 21h16v1H4z"/></svg>',
};
const icon = (p: Place) => (p.style === "cafe" ? ICON.cafe : ICON[p.kind]);

export interface CityMapProps {
  city: City;
  selected: string | null;
  /** Ids of the places that match the current filters; null when nothing is filtered. */
  visible: Set<string> | null;
  plan: Plan | null;
  planDay: number;
  onSelect: (id: string) => void;
  /** Place whose card the pointer is over: its pin lifts. */
  hovered?: string | null;
  /** Screen space covered by panels, so the camera centres on the open part of the map. */
  inset?: { left?: number; bottom?: number };
  /** Flat 2D or tilted 3D view. */
  mode?: "3d" | "2d";
  /** Bump to fly back to the city overview. */
  recenter?: number;
}

export default function CityMap({ city, selected, visible, plan, planDay, onSelect, hovered = null, inset, mode = "3d", recenter = 0 }: CityMapProps) {
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<maplibregl.Map | null>(null);
  const markers = useRef(new Map<string, { m: maplibregl.Marker; el: HTMLElement; p: Place }>());
  const declutterRef = useRef<() => void>(() => {});
  const layer = useRef<LandmarkLayer | null>(null);
  const ready = useRef(false);
  const left = inset?.left ?? 0, bottom = inset?.bottom ?? 0;
  const pad = useRef({ left, bottom, top: 0, right: 0 });
  const onSelectRef = useRef(onSelect);
  const modeRef = useRef(mode);
  useEffect(() => { modeRef.current = mode; }, [mode]);
  useEffect(() => { onSelectRef.current = onSelect; }, [onSelect]);

  // Create the map once per city
  useEffect(() => {
    if (!box.current) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const m = new maplibregl.Map({
      container: box.current,
      style: dioramaStyle(city.places, { hills: !!city.hills }),
      center: city.center,
      // Start at the final zoom so only one set of tiles loads; the intro only tilts and turns the camera
      zoom: city.zoom,
      pitch: reduce ? 55 : 20,
      bearing: reduce ? city.bearing ?? 0 : (city.bearing ?? 0) - 35,
      maxPitch: 75,
      pixelRatio: Math.min(window.devicePixelRatio || 1, 2),
      fadeDuration: 150,
      attributionControl: { compact: true, customAttribution: '<a href="https://openfreemap.org" target="_blank">OpenFreeMap</a> © <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a>' },
    });
    map.current = m;
    m.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), "bottom-right");
    m.on("load", () => {
      ready.current = true;
      const l = new LandmarkLayer(city.places);
      layer.current = l;
      m.addLayer(l);
      m.addSource("route", { type: "geojson", data: { type: "FeatureCollection", features: [] }, lineMetrics: true });
      m.addLayer({ id: "route-shadow", type: "line", source: "route", layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": "#000", "line-opacity": 0.15, "line-width": 10, "line-translate": [3, 4] } });
      m.addLayer({ id: "route", type: "line", source: "route", layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-width": 5, "line-gradient": ["interpolate", ["linear"], ["line-progress"], 0, "#3a2fb8", 1, "#d9462b"] } });
      // Intro: tilt into 3D and turn, without changing zoom (no extra tile loads)
      if (!reduce) m.easeTo({ pitch: 58, bearing: city.bearing ?? 0, duration: 2200, easing: (t) => 1 - Math.pow(1 - t, 3), essential: true });
      // 3D terrain only for hilly cities, and only once the flat map has drawn, so it never delays first paint
      if (city.hills) m.once("idle", () => m.setTerrain({ source: "dem", exaggeration: 1.3 }));
    });

    city.places.filter((p) => !p.dayTrip).forEach((p, i) => {
      const el = document.createElement("button");
      el.className = `pin pin-${p.kind}${p.style === "cafe" ? " pin-cafe" : ""}`;
      el.setAttribute("aria-label", p.name);
      el.innerHTML = `<span class="pin-label">${escapeHtml(p.name)}</span><span class="pin-head">${icon(p)}</span><span class="pin-stick"></span>`;
      el.style.setProperty("--d", `${reduce ? 0 : 1600 + i * 60}ms`);
      el.addEventListener("click", (e) => { e.stopPropagation(); onSelectRef.current(p.id); });
      // Keep pin presses away from the map's drag handlers, whose inertia would cancel the fly-to
      for (const ev of ["mousedown", "pointerdown", "touchstart"]) el.addEventListener(ev, (e) => e.stopPropagation());
      const mk = new maplibregl.Marker({ element: el, anchor: "bottom" }).setLngLat([p.ll[1], p.ll[0]]).addTo(m);
      markers.current.set(p.id, { m: mk, el, p });
    });

    // Declutter: where pins overlap on screen, keep the first-listed (or selected) one full size
    // and shrink the rest to small dots until you zoom in.
    let raf = 0;
    const declutter = () => {
      raf = 0;
      const kept: { x: number; y: number }[] = [];
      const list = [...markers.current.values()].sort((a, b) => rank(a.el) - rank(b.el));
      for (const { el, p } of list) {
        const pt = m.project([p.ll[1], p.ll[0]]);
        const clash = !el.classList.contains("is-selected") && kept.some((k) => Math.abs(k.x - pt.x) < 34 && Math.abs(k.y - pt.y) < 40);
        el.classList.toggle("is-packed", clash);
        if (!clash) kept.push(pt);
      }
    };
    const rank = (el: HTMLElement) => (el.classList.contains("is-selected") ? -2 : el.classList.contains("is-num") ? -1 : el.classList.contains("is-dim") ? 1 : 0);
    const queue = () => { if (!raf) raf = requestAnimationFrame(declutter); };
    m.on("move", queue);
    m.on("load", queue);
    declutterRef.current = queue;

    const ms = markers.current;
    return () => { cancelAnimationFrame(raf); declutterRef.current = () => {}; ms.clear(); m.remove(); map.current = null; layer.current = null; ready.current = false; };
  }, [city]);

  // Selection, filter and plan numbering on the pins
  useEffect(() => {
    const day = plan?.days[planDay];
    const nums = new Map<string, number>();
    day?.stops.forEach((s, i) => { if (!nums.has(s.place.id)) nums.set(s.place.id, i + 1); });
    for (const [id, { el, p }] of markers.current) {
      const n = nums.get(id);
      el.classList.toggle("is-selected", id === selected);
      el.classList.toggle("is-dim", day ? !n : !!visible && !visible.has(id));
      el.classList.toggle("is-num", !!n);
      const head = el.querySelector(".pin-head");
      if (head) head.innerHTML = n ? `<b>${n}</b>` : icon(p);
    }
    layer.current?.select(selected);
    declutterRef.current();
  }, [selected, visible, plan, planDay]);

  // Fly to a selected place
  useEffect(() => {
    const m = map.current;
    const p = city.places.find((x) => x.id === selected);
    if (!m || !p || p.dayTrip) return;
    const go = () => {
      m.stop(); // end the intro or any running camera move first
      m.flyTo({ center: [p.ll[1], p.ll[0]], padding: pad.current, zoom: Math.max(m.getZoom(), 16), pitch: modeRef.current === "2d" ? 0 : p.view?.pitch ?? 62, bearing: modeRef.current === "2d" ? 0 : p.view?.bearing ?? m.getBearing() + 25, duration: 1800, essential: true });
    };
    // isStyleLoaded() stays false while tiles stream in, and "load" has already fired by then,
    // so track the load ourselves. Run on the next frame, after the click has left the map's handlers.
    let raf = 0;
    const later = () => { raf = requestAnimationFrame(go); };
    if (ready.current) later(); else m.once("load", later);
    return () => { cancelAnimationFrame(raf); m.off("load", later); };
  }, [selected, city]);

  // Draw the route of the current plan day and frame it
  useEffect(() => {
    const m = map.current;
    if (!m) return;
    const draw = () => {
      const src = m.getSource("route") as maplibregl.GeoJSONSource | undefined;
      if (!src) return;
      const day = plan?.days[planDay];
      const coords = day ? day.stops.filter((s) => !s.place.dayTrip).map((s) => [s.place.ll[1], s.place.ll[0]] as [number, number]) : [];
      src.setData({ type: "FeatureCollection", features: coords.length > 1 ? [{ type: "Feature", properties: {}, geometry: { type: "LineString", coordinates: curve(coords) } }] : [] });
      if (coords.length) {
        const b = coords.reduce((bb, c) => bb.extend(c), new maplibregl.LngLatBounds(coords[0], coords[0]));
        m.fitBounds(b, { padding: 70, pitch: modeRef.current === "2d" ? 0 : 55, duration: 1600, maxZoom: 15.5 });
      }
    };
    if (ready.current) draw(); else m.once("load", draw);
  }, [plan, planDay]);

  // Lift the pin of the card under the pointer
  useEffect(() => {
    for (const [id, { el }] of markers.current) el.classList.toggle("is-hover", id === hovered);
  }, [hovered]);

  // Keep the camera centred on the part of the map no panel covers
  useEffect(() => {
    pad.current = { left, bottom, top: 0, right: 0 };
    const m = map.current;
    if (!m) return;
    const apply = () => m.easeTo({ padding: pad.current, duration: 450 });
    // Easing during a fly-to would cancel it: apply the new padding once the camera stops
    if (m.isMoving()) { m.once("moveend", apply); return () => { m.off("moveend", apply); }; }
    apply();
  }, [left, bottom]);

  // 2D / 3D switch
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const m = map.current;
    if (!m) return;
    m.easeTo(mode === "2d" ? { pitch: 0, bearing: 0, duration: 900 } : { pitch: 58, bearing: city.bearing ?? 0, duration: 900 });
  }, [mode, city]);

  // Back to the city overview
  useEffect(() => {
    if (!recenter) return;
    map.current?.flyTo({ center: city.center, zoom: city.zoom, pitch: mode === "2d" ? 0 : 58, bearing: mode === "2d" ? 0 : city.bearing ?? 0, duration: 1600, essential: true });
    // only on a new request
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [recenter]);

  // Inline style: maplibre-gl.css sets position on the container, which would override a Tailwind class
  return <div ref={box} style={{ position: "absolute", inset: 0 }} />;
}

/** Soft arcs between stops so the route reads as a journey, not a straight-line graph. */
function curve(pts: [number, number][]): [number, number][] {
  const out: [number, number][] = [pts[0]];
  for (let i = 1; i < pts.length; i++) {
    const [ax, ay] = pts[i - 1], [bx, by] = pts[i];
    const mx = (ax + bx) / 2 - (by - ay) * 0.2, my = (ay + by) / 2 + (bx - ax) * 0.2;
    for (let t = 0.1; t <= 1.0001; t += 0.1) {
      const u = 1 - t;
      out.push([u * u * ax + 2 * u * t * mx + t * t * bx, u * u * ay + 2 * u * t * my + t * t * by]);
    }
  }
  return out;
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}
