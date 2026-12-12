import { CITIES } from "@/data";
import { GETAWAYS, type GetawayKind } from "@/data/getaways";
import { getGuide } from "@/data/guides";
import { CITY_CARDS } from "@/data/upcoming";
import { km } from "./geo";

/** Roads wind: a rough road distance from the straight line. */
const ROAD = 1.3;
export const MAX_ROAD_KM = 300;

export interface Trip {
  id: string;
  name: string;
  state: string;
  ll: [number, number];
  kind: GetawayKind | "shehar";
  why: string;
  best: string;
  road: number;
  /** Rough drive time in hours. */
  hours: number;
  /** A Shehar city: links to its map. */
  city?: string;
  color?: string;
}

const drive = (road: number) => Math.round((road / 55 + 0.3) * 2) / 2;

/** Everywhere within about 300 km by road of a city, nearest first. Shehar cities come with their map. */
export function getawaysFrom(cityId: string): Trip[] {
  const from = CITIES.find((c) => c.id === cityId);
  if (!from) return [];
  const here: [number, number] = [from.center[1], from.center[0]];
  const out: Trip[] = [];
  for (const g of GETAWAYS) {
    const road = Math.round(km(here, g.ll) * ROAD);
    if (road < 12 || road > MAX_ROAD_KM) continue;
    out.push({ ...g, road, hours: drive(road) });
  }
  for (const c of CITIES) {
    if (c.id === cityId) continue;
    const ll: [number, number] = [c.center[1], c.center[0]];
    const road = Math.round(km(here, ll) * ROAD);
    if (road > MAX_ROAD_KM) continue;
    const card = CITY_CARDS.find((x) => x.id === c.id);
    const best = getGuide(c.id)?.climate?.best ?? [];
    const M = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    out.push({
      id: c.id, name: c.name, state: c.state, ll, kind: "shehar", why: `${c.tagline}. Full map with food, sights and trails.`,
      best: best.length ? `${M[best[0]]} to ${M[best[best.length - 1]]}` : "",
      road, hours: drive(road), city: c.id, color: card?.color ?? c.accent,
    });
  }
  return out.sort((a, b) => a.road - b.road);
}
