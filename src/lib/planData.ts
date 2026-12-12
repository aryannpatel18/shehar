import { CITIES } from "@/data";
import { getGuide } from "@/data/guides";
import type { Place } from "@/data/types";
import { CITY_CARDS, POPULAR } from "@/data/upcoming";

/**
 * The slice of every city the trip planner needs, built on the server so the page ships
 * place names, positions, hours and prices but not descriptions, menus or photo lists.
 */
export interface PlanCity {
  id: string;
  name: string;
  state: string;
  color: string;
  /** [lng, lat] */
  center: [number, number];
  zoom: number;
  places: Place[];
  /** Per person per day for [backpacker, comfort, luxury]; stay assumes two sharing. */
  costs: { stay: number[]; food: number[]; transport: number[] } | null;
  gems: string[];
  photo: string[];
  /** Months (0 = January) that are the best time to go, and months to avoid. */
  best: number[];
  avoid: number[];
  climateNote: string;
  festivals: { name: string; months: number[]; when: string }[];
  /** Local ways to get around, with fares, from the city guide. */
  local: { mode: string; fare: string }[];
}

const slim = (p: Place): Place => ({
  id: p.id, kind: p.kind, label: p.label, style: p.style, name: p.name, area: p.area, ll: p.ll, price: p.price,
  cost: p.cost, verified: p.verified, hours: p.hours, closed: p.closed, minutes: p.minutes, priority: p.priority,
  tags: p.tags, meals: p.meals, evening: p.evening, dayTrip: p.dayTrip, description: "",
});

export function planCities(): PlanCity[] {
  const rank = (id: string) => (POPULAR.includes(id) ? POPULAR.indexOf(id) : POPULAR.length);
  return [...CITIES].sort((a, b) => rank(a.id) - rank(b.id)).map((c) => {
    const g = getGuide(c.id);
    return {
      id: c.id,
      name: c.name,
      state: c.state,
      color: CITY_CARDS.find((x) => x.id === c.id)?.color ?? c.accent,
      center: c.center,
      zoom: c.zoom,
      places: c.places.map(slim),
      costs: g?.costs ? { stay: [...g.costs.stay], food: [...g.costs.food], transport: [...g.costs.transport] } : null,
      gems: [...(g?.gems ?? []), ...c.places.filter((p) => p.label === "Hidden gem").map((p) => p.id)],
      photo: g?.photo ?? [],
      best: g?.climate?.best ?? [],
      avoid: g?.climate?.avoid ?? [],
      climateNote: g?.climate?.note ?? "",
      festivals: (g?.festivals ?? []).map((f) => ({ name: f.name, months: f.months, when: f.when })),
      local: (g?.getting?.local ?? []).map((l) => ({ mode: l.mode, fare: l.fare })),
    };
  });
}
