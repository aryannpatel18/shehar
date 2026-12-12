import { CITIES } from "@/data";
import { getGuide } from "@/data/guides";
import type { City, Place } from "@/data/types";
import { km, travelMinutes, WALK_KM } from "./geo";
import { openingHours } from "./planner";

/** Open right now, closed, or null when the hours text doesn't say. */
export function openNow(p: Place, at = new Date()): boolean | null {
  if (p.closed.includes(at.getDay())) return false;
  const { opens, closes } = openingHours(p);
  if (opens == null && closes == null) return null;
  const now = at.getHours() * 60 + at.getMinutes();
  return (opens == null || now >= opens) && (closes == null || now < closes);
}

/** The Shehar city nearest to a point, measured to its closest in-town place. */
export function nearestCity(ll: [number, number]): { city: City; km: number } {
  let best = { city: CITIES[0], km: Infinity };
  for (const c of CITIES) {
    for (const p of c.places) {
      if (p.dayTrip) continue;
      const d = km(ll, p.ll);
      if (d < best.km) best = { city: c, km: d };
    }
  }
  return best;
}

export const gemIds = (city: City) => new Set([...(getGuide(city.id)?.gems ?? []), ...city.places.filter((p) => p.label === "Hidden gem").map((p) => p.id)]);

/** "450 m · 6 min walk" or "3.2 km · 18 min by auto". */
export function howFar(a: [number, number], b: [number, number]) {
  const d = km(a, b);
  const mins = travelMinutes(a, b);
  const dist = d < 1 ? `${Math.max(50, Math.round((d * 1000) / 50) * 50)} m` : `${d < 10 ? d.toFixed(1) : Math.round(d)} km`;
  return { km: d, text: `${dist} · ${mins} min ${d <= WALK_KM ? "walk" : "by auto"}`, walk: d <= WALK_KM };
}
