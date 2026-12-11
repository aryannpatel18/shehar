import { CITIES } from "@/data";
import { getGuide, type TrailKind } from "@/data/guides";
import { CITY_CARDS, POPULAR } from "@/data/upcoming";
import type { Silhouette } from "@/components/home/Landmarks";

/**
 * Small, plain data for the home page blocks. Built on the server so the client
 * components get only what they draw, not every place list and guide.
 */

const rank = (id: string) => (POPULAR.includes(id) ? POPULAR.indexOf(id) : POPULAR.length);
const card = (id: string) => CITY_CARDS.find((c) => c.id === id);
const byPopular = [...CITIES].sort((a, b) => rank(a.id) - rank(b.id));

/** A city as the flying map, month picks and cost chart need it. */
export interface HomeCity {
  id: string;
  name: string;
  state: string;
  color: string;
  signature: Silhouette;
  landmark: string;
  /** [lng, lat] of the map centre. */
  center: [number, number];
  zoom: number;
  bearing: number;
  food: number;
  sights: number;
  /** Months that are the best time to go (0 = January). */
  best: number[];
  avoid: number[];
  hi: number[];
  lo: number[];
  festivals: { name: string; months: number[]; when: string }[];
  /** Rough spend per person per day for [backpacker, comfort, luxury], or null when the guide has none. */
  perDay: [number, number, number] | null;
  /** The same, split into stay, food and transport. */
  costs: { stay: number[]; food: number[]; transport: number[] } | null;
}

export function homeCities(): HomeCity[] {
  return byPopular.map((c) => {
    const g = getGuide(c.id);
    const k = card(c.id);
    const costs = g?.costs;
    return {
      id: c.id,
      name: c.name,
      state: c.state,
      color: k?.color ?? c.accent,
      signature: k?.signature ?? "temple",
      landmark: k?.landmark ?? "",
      center: c.center,
      zoom: c.zoom,
      bearing: c.bearing ?? 0,
      food: c.places.filter((p) => p.kind === "food").length,
      sights: c.places.filter((p) => p.kind === "sight").length,
      best: g?.climate?.best ?? [],
      avoid: g?.climate?.avoid ?? [],
      hi: g?.climate?.hi ?? [],
      lo: g?.climate?.lo ?? [],
      festivals: (g?.festivals ?? []).map((f) => ({ name: f.name, months: f.months, when: f.when })),
      costs: costs ? { stay: costs.stay, food: costs.food, transport: costs.transport } : null,
      perDay: costs ? ([0, 1, 2].map((i) => costs.stay[i] + costs.food[i] + costs.transport[i]) as [number, number, number]) : null,
    };
  });
}

export interface HomeTrail {
  key: string;
  city: { id: string; name: string; color: string };
  id: string;
  kind: TrailKind;
  title: string;
  blurb: string;
  when: string;
  stops: string[];
}

/** One trail from each city, taking turns between kinds so the strip is varied. */
export function homeTrails(n: number): HomeTrail[] {
  const kinds: TrailKind[] = ["food", "heritage", "sunset", "nature"];
  const out: HomeTrail[] = [];
  byPopular.forEach((c, i) => {
    const g = getGuide(c.id);
    if (!g?.trails.length) return;
    const want = kinds[i % kinds.length];
    const t = g.trails.find((x) => x.kind === want) ?? g.trails[0];
    out.push({
      key: `${c.id}/${t.id}`,
      city: { id: c.id, name: c.name, color: card(c.id)?.color ?? c.accent },
      id: t.id, kind: t.kind, title: t.title, blurb: t.blurb, when: t.when,
      stops: t.stops.map((s) => s.name ?? c.places.find((p) => p.id === s.place)?.name ?? "").filter(Boolean),
    });
  });
  return out.slice(0, n);
}

export interface HomeDish {
  key: string;
  city: { id: string; name: string };
  id: string;
  name: string;
  local?: string;
  blurb: string;
  price: string;
  veg: boolean;
  /** Where to eat it: the first place on the map that serves it. */
  at?: string;
}

/** The signature dish of each city (the first in its guide), popular cities first. */
export function homeDishes(n: number): HomeDish[] {
  const out: HomeDish[] = [];
  for (const c of byPopular) {
    const d = getGuide(c.id)?.dishes[0];
    if (!d) continue;
    out.push({
      key: `${c.id}/${d.id}`, city: { id: c.id, name: c.name }, id: d.id, name: d.name, local: d.local, blurb: d.blurb, price: d.price, veg: d.veg,
      at: c.places.find((p) => p.id === d.places[0])?.name,
    });
  }
  return out.slice(0, n);
}

export interface NightCity {
  id: string;
  name: string;
  color: string;
  signature: Silhouette;
  lit: string[];
  late: string[];
}

/** Cities with the most to see after dark: floodlit monuments and late food. */
export function nightCities(n: number): NightCity[] {
  return byPopular
    .map((c) => {
      const g = getGuide(c.id);
      const name = (id: string) => c.places.find((p) => p.id === id)?.name;
      const lit = (g?.night.lit ?? []).map(name).filter((x): x is string => !!x);
      const late = (g?.night.late ?? []).map(name).filter((x): x is string => !!x);
      return { id: c.id, name: c.name, color: card(c.id)?.color ?? c.accent, signature: card(c.id)?.signature ?? "temple", lit, late };
    })
    .filter((c) => c.lit.length + c.late.length >= 2)
    .slice(0, n);
}

export interface Mood {
  id: string;
  title: string;
  line: string;
  /** Gradient stops for the tile. */
  from: string;
  to: string;
  cities: { id: string; name: string }[];
}

const MOOD_LIST: (Omit<Mood, "cities"> & { ids: string[] })[] = [
  { id: "beach", title: "Beaches and coast", line: "Sea breeze, fish thali, sunsets on the sand", from: "#1fa2c9", to: "#f2b35b", ids: ["goa", "puducherry", "kochi", "alappuzha", "mumbai"] },
  { id: "mountain", title: "Mountains", line: "Pine forests, monasteries and chai with a view", from: "#2e7d5b", to: "#8fd0c4", ids: ["manali", "shimla", "leh", "srinagar", "darjeeling", "gangtok", "dharamshala", "munnar", "ooty"] },
  { id: "desert", title: "Desert", line: "Golden forts, camel tracks and starry dunes", from: "#e0892f", to: "#f6d27a", ids: ["jaisalmer", "jodhpur", "pushkar", "jaipur"] },
  { id: "heritage", title: "Forts and palaces", line: "Mughal domes, Rajput forts and royal courts", from: "#c23a1e", to: "#f08a6b", ids: ["agra", "jaipur", "udaipur", "delhi", "hampi", "mysuru", "hyderabad", "khajuraho", "vadodara"] },
  { id: "spiritual", title: "Spiritual", line: "Ghats at dawn, temple bells and langar halls", from: "#e07a1f", to: "#f6c453", ids: ["varanasi", "rishikesh", "amritsar", "bodh-gaya", "pushkar"] },
  { id: "water", title: "Lakes and backwaters", line: "Houseboats, shikaras and lake palaces", from: "#1f6fa8", to: "#6fd1d8", ids: ["alappuzha", "srinagar", "udaipur", "mount-abu", "kolkata"] },
];

export function moods(): Mood[] {
  const live = new Set(CITIES.map((c) => c.id));
  return MOOD_LIST.map(({ ids, ...m }) => ({ ...m, cities: ids.filter((id) => live.has(id)).map((id) => ({ id, name: CITIES.find((c) => c.id === id)!.name })) }));
}

/** Every 3D landmark model on the site, trimmed to what the map layer reads (id, position, model). */
export function landmarkModels() {
  return CITIES.flatMap((c) => c.places.filter((p) => p.model).map((p) => ({ id: p.id, kind: p.kind, ll: p.ll, model: p.model! })));
}
export type LandmarkModel = ReturnType<typeof landmarkModels>[number];
