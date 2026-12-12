import { CITIES } from "@/data";
import { getGuide } from "@/data/guides";
import type { Interest } from "@/data/types";
import { CITY_CARDS } from "@/data/upcoming";
import type { Silhouette } from "@/components/home/Landmarks";
import { gemIds } from "./near";

/** Everything the compare page shows about one city, small enough to send to the browser. */
export interface CompareCity {
  id: string;
  name: string;
  state: string;
  tagline: string;
  color: string;
  signature: Silhouette;
  landmark: string;
  center: [number, number];
  counts: { food: number; cafes: number; sights: number; gems: number; trails: number; dishes: number; night: number };
  /** Share of places with each interest tag, 0 to 1. */
  vibe: Record<Interest, number>;
  freeSights: number;
  /** Median street-food spend per person. */
  plate: number | null;
  climate: { hi: number[]; lo: number[]; rain: number[]; best: number[]; avoid: number[]; note: string } | null;
  costs: { stay: number[]; food: number[]; transport: number[] } | null;
  festivals: { name: string; months: number[]; when: string }[];
  dishes: { name: string; price: string; veg: boolean }[];
  areas: { name: string; vibe: string }[];
  arrive: { from: string; distance: string }[];
}

const median = (xs: number[]) => { if (!xs.length) return null; const s = [...xs].sort((a, b) => a - b); return s[Math.floor(s.length / 2)]; };

export function compareCities(): CompareCity[] {
  return CITIES.map((c) => {
    const g = getGuide(c.id);
    const k = CITY_CARDS.find((x) => x.id === c.id);
    const tags: Interest[] = ["heritage", "food", "museums", "nature", "spiritual"];
    const vibe = Object.fromEntries(tags.map((t) => [t, c.places.filter((p) => p.tags.includes(t)).length / Math.max(1, c.places.length)])) as Record<Interest, number>;
    const street = c.places.filter((p) => p.kind === "food" && p.style !== "cafe" && p.cost != null).map((p) => p.cost!);
    return {
      id: c.id, name: c.name, state: c.state, tagline: c.tagline,
      color: k?.color ?? c.accent, signature: k?.signature ?? "temple", landmark: k?.landmark ?? "", center: c.center,
      counts: {
        food: c.places.filter((p) => p.kind === "food" && p.style !== "cafe").length,
        cafes: c.places.filter((p) => p.style === "cafe").length,
        sights: c.places.filter((p) => p.kind === "sight").length,
        gems: gemIds(c).size,
        trails: g?.trails.length ?? 0,
        dishes: g?.dishes.length ?? 0,
        night: (g?.night.lit.length ?? 0) + (g?.night.late.length ?? 0) + (g?.night.spots?.length ?? 0),
      },
      vibe,
      freeSights: c.places.filter((p) => p.kind === "sight" && p.cost === 0).length,
      plate: median(street),
      climate: g?.climate ? { hi: g.climate.hi, lo: g.climate.lo, rain: g.climate.rain, best: g.climate.best, avoid: g.climate.avoid, note: g.climate.note } : null,
      costs: g?.costs ? { stay: g.costs.stay, food: g.costs.food, transport: g.costs.transport } : null,
      festivals: (g?.festivals ?? []).map((f) => ({ name: f.name, months: f.months, when: f.when })),
      dishes: (g?.dishes ?? []).slice(0, 4).map((d) => ({ name: d.name, price: d.price, veg: d.veg })),
      areas: (g?.areas ?? []).slice(0, 3).map((a) => ({ name: a.name, vibe: a.vibe })),
      arrive: (g?.getting?.arrive ?? []).slice(0, 3).map((a) => ({ from: a.from, distance: a.distance })),
    };
  });
}
