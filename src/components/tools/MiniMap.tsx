"use client";

import { useEffect, useRef } from "react";
import * as maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { dioramaStyle } from "../map/style";

maplibregl.setWorkerUrl("/maplibre/maplibre-gl-worker.mjs");

export interface MiniPoint { id: string; ll: [number, number]; color: string; label: string; num?: number }

/**
 * A small map for the tool pages: numbered or plain dots, an optional "you are here" dot,
 * and an optional line joining the points in order (a food crawl). Frames everything it shows.
 */
export default function MiniMap({ points, me, route = false, onPick, className = "", maxZoom = 16 }: {
  points: MiniPoint[]; me?: [number, number] | null; route?: boolean; onPick?: (id: string) => void; className?: string; maxZoom?: number;
}) {
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<maplibregl.Map | null>(null);
  const marks = useRef<maplibregl.Marker[]>([]);
  const pick = useRef(onPick);
  const ready = useRef(false);
  const pending = useRef<(() => void) | null>(null);
  useEffect(() => { pick.current = onPick; }, [onPick]);

  useEffect(() => {
    if (!box.current) return;
    const m = new maplibregl.Map({
      container: box.current, style: dioramaStyle([]), center: [78.9, 22.5], zoom: 4, pitch: 35, maxPitch: 60,
      pixelRatio: Math.min(window.devicePixelRatio || 1, 2), cooperativeGestures: true,
      attributionControl: { compact: true, customAttribution: '<a href="https://openfreemap.org" target="_blank">OpenFreeMap</a> © <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a>' },
    });
    m.addControl(new maplibregl.NavigationControl({ showCompass: false }), "bottom-right");
    m.on("load", () => {
      m.addSource("line", { type: "geojson", data: { type: "FeatureCollection", features: [] } });
      m.addLayer({ id: "line-case", type: "line", source: "line", layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": "#fff", "line-width": 8 } });
      m.addLayer({ id: "line", type: "line", source: "line", layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": "#d9462b", "line-width": 4, "line-dasharray": [1.4, 1.2] } });
      ready.current = true;
      pending.current?.();
      pending.current = null;
    });
    map.current = m;
    // The box can change size after the map is made (layout settling, phone rotation)
    const ro = new ResizeObserver(() => m.resize());
    ro.observe(box.current);
    return () => { ro.disconnect(); m.remove(); map.current = null; ready.current = false; };
  }, []);

  useEffect(() => {
    const m = map.current;
    if (!m) return;
    marks.current.forEach((x) => x.remove());
    marks.current = [];
    for (const p of points) {
      const el = document.createElement("button");
      el.className = "mini-pin";
      el.style.setProperty("--c", p.color);
      el.setAttribute("aria-label", p.label);
      el.title = p.label;
      el.innerHTML = p.num != null ? `<b>${p.num}</b>` : "";
      el.addEventListener("click", (e) => { e.stopPropagation(); pick.current?.(p.id); });
      marks.current.push(new maplibregl.Marker({ element: el }).setLngLat([p.ll[1], p.ll[0]]).addTo(m));
    }
    if (me) {
      const el = document.createElement("div");
      el.className = "me-dot";
      el.setAttribute("aria-label", "You are here");
      marks.current.push(new maplibregl.Marker({ element: el }).setLngLat([me[1], me[0]]).addTo(m));
    }
    const all = [...points.map((p) => p.ll), ...(me ? [me] : [])];
    const draw = () => {
      const src = m.getSource("line") as maplibregl.GeoJSONSource | undefined;
      src?.setData({ type: "FeatureCollection", features: route && points.length > 1 ? [{ type: "Feature", properties: {}, geometry: { type: "LineString", coordinates: [...(me ? [[me[1], me[0]]] : []), ...points.map((p) => [p.ll[1], p.ll[0]])] } }] : [] });
    };
    if (ready.current) draw(); else pending.current = draw;
    if (all.length) {
      const b = new maplibregl.LngLatBounds();
      all.forEach((ll) => b.extend([ll[1], ll[0]]));
      m.fitBounds(b, { padding: 56, maxZoom, duration: m.loaded() ? 900 : 0 });
    }
  }, [points, me, route, maxZoom]);

  return <div ref={box} className={`overflow-hidden ${className}`} />;
}
