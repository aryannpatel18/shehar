"use client";

import { useEffect, useRef, useState } from "react";
import * as maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import type { Place } from "@/data/types";
import type { PlanCity } from "@/lib/planData";
import type { TripDay } from "@/lib/trip";
import { dioramaStyle } from "@/components/map/style";

maplibregl.setWorkerUrl("/maplibre/maplibre-gl-worker.mjs");

type GJ = GeoJSON.FeatureCollection<GeoJSON.LineString>;
const empty: GJ = { type: "FeatureCollection", features: [] };

/**
 * The planner's map. With a day picked it shows that day's stops as numbered pins joined in visiting order;
 * with no day picked it shows the whole route across India, one dot per city.
 */
export default function PlanMap({ cities, days, day, hover, onDay, onStop }: {
  cities: PlanCity[];
  days: TripDay[];
  /** Day index, or null for the whole trip. */
  day: number | null;
  hover?: string | null;
  onDay: (i: number) => void;
  onStop?: (id: string) => void;
}) {
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<maplibregl.Map | null>(null);
  const markers = useRef<maplibregl.Marker[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!box.current || map.current) return;
    const m = new maplibregl.Map({
      container: box.current,
      style: dioramaStyle([]),
      center: [78.9, 22.5],
      zoom: 3.6,
      pitch: 0,
      maxPitch: 70,
      pixelRatio: Math.min(window.devicePixelRatio || 1, 2),
      fadeDuration: 150,
      attributionControl: { compact: true, customAttribution: '<a href="https://openfreemap.org" target="_blank">OpenFreeMap</a> © <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a>' },
    });
    m.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), "bottom-right");
    m.on("load", () => {
      m.addSource("route", { type: "geojson", data: empty });
      m.addLayer({ id: "route-case", type: "line", source: "route", layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": "#ffffff", "line-width": 8, "line-opacity": 0.9 } });
      m.addLayer({ id: "route", type: "line", source: "route", layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": "#3a2fb8", "line-width": 4, "line-dasharray": [1.6, 1.2] } });
      setReady(true);
    });
    map.current = m;
    return () => { m.remove(); map.current = null; };
  }, []);

  useEffect(() => {
    const m = map.current;
    if (!m) return;
    markers.current.forEach((x) => x.remove());
    markers.current = [];
    const byId = (id: string) => cities.find((c) => c.id === id);
    const pts: [number, number][] = [];
    if (day == null) {
      // Whole trip: one dot per city stop on the route, numbered in order
      const legs: { c: PlanCity; first: number }[] = [];
      days.forEach((d, i) => { const c = byId(d.city); if (c && legs.at(-1)?.c.id !== c.id) legs.push({ c, first: i }); });
      legs.forEach(({ c, first }, n) => {
        pts.push(c.center);
        const el = document.createElement("button");
        el.className = "fly-dot";
        el.style.setProperty("--c", c.color);
        el.style.setProperty("--d", `${n * 80}ms`);
        el.innerHTML = `<span class="fly-dot-pip"></span><span class="fly-dot-name" style="display:block">${n + 1}. ${c.name}</span>`;
        el.onclick = () => onDay(first);
        markers.current.push(new maplibregl.Marker({ element: el, anchor: "left" }).setLngLat(c.center).addTo(m));
      });
    } else {
      const d = days[day];
      const c = d && byId(d.city);
      if (c) {
        const places = d.stops.map((id) => c.places.find((p) => p.id === id)).filter((p): p is Place => !!p);
        places.forEach((p, n) => {
          pts.push([p.ll[1], p.ll[0]]);
          const el = document.createElement("button");
          el.className = `pin is-num pin-${p.kind === "food" ? "food" : "sight"}${hover === p.id ? " is-hover" : ""}`;
          el.style.setProperty("--d", `${n * 60}ms`);
          el.setAttribute("aria-label", `${n + 1}. ${p.name}`);
          const head = document.createElement("span"); head.className = "pin-head";
          head.style.background = p.kind === "food" ? "var(--food)" : "var(--sight)";
          head.style.color = p.kind === "food" ? "#fff" : "#3a2600";
          const b = document.createElement("b"); b.textContent = String(n + 1); head.appendChild(b);
          const stick = document.createElement("span"); stick.className = "pin-stick";
          const label = document.createElement("span"); label.className = "pin-label"; label.textContent = p.name;
          el.append(label, head, stick);
          el.onclick = () => onStop?.(p.id);
          markers.current.push(new maplibregl.Marker({ element: el, anchor: "bottom" }).setLngLat([p.ll[1], p.ll[0]]).addTo(m));
        });
        if (!places.length) pts.push(c.center);
      }
    }
    // The route line needs the style; pins and the camera do not, so they show even while tiles load
    if (ready) (m.getSource("route") as maplibregl.GeoJSONSource).setData(pts.length > 1 ? { type: "FeatureCollection", features: [{ type: "Feature", properties: {}, geometry: { type: "LineString", coordinates: pts } }] } : empty);
    const narrow = window.innerWidth < 768;
    const pad = narrow ? { top: 140, bottom: 120, left: 50, right: 50 } : { top: 90, bottom: 80, left: 80, right: 80 };
    if (pts.length === 1) m.flyTo({ center: pts[0], zoom: day == null ? 6 : 13, pitch: day == null ? 0 : 45, duration: 1200 });
    else if (pts.length) {
      const b = pts.reduce((bb, p) => bb.extend(p), new maplibregl.LngLatBounds(pts[0], pts[0]));
      m.fitBounds(b, { padding: pad, pitch: day == null ? 0 : 45, maxZoom: day == null ? 7 : 15.5, duration: 1200 });
    }
    // Only the data matters here; hover is handled below without moving the camera
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, cities, days, day]);

  useEffect(() => {
    markers.current.forEach((mk) => {
      const el = mk.getElement();
      const label = el.getAttribute("aria-label") ?? "";
      const id = day != null ? days[day]?.stops[Number(label.split(".")[0]) - 1] : null;
      el.classList.toggle("is-hover", !!hover && id === hover);
    });
  }, [hover, day, days]);

  return <div ref={box} className="h-full w-full" />;
}
