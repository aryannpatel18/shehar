import type { City, Place } from "@/data/types";
import type { Trail } from "@/data/guides";
import { km } from "./geo";

export interface ResolvedStop { key: string; name: string; ll: [number, number]; note: string; place?: Place; by?: "walk" | "ride" }
export interface Leg { km: number; minutes: number; mode: "walk" | "ride" }

/** Hops longer than this (straight line, km) are by auto or cab, not on foot. */
const WALK_LIMIT = 1.6;

/** Walking: about 4.5 km/h along lanes that wind 1.3x the straight line. Longer hops: auto or cab. */
export function leg(a: [number, number], b: [number, number], by?: "walk" | "ride"): Leg {
  const d = km(a, b);
  if (by === "walk" || (!by && d <= WALK_LIMIT)) return { km: d * 1.3, minutes: Math.max(2, Math.round(((d * 1.3) / 4.5) * 60)), mode: "walk" };
  return { km: d * 1.3, minutes: Math.round(8 + Math.min(d, 8) * 3.5 + Math.max(0, d - 8) * 1.6), mode: "ride" };
}

export function resolveTrail(city: City, t: Trail) {
  const stops: ResolvedStop[] = t.stops.flatMap((s, i) => {
    const place = s.place ? city.places.find((p) => p.id === s.place) : undefined;
    const ll = place?.ll ?? s.ll;
    if (!ll) return [];
    return [{ key: `${i}-${s.place ?? s.name}`, name: place?.name ?? s.name ?? "", ll, note: s.note, place, by: s.by }];
  });
  const legs = stops.slice(1).map((s, i) => leg(stops[i].ll, s.ll, s.by));
  const walkKm = legs.filter((l) => l.mode === "walk").reduce((a, l) => a + l.km, 0);
  const moving = legs.reduce((a, l) => a + l.minutes, 0);
  const visiting = stops.reduce((a, s) => a + Math.min(s.place?.minutes ?? 20, s.place?.kind === "food" ? 25 : 90), 0);
  return { stops, legs, walkKm, moving, total: moving + visiting, rides: legs.some((l) => l.mode === "ride") };
}

export const durationText = (min: number) => (min < 60 ? `${min} min` : `${Math.floor(min / 60)} h${min % 60 >= 10 ? ` ${Math.round(min % 60 / 5) * 5} min` : ""}`);

/** Trail colours: food coral, heritage gold-brown, sunset magenta to orange. */
export const TRAIL_STYLE = {
  food: { label: "Food walk", from: "#f06a4a", to: "#c23a1e", ink: "#b4321a", tint: "#fff1ec" },
  heritage: { label: "Heritage walk", from: "#e8a317", to: "#9a5b00", ink: "#7a4b00", tint: "#fff7e2" },
  nature: { label: "Nature trail", from: "#38b26b", to: "#137a5c", ink: "#11643f", tint: "#eaf8ef" },
  sunset: { label: "Sunset & evening", from: "#d6336c", to: "#f08c00", ink: "#a61e4d", tint: "#fff0f4" },
} as const;
