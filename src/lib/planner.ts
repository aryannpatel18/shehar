import type { City, Interest, Meal, Place } from "@/data/types";
import { km, travelMinutes } from "./geo";

export interface PlanInput {
  days: number;
  /** Weekday of the first day, 0 = Sunday. */
  startWeekday: number;
  interests: Interest[];
  pace: "relaxed" | "packed";
  /** A place that must be included. */
  mustSee?: string;
}

export interface Stop { place: Place; start: number; minutes: number; travel: number }
export interface PlanDay { weekday: number; stops: Stop[]; note?: string }
export interface Plan { days: PlanDay[]; cost: number; hasUnknownCost: boolean; warnings: string[] }

export const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function formatTime(min: number): string {
  const h = Math.floor(min / 60), m = Math.round(min % 60);
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "am" : "pm"}`;
}

/**
 * Greedy, geography-aware itinerary builder.
 * Picks sights by interest and priority, chains each day by nearest neighbour within a time budget,
 * skips places on their closed days, and threads breakfast, lunch and snack stops near the route.
 */
export function buildPlan(city: City, input: PlanInput): Plan {
  const cap = input.pace === "relaxed" ? 330 : 450;
  const interests = input.interests.length ? input.interests : (["heritage"] as Interest[]);
  let pool = city.places
    .filter((p) => p.kind === "sight" && (p.tags.some((t) => interests.includes(t)) || p.id === input.mustSee))
    .sort((a, b) => Number(b.id === input.mustSee) - Number(a.id === input.mustSee) || (b.priority ?? 0) - (a.priority ?? 0));
  const foods = city.places.filter((p) => p.kind === "food");
  const usedFood = new Set<string>();
  const warnings = new Set<string>();
  const days: PlanDay[] = [];

  const trip = pool.find((p) => p.dayTrip);
  pool = pool.filter((p) => !p.dayTrip);
  const useTrip = !!trip && input.days >= 2 && (interests.includes("heritage") || input.mustSee === trip.id);

  for (let d = 0; d < input.days; d++) {
    const weekday = (input.startWeekday + d) % 7;
    if (useTrip && trip && d === input.days - 1) {
      days.push({ weekday, stops: [{ place: trip, start: 8 * 60, minutes: trip.minutes, travel: 0 }], note: "Full-day trip out of the city. Leave early and carry water." });
      continue;
    }
    const open = pool.filter((p) => !p.closed.includes(weekday));
    pool.filter((p) => p.closed.includes(weekday) && (p.priority ?? 0) >= 4).forEach((p) => warnings.add(`${p.name} is closed on ${WEEKDAYS[weekday]}, so it moved to another day.`));
    if (!open.length) break;

    let cur = open[0];
    const chosen = [cur];
    let used = cur.minutes;
    for (;;) {
      let best: Place | null = null, bd = Infinity;
      for (const p of open) {
        if (chosen.includes(p)) continue;
        const k = km(cur.ll, p.ll);
        if (k < bd) { bd = k; best = p; }
      }
      if (!best || used + best.minutes + travelMinutes(cur.ll, best.ll) > cap) break;
      used += best.minutes + travelMinutes(cur.ll, best.ll);
      chosen.push(best);
      cur = best;
    }
    chosen.sort((a, b) => Number(!!a.evening) - Number(!!b.evening));
    pool = pool.filter((p) => !chosen.includes(p));

    const nearFood = (ll: [number, number], meal: Meal) => {
      let best: Place | null = null, bd = Infinity;
      for (const p of foods) {
        if (usedFood.has(p.id) || !p.meals?.includes(meal)) continue;
        const k = km(ll, p.ll);
        if (k < bd) { bd = k; best = p; }
      }
      if (best) usedFood.add(best.id);
      return best;
    };

    const stops: Stop[] = [];
    let t = input.pace === "relaxed" ? 9 * 60 : 8 * 60 + 30;
    let pos = chosen[0].ll;
    const add = (p: Place, minutes: number) => {
      const travel = stops.length ? travelMinutes(pos, p.ll) : 0;
      // Round arrivals up to the next 5 minutes so plans read like a person wrote them
      t = Math.ceil((t + travel) / 5) * 5;
      stops.push({ place: p, start: t, minutes, travel });
      t += minutes;
      pos = p.ll;
    };
    const breakfast = nearFood(chosen[0].ll, "b");
    if (breakfast) add(breakfast, breakfast.minutes);
    let lunch = false;
    for (const s of chosen) {
      if (!lunch && t >= 12 * 60 + 30) {
        const l = nearFood(pos, "l");
        if (l) add(l, Math.max(l.minutes, 40));
        lunch = true;
      }
      add(s, s.minutes);
    }
    if (!lunch) { const l = nearFood(pos, "l"); if (l) add(l, Math.max(l.minutes, 40)); }
    const snack = nearFood(pos, "s");
    if (snack) add(snack, snack.minutes);
    if (interests.includes("food")) { const x = nearFood(pos, "s") ?? nearFood(pos, "l"); if (x) add(x, x.minutes); }
    days.push({ weekday, stops });
  }

  const cost = days.reduce((a, d) => a + d.stops.reduce((b, s) => b + (s.place.cost ?? 0), 0), 0);
  const hasUnknownCost = days.some((d) => d.stops.some((s) => s.place.cost == null));
  return { days, cost, hasUnknownCost, warnings: [...warnings] };
}

export function planToText(city: City, plan: Plan): string {
  return `${city.name} trip\n\n` + plan.days.map((d, i) =>
    `Day ${i + 1} (${WEEKDAYS[d.weekday]})\n` + d.stops.map((s) => `  ${formatTime(s.start)}  ${s.place.name}`).join("\n")).join("\n\n");
}
