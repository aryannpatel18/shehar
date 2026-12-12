import { getGuide } from "@/data/guides";
import type { City, Meal, Place } from "@/data/types";
import { km, travelMinutes } from "./geo";
import { openingHours } from "./planner";

export type Slot = "morning" | "lunch" | "evening";
export const SLOTS: Record<Slot, { label: string; start: number; meals: Meal[]; note: string }> = {
  morning: { label: "Breakfast", start: 8 * 60, meals: ["b"], note: "8 am start" },
  lunch: { label: "Lunch", start: 12 * 60 + 30, meals: ["l", "s"], note: "12:30 pm start" },
  evening: { label: "Evening", start: 17 * 60 + 30, meals: ["s", "l"], note: "5:30 pm start" },
};

export interface CrawlInput {
  /** Spend per person for the whole crawl, INR. */
  budget: number;
  stops: number;
  slot: Slot;
  /** Start point, or null to start in the best food street. */
  from: [number, number] | null;
  /** A dish id from the city guide that must be on the route. */
  dish?: string | null;
  cafes: boolean;
  /** Bump for a different route with the same settings. */
  seed: number;
}

export interface CrawlStop { place: Place; start: number; travel: number; walk: boolean; cost: number; guessed: boolean; order: string[] }
export interface Crawl { stops: CrawlStop[]; start: [number, number]; total: number; km: number; end: number; guessed: boolean; short: boolean }

/** Spend we assume when a stall's price isn't known. */
const GUESS = 120;
/**
 * What one stop costs on a crawl: you taste one thing, not a full meal. The signature dish's price when
 * the menu has one, half the meal price at sit-down places, else the usual spend.
 */
const cost = (p: Place) => {
  const dish = p.menu?.find((m) => m.price != null)?.price;
  if (dish != null) return dish;
  if (p.cost == null) return GUESS;
  return p.cost >= 250 ? Math.round(p.cost / 2 / 10) * 10 : p.cost;
};
const guessed = (p: Place) => p.cost == null && !p.menu?.some((m) => m.price != null);

function jitter(id: string, seed: number) {
  if (!seed) return 0;
  let h = seed * 2654435761;
  for (const ch of id) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return ((h >>> 0) % 1000) / 1000;
}

/** Stalls that suit the time of day and are open then. */
export function crawlPool(city: City, slot: Slot, cafes: boolean): Place[] {
  const street = pool(city, slot, false);
  // Towns with few street stalls (hill stations, Kerala) lean on cafes, so they join in automatically
  return cafes || street.length < 6 ? pool(city, slot, true) : street;
}

function pool(city: City, slot: Slot, cafes: boolean): Place[] {
  const s = SLOTS[slot];
  return city.places.filter((p) => {
    if (p.kind !== "food" || p.dayTrip) return false;
    if (!cafes && p.style === "cafe") return false;
    if (p.meals?.length && !p.meals.some((m) => s.meals.includes(m))) return false;
    if (!p.meals?.length && p.evening && slot === "morning") return false;
    const { opens, closes } = openingHours(p);
    if (opens != null && opens > s.start + 150) return false;
    if (closes != null && closes < s.start + 30) return false;
    return true;
  });
}

/**
 * A walkable food crawl: starts where good stalls cluster (or where you are), then keeps
 * stepping to the best nearby stall it can still afford, so the plates fit the budget.
 */
export function buildCrawl(city: City, input: CrawlInput): Crawl {
  const guide = getGuide(city.id);
  const pool = crawlPool(city, input.slot, input.cafes);
  const dish = guide?.dishes.find((d) => d.id === input.dish);
  const dishesAt = (p: Place) => (guide?.dishes ?? []).filter((d) => d.places.includes(p.id)).map((d) => d.name);
  const value = (p: Place) => (p.priority ?? 3) + (dish?.places.includes(p.id) ? 4 : 0) + Math.min(dishesAt(p).length, 2) * 0.4 + jitter(p.id, input.seed) * 1.6;

  // Start: given, or the stall with the most good neighbours within a short walk
  let start = input.from;
  if (!start) {
    const dens = (p: Place) => pool.reduce((n, q) => n + (q === p ? 0 : (q.priority ?? 3) / (1 + 3 * km(p.ll, q.ll))), 0) + value(p) * 0.6;
    const best = [...pool].sort((a, b) => dens(b) - dens(a))[0];
    start = best?.ll ?? [city.center[1], city.center[0]];
  }

  const chosen: Place[] = [];
  let left = input.budget, cur = start;
  const cheapest = (except: Place[]) => Math.min(...pool.filter((p) => !except.includes(p)).map(cost), GUESS);

  // The must-try dish goes first if a stall that serves it is affordable
  if (dish) {
    const at = pool.filter((p) => dish.places.includes(p.id) && cost(p) <= left).sort((a, b) => km(start!, a.ll) - km(start!, b.ll))[0];
    if (at) { chosen.push(at); left -= cost(at); cur = at.ll; }
  }
  while (chosen.length < input.stops) {
    const after = input.stops - chosen.length - 1;
    const afford = pool.filter((p) => !chosen.includes(p) && cost(p) <= left - (after ? cheapest([...chosen, p]) * after : 0));
    // Stalls well over an even share of what's left lose points, so the money lasts the whole crawl
    const share = left / (after + 1);
    const pricey = (p: Place) => Math.max(0, cost(p) - share) / share;
    const cand = afford.length ? afford : pool.filter((p) => !chosen.includes(p) && cost(p) <= left);
    if (!cand.length) break;
    const close = cand.filter((p) => km(cur, p.ll) <= 1.8);
    const from = close.length ? close : cand;
    const score = (p: Place) => value(p) - 2.4 * km(cur, p.ll) - 2 * pricey(p);
    const next = [...from].sort((a, b) => score(b) - score(a))[0];
    chosen.push(next);
    left -= cost(next);
    cur = next.ll;
  }

  let t = SLOTS[input.slot].start, prev = start, dist = 0;
  const stops = chosen.map((p, i): CrawlStop => {
    const travel = i === 0 && !input.from ? 0 : travelMinutes(prev, p.ll);
    const d = km(prev, p.ll);
    dist += i === 0 && !input.from ? 0 : d;
    t += travel;
    const s: CrawlStop = { place: p, start: t, travel, walk: d <= 1.2, cost: cost(p), guessed: guessed(p), order: [...new Set([...(p.menu ?? []).slice(0, 2).map((m) => m.name), ...dishesAt(p)])].slice(0, 3) };
    t += Math.min(p.minutes || 25, 35);
    prev = p.ll;
    return s;
  });
  return {
    stops, start, end: t, km: dist,
    total: stops.reduce((n, s) => n + s.cost, 0),
    guessed: stops.some((s) => s.guessed),
    short: stops.length < input.stops,
  };
}

/** Google Maps walking directions through every stop. */
export function crawlMapsUrl(city: City, c: Crawl) {
  const q = (p: Place) => encodeURIComponent(p.mapsQuery ?? `${p.name}, ${p.area}, ${city.name}`);
  const ps = c.stops.map((s) => s.place);
  if (!ps.length) return "#";
  const way = ps.length > 2 ? `&waypoints=${ps.slice(1, -1).map(q).join("%7C")}` : "";
  return `https://www.google.com/maps/dir/?api=1&travelmode=walking&origin=${q(ps[0])}&destination=${q(ps[ps.length - 1])}${way}`;
}
