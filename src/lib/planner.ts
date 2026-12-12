import type { City, Interest, Meal, Place } from "@/data/types";
import { km, travelMinutes } from "./geo";

export interface PlanInput {
  days: number;
  /** Weekday of the first day, 0 = Sunday. */
  startWeekday: number;
  interests: Interest[];
  pace: "relaxed" | "balanced" | "packed";
  /** A place that must be included. */
  mustSee?: string;
  /** Spend per person at each food stop: street food only, mid-range, or anything. */
  budget?: "low" | "mid" | "high";
  /** Which sights may go in, instead of matching `interests` against tags. */
  pick?: (p: Place) => boolean;
  /** Extra weight added to a sight's priority when choosing what to fit in. */
  boost?: (p: Place) => number;
  /** Allow a full day out of the city (default true). */
  dayTrips?: boolean;
  /** Minute of the day the first stop starts, for every day (default 9 am relaxed, 8:30 am otherwise). */
  dayStart?: number;
  /** Per-day overrides by day index: a later start and a shorter sightseeing budget, for arrival days. */
  late?: Record<number, { start: number; cap: number }>;
  /** Keep each day compact: a sight joins a day only if it is within this many km of a stop already on it. */
  spread?: number;
}

const FOOD_CAP = { low: 150, mid: 450, high: Infinity } as const;

export interface Stop { place: Place; start: number; minutes: number; travel: number }
export interface PlanDay { weekday: number; stops: Stop[]; note?: string; /** Position in the trip, from 0. */ index?: number }
export interface Plan { days: PlanDay[]; cost: number; hasUnknownCost: boolean; warnings: string[] }

export const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function formatTime(min: number): string {
  const h = Math.floor(min / 60), m = Math.round(min % 60);
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "am" : "pm"}`;
}

type LL = [number, number];

/** Extra km to visit `p` between `a` and `b` instead of going straight. */
const detour = (a: LL, p: LL, b: LL) => km(a, p) + km(p, b) - km(a, b);

/** Cheapest place to slot `p` into a loop that starts and ends at `hub`. */
function bestInsert(hub: LL, route: Place[], p: Place) {
  let at = 0, cost = Infinity;
  for (let i = 0; i <= route.length; i++) {
    const a = i === 0 ? hub : route[i - 1].ll, b = i === route.length ? hub : route[i].ll;
    const c = detour(a, p.ll, b);
    if (c < cost) { cost = c; at = i; }
  }
  return { at, cost };
}

/**
 * Opening and closing minutes read from the hours text: exact times like "9:30 am to 5 pm",
 * or the loose words the food listings use ("Evenings", "Early mornings", "Daytime").
 */
export function openingHours(p: Place): { opens?: number; closes?: number } {
  const m = p.hours.match(/(\d{1,2})(?::(\d\d))?\s*(am|pm)\s*to\s*(\d{1,2})(?::(\d\d))?\s*(am|pm)/i);
  if (m) {
    const at = (h: string, mm: string | undefined, ap: string) => ((+h % 12) + (ap.toLowerCase() === "pm" ? 12 : 0)) * 60 + (mm ? +mm : 0);
    return { opens: at(m[1], m[2], m[3]), closes: at(m[4], m[5], m[6]) };
  }
  const h = p.hours.toLowerCase();
  // "Sunrise to sunset", "10 am to sunset": sunset taken as 6 pm, about the year-round average in India
  const sun = h.match(/(?:(\d{1,2})(?::(\d\d))?\s*(am|pm)|sunrise|daytime|daily|open)\s*(?:to|till|until)\s*sunset/);
  if (sun) return { opens: sun[1] ? ((+sun[1] % 12) + (sun[3] === "pm" ? 12 : 0)) * 60 + (sun[2] ? +sun[2] : 0) : h.includes("sunrise") ? 6 * 60 : undefined, closes: 18 * 60 };
  if (/^evenings?\b/.test(h)) return { opens: 17 * 60 + 30 };
  if (/^lunch\b/.test(h)) return { opens: 12 * 60 };
  if (/^afternoon\b/.test(h)) return { opens: 14 * 60 };
  if (/^(early )?mornings?( until|$)/.test(h)) return { closes: 11 * 60 + 30 };
  if (/^daytime$/.test(h)) return { closes: 19 * 60 };
  return {};
}

/** Sightseeing minutes of a day: time at each place plus the rides between them. */
const load = (route: Place[]) => route.reduce((t, p, i) => t + p.minutes + (i ? travelMinutes(route[i - 1].ll, p.ll) : 0), 0);

/**
 * Geography-aware itinerary builder.
 * Splits the chosen sights into one cluster per day (far-apart anchors first, then each sight goes to the
 * day whose loop it lengthens least, so Amber, Jal Mahal and Nahargarh end up together), keeps each day
 * inside a time budget, respects closed days, and threads breakfast, lunch and snack stops near the route.
 */
export function buildPlan(city: City, input: PlanInput): Plan {
  const baseCap = input.pace === "relaxed" ? 330 : input.pace === "balanced" ? 390 : 450;
  const capOf = (d: number) => input.late?.[d]?.cap ?? baseCap;
  const interests = input.interests.length ? input.interests : (["heritage"] as Interest[]);
  const hub: LL = [city.center[1], city.center[0]];
  const weight = (p: Place) => (p.priority ?? 0) + (input.boost?.(p) ?? 0);
  let pool = city.places
    .filter((p) => p.kind === "sight" && ((input.pick ? input.pick(p) : p.tags.some((t) => interests.includes(t))) || p.id === input.mustSee))
    .sort((a, b) => Number(b.id === input.mustSee) - Number(a.id === input.mustSee) || weight(b) - weight(a));
  const foods = city.places.filter((p) => p.kind === "food");
  const usedFood = new Set<string>();
  const warnings = new Set<string>();

  const trip = pool.find((p) => p.dayTrip);
  pool = pool.filter((p) => !p.dayTrip);
  const useTrip = !!trip && input.days >= 2 && input.dayTrips !== false && (interests.includes("heritage") || input.mustSee === trip.id);
  const wd = (d: number) => (input.startWeekday + d) % 7;
  // The day trip goes last, unless that leaves a must-see closed on every city day (the Taj on a Friday)
  let tripDay = -1;
  if (useTrip && trip) {
    const all = Array.from({ length: input.days }, (_, d) => d);
    const stars = pool.filter((p) => (p.priority ?? 0) >= 5);
    tripDay = [...all].reverse().find((t) => !input.late?.[t] && !trip.closed.includes(wd(t)) && stars.every((p) => all.some((d) => d !== t && !p.closed.includes(wd(d))))) ?? input.days - 1;
  }

  // One loop per city day
  const groups = Array.from({ length: input.days }, (_, d) => d).filter((d) => d !== tripDay).map((d) => ({ index: d, weekday: wd(d), route: [] as Place[] }));
  const placed = new Set<Place>();
  const near = (route: Place[], p: Place) => !input.spread || !route.length || route.some((r) => km(r.ll, p.ll) <= input.spread!);
  const put = (g: (typeof groups)[number], p: Place) => {
    if (!near(g.route, p)) return false;
    const { at } = bestInsert(hub, g.route, p);
    const next = [...g.route.slice(0, at), p, ...g.route.slice(at)];
    if (load(next) > capOf(g.index)) return false;
    g.route = next;
    placed.add(p);
    return true;
  };

  // Anchors: the top sight, then the important sights farthest from the anchors already picked
  const important = pool.filter((p) => (p.priority ?? 0) >= 4);
  for (const g of groups) {
    const cands = (important.some((p) => !placed.has(p)) ? important : pool).filter((p) => !placed.has(p) && !p.closed.includes(g.weekday));
    if (!cands.length) break;
    const anchors = [...placed];
    const pick = anchors.length
      ? cands.reduce((best, p) => (Math.min(...anchors.map((a) => km(a.ll, p.ll))) > Math.min(...anchors.map((a) => km(a.ll, best.ll))) ? p : best))
      : cands[0];
    put(g, pick);
  }

  // Everything else, most important first, into the day it lengthens least. Fuller days cost a little more.
  for (const p of pool) {
    if (placed.has(p)) continue;
    const options = groups
      .filter((g) => !p.closed.includes(g.weekday))
      .map((g) => ({ g, score: bestInsert(hub, g.route, p).cost + 4 * (load(g.route) / capOf(g.index)) }))
      .sort((a, b) => a.score - b.score);
    options.some(({ g }) => put(g, p));
  }

  // Fold a light day into another when it fits there, so no day is left with a lone stop
  for (const g of [...groups].sort((a, b) => load(a.route) - load(b.route))) {
    if (!g.route.length) continue;
    const others = groups.filter((o) => o !== g && o.route.length && g.route.every((p) => !p.closed.includes(o.weekday) && near(o.route, p)));
    for (const o of others.sort((a, b) => load(a.route) - load(b.route))) {
      let route = o.route;
      for (const p of g.route) {
        const { at } = bestInsert(hub, route, p);
        route = [...route.slice(0, at), p, ...route.slice(at)];
      }
      if (load(route) <= capOf(o.index)) { o.route = route; g.route = []; break; }
    }
  }

  for (const p of pool) {
    if ((p.priority ?? 0) < 4) continue;
    const shut = groups.filter((g) => p.closed.includes(g.weekday)).map((g) => WEEKDAYS[g.weekday]);
    if (shut.length && placed.has(p)) warnings.add(`${p.name} is closed on ${shut.join(" and ")}, so it is on another day.`);
    else if (shut.length) warnings.add(`${p.name} is closed on ${shut.join(" and ")}, so it is not in this plan.`);
  }

  // Share the food stops out across the days instead of spending them all on day one
  const foodPerDay = Math.max(2, Math.ceil(foods.length / Math.max(1, groups.filter((g) => g.route.length).length)));
  let foodToday = 0;
  /**
   * The unused food stop that adds the least distance between a and b, if it is within `maxKm` of the way
   * and open around `time` (it may open up to `wait` minutes later).
   */
  const nearFood = (meal: Meal, a: LL, b: LL, time: number, { maxKm = Infinity, wait = 20, night = false } = {}) => {
    if (foodToday >= foodPerDay) return null;
    let best: Place | null = null, bd = Infinity;
    for (const p of foods) {
      if (usedFood.has(p.id) || !p.meals?.includes(meal) || (p.cost ?? 0) > FOOD_CAP[input.budget ?? "mid"] || (input.budget === "low" && p.style === "cafe")) continue;
      const { opens, closes } = openingHours(p);
      if (night && (opens ?? 0) < 17 * 60) continue;
      const start = Math.max(time, opens ?? 0);
      if (start - time > wait || (closes != null && start + p.minutes > closes)) continue;
      const k = detour(a, p.ll, b);
      if (k < bd) { bd = k; best = p; }
    }
    if (!best || bd > maxKm) return null;
    usedFood.add(best.id);
    foodToday++;
    return best;
  };

  const days: PlanDay[] = [];
  for (const g of groups) {
    if (!g.route.length) continue;
    // Sunset places go last; otherwise keep the loop order
    let chosen = [...g.route].sort((a, b) => Number(!!a.evening) - Number(!!b.evening));
    const usedBefore = new Set(usedFood);
    const schedule = () => {
      usedFood.clear(); usedBefore.forEach((id) => usedFood.add(id));
      foodToday = 0;
      const stops: Stop[] = [];
      let t = input.late?.[g.index]?.start ?? input.dayStart ?? (input.pace === "relaxed" ? 9 * 60 : 8 * 60 + 30);
      let pos: LL = hub;
      let late: Place | null = null;
      const add = (p: Place, minutes: number) => {
        const travel = stops.length ? travelMinutes(pos, p.ll) : 0;
        // Round arrivals up to the next 5 minutes so plans read like a person wrote them
        t = Math.ceil((t + travel) / 5) * 5;
        const { opens: listed, closes } = openingHours(p);
        // Sunset places wait for the late afternoon unless their hours say otherwise
        const late4 = 16 * 60 + 30;
        const opens = p.kind === "sight" && p.evening && (closes == null || late4 + minutes <= closes) ? Math.max(listed ?? 0, late4) : listed;
        if (opens != null && t < opens) t = opens;
        if (closes != null && t + minutes > closes && !late) late = p;
        stops.push({ place: p, start: t, minutes, travel });
        t += minutes;
        pos = p.ll;
      };
      // No breakfast stop on a day that starts after a long journey
      const breakfast = t < 11 * 60 ? nearFood("b", hub, chosen[0].ll, t) : null;
      if (breakfast) add(breakfast, breakfast.minutes);
      let lunch = false;
      for (const s of chosen) {
        // Lunch from 12:30, at the first gap where a lunch place is roughly on the way
        if (!lunch && t >= 12 * 60 + 30) {
          // If the next stop would run past 2 pm, take the nearest lunch place even if it's off the way
          const maxKm = t + travelMinutes(pos, s.ll) + s.minutes > 14 * 60 ? 8 : 3;
          // A proper lunch place if there is one, else a filling snack stop
          const l = nearFood("l", pos, s.ll, t, { maxKm }) ?? nearFood("s", pos, s.ll, t, { maxKm });
          if (l) { add(l, Math.max(l.minutes, 40)); lunch = true; }
        }
        add(s, s.minutes);
      }
      if (!lunch && t < 16 * 60) {
        const l = nearFood("l", pos, pos, t, { maxKm: 8 }) ?? nearFood("s", pos, pos, t, { maxKm: 8 });
        if (l) { add(l, Math.max(l.minutes, 40)); lunch = true; }
      }
      // Where we know no food near the route, say where to eat instead of leaving a silent gap
      const noon = stops.filter((x) => x.place.kind === "sight").find((x) => x.start + x.minutes >= 12 * 60);
      const note = !lunch && noon ? `Lunch: we don't list a place near this part of the route yet. Eat near ${noon.place.name}.` : undefined;
      const snack = nearFood("s", pos, pos, t);
      if (snack) add(snack, snack.minutes);
      // Food lovers end the day at an evening street-food spot, even if that means a free hour or two first
      if (interests.includes("food")) {
        const night = Math.max(t, 18 * 60 + 30);
        const x = (["s", "l"] as const).reduce<Place | null>((got, meal) => got ?? nearFood(meal, pos, pos, night, { wait: 0, night: true }), null)
          ?? nearFood("s", pos, pos, night, { wait: 0 });
        if (x) { t = Math.max(t, night - travelMinutes(pos, x.ll)); add(x, x.minutes); }
      }
      return { stops, late: late as Place | null, note };
    };
    // If a place would still be running at closing time, try the loop the other way round,
    // then move the late place earlier one stop at a time
    const evening = (list: Place[]) => [...list].sort((a, b) => Number(!!a.evening) - Number(!!b.evening));
    let { stops, late, note } = schedule();
    if (late) {
      const before = chosen;
      chosen = evening([...g.route].reverse());
      const other = schedule();
      if (!other.late) ({ stops, late, note } = other); else chosen = before;
    }
    for (let i = 0; late && i < 20; i++) {
      const at = chosen.indexOf(late);
      if (at <= 0) break;
      chosen = [...chosen.slice(0, at - 1), chosen[at], chosen[at - 1], ...chosen.slice(at + 1)];
      ({ stops, late, note } = schedule());
    }
    if (late) warnings.add(`${(late as Place).name} closes before you'd finish there. Go earlier or shorten the visit.`);
    days.push({ weekday: g.weekday, stops, note, index: g.index });
  }
  if (useTrip && trip) {
    // A sunset event (the Wagah ceremony) leaves after lunch; anything else is a full day
    const stops = [{ place: trip, start: trip.evening ? 14 * 60 + 30 : 8 * 60, minutes: trip.minutes, travel: 0 }];
    const note = trip.evening ? "Leave the city around 2:30 pm; the ceremony is at sunset. Keep the morning free or use it in town." : "Full-day trip out of the city. Leave early and carry water.";
    days.push({ weekday: wd(tripDay), stops, note, index: tripDay });
    days.sort((a, b) => (a.index ?? 0) - (b.index ?? 0));
  }
  if (days.length < input.days) warnings.add(`${city.name} has ${days.length === 1 ? "one day" : `${days.length} days`} of these places. Add another interest to fill the rest, or keep the spare day free.`);

  const cost = days.reduce((a, d) => a + d.stops.reduce((b, s) => b + (s.place.cost ?? 0), 0), 0);
  const hasUnknownCost = days.some((d) => d.stops.some((s) => s.place.cost == null));
  return { days, cost, hasUnknownCost, warnings: [...warnings] };
}

export function planToText(city: City, plan: Plan): string {
  return `${city.name} trip\n\n` + plan.days.map((d, i) =>
    `Day ${i + 1} (${WEEKDAYS[d.weekday]})\n` + d.stops.map((s) => `  ${formatTime(s.start)}  ${s.place.name}`).join("\n")).join("\n\n");
}
