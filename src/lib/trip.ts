import type { City, Interest, Place } from "@/data/types";
import { km, isWalk, travelMinutes } from "./geo";
import { buildPlan, openingHours } from "./planner";
import type { PlanCity } from "./planData";

/**
 * Multi-city trip planner. Builds each city's days with the city planner, links the cities with
 * train, flight or road transfers, keeps the result as plain place ids so the visitor can reorder,
 * add and remove stops, and works out timings and a cost estimate from whatever they end up with.
 */

export type TripInterest = "heritage" | "food" | "cafes" | "museums" | "nature" | "beaches" | "spiritual" | "gems" | "photo" | "markets" | "sunsets" | "adventure";
export type Group = "solo" | "couple" | "friends" | "family" | "seniors";
export type Tier = 0 | 1 | 2;
export type Between = "train" | "flight" | "road";

export interface TripLeg { city: string; days: number }

export interface TripOptions {
  legs: TripLeg[];
  /** First day, yyyy-mm-dd. */
  start: string;
  group: Group;
  adults: number;
  kids: number;
  /** Backpacker, comfort or luxury. */
  tier: Tier;
  pace: "relaxed" | "balanced" | "packed";
  wake: "early" | "normal" | "late";
  interests: TripInterest[];
  between: Between;
  around: "auto" | "cab";
  /** Put breakfast, lunch and snack stops in the plan. */
  meals: boolean;
  dayTrips: boolean;
}

export interface Transfer {
  from: string;
  to: string;
  mode: Between;
  /** Road or rail distance, km. */
  km: number;
  hours: number;
  /** Per person, INR. */
  fare: number;
  /** Takes the whole day. */
  day: boolean;
  /** A night train: you sleep on board and arrive in the morning. */
  overnight: boolean;
  note?: string;
}

export interface TripDay {
  city: string;
  /** Place ids in visiting order. */
  stops: string[];
  /** Minute of the day the first stop starts. */
  start: number;
  /** Getting here from the previous city, on the first day in a city. */
  travel?: Transfer;
  note?: string;
}

export const INTERESTS: { id: TripInterest; label: string; icon: string }[] = [
  { id: "heritage", label: "Forts & palaces", icon: "🏰" },
  { id: "food", label: "Street food", icon: "🍢" },
  { id: "cafes", label: "Cafes", icon: "☕" },
  { id: "spiritual", label: "Temples & faith", icon: "🛕" },
  { id: "nature", label: "Nature & views", icon: "🌿" },
  { id: "beaches", label: "Beaches & water", icon: "🏖️" },
  { id: "museums", label: "Museums & art", icon: "🖼️" },
  { id: "gems", label: "Hidden gems", icon: "💎" },
  { id: "photo", label: "Photo spots", icon: "📸" },
  { id: "markets", label: "Markets & shopping", icon: "🛍️" },
  { id: "sunsets", label: "Sunsets", icon: "🌅" },
  { id: "adventure", label: "Adventure", icon: "🧗" },
];

export const GROUPS: { id: Group; label: string; adults: number; kids: number }[] = [
  { id: "solo", label: "Solo", adults: 1, kids: 0 },
  { id: "couple", label: "Couple", adults: 2, kids: 0 },
  { id: "friends", label: "Friends", adults: 4, kids: 0 },
  { id: "family", label: "Family with kids", adults: 2, kids: 2 },
  { id: "seniors", label: "With parents or seniors", adults: 3, kids: 0 },
];

export const TIERS = [
  { label: "Backpacker", sub: "Hostels, street food, buses and sleeper trains" },
  { label: "Comfort", sub: "Good hotels, mixed food, AC trains and cabs" },
  { label: "Luxury", sub: "Heritage hotels, fine dining, flights and private car" },
] as const;

export const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

const WAKE = { early: 7 * 60 + 30, normal: 9 * 60, late: 10 * 60 + 30 } as const;
export const dayStartOf = (o: TripOptions) => WAKE[o.wake];

export function defaultOptions(start: string, city?: string): TripOptions {
  return {
    legs: city ? [{ city, days: 2 }] : [],
    start,
    group: "couple", adults: 2, kids: 0,
    tier: 1, pace: "balanced", wake: "normal",
    interests: ["heritage", "food", "nature"],
    between: "train", around: "auto", meals: true, dayTrips: true,
  };
}

/* ---------- What a place is ---------- */

const text = (p: Place) => `${p.label ?? ""} ${p.name}`;
const is = {
  beach: (p: Place) => /beach|island|backwater|houseboat|boat|lake|ghat|river/i.test(text(p)),
  market: (p: Place) => /market|bazaar|shopping|craft|antique|mall|haat/i.test(text(p)),
  adventure: (p: Place) => /trek|rafting|ropeway|safari|adventure|peak|pass\b|canyon|dunes|paraglid|camp|national park|waterfall|cave/i.test(text(p)),
  sunset: (p: Place) => !!p.evening || /sunset|sunrise|viewpoint|hilltop|point\b/i.test(text(p)),
};

/** Does a sight match one of the chosen interests? */
export function matches(city: PlanCity, p: Place, interests: TripInterest[]): TripInterest[] {
  const out: TripInterest[] = [];
  for (const i of interests) {
    if (i === "food" || i === "cafes") continue;
    if ((i === "heritage" || i === "museums" || i === "nature" || i === "spiritual") && p.tags.includes(i as Interest)) out.push(i);
    else if (i === "beaches" && is.beach(p)) out.push(i);
    else if (i === "markets" && is.market(p)) out.push(i);
    else if (i === "adventure" && is.adventure(p)) out.push(i);
    else if (i === "sunsets" && is.sunset(p)) out.push(i);
    else if (i === "gems" && (city.gems.includes(p.id) || p.label === "Hidden gem")) out.push(i);
    else if (i === "photo" && (city.photo.includes(p.id) || p.label === "Photo spot")) out.push(i);
  }
  return out;
}

const SPECIAL: TripInterest[] = ["beaches", "markets", "adventure", "sunsets", "gems", "photo"];

const asCity = (c: PlanCity, places: Place[]): City => ({ id: c.id, name: c.name, state: c.state, tagline: "", center: c.center, zoom: c.zoom, accent: c.color, places });

/* ---------- Between cities ---------- */

/** Cities with no railway station or airport of their own: the hub you go through and the extra road time. */
const LAST_MILE: Record<string, { rail?: string; air?: string; hours: number }> = {
  leh: { rail: "No railway: road from Manali (2 days) or fly in", hours: 0 },
  manali: { rail: "No railway: nearest station Chandigarh, 8 h by road", air: "Bhuntar airport, 50 km", hours: 1.5 },
  gangtok: { rail: "Nearest station New Jalpaiguri (NJP), 4½ h by road", air: "Bagdogra or Pakyong airport", hours: 3.5 },
  darjeeling: { rail: "Via New Jalpaiguri (NJP), 3 h by road or the toy train", air: "Bagdogra airport, 3 h by road", hours: 3 },
  munnar: { rail: "Via Aluva or Ernakulam, 3½ h by road", air: "Kochi airport, 3½ h by road", hours: 3 },
  hampi: { rail: "Via Hosapete, 13 km", air: "Hubballi or Bellary airport, 1½–3 h by road", hours: 1 },
  pushkar: { rail: "Via Ajmer, 15 km", air: "Jaipur or Kishangarh airport", hours: 0.7 },
  "mount-abu": { rail: "Via Abu Road, 28 km up the ghat", air: "Udaipur airport, 3½ h by road", hours: 1 },
  dharamshala: { rail: "Via Pathankot, 3 h by road", air: "Gaggal (Kangra) airport, 15 km", hours: 2 },
  shimla: { rail: "Via Kalka and the toy train (5 h)", air: "Shimla airport is small; most fly to Chandigarh", hours: 2.5 },
  ooty: { rail: "Via Mettupalayam and the Nilgiri toy train", air: "Coimbatore airport, 3 h by road", hours: 2.5 },
  "bodh-gaya": { rail: "Via Gaya, 15 km", air: "Gaya airport, 10 km", hours: 0.5 },
  rishikesh: { air: "Dehradun (Jolly Grant) airport, 35 km", hours: 0.5 },
  khajuraho: { hours: 0 },
  alappuzha: { air: "Kochi airport, 2 h by road", hours: 1.5 },
  puducherry: { air: "Chennai airport, 3 h by road", hours: 2.5 },
  jaisalmer: { hours: 0 },
};
const HILLS = new Set(["leh", "manali", "gangtok", "darjeeling", "munnar", "shimla", "ooty", "dharamshala", "mount-abu", "srinagar", "rishikesh"]);

const ll = (c: PlanCity): [number, number] => [c.center[1], c.center[0]];
const round = (n: number, to: number) => Math.round(n / to) * to;

export function transfer(a: PlanCity, b: PlanCity, want: Between, o: TripOptions): Transfer {
  const straight = km(ll(a), ll(b));
  const dist = round(straight * 1.3, 10);
  const people = Math.max(1, o.adults + o.kids);
  let mode = want;
  let note: string | undefined;
  if (mode === "flight" && straight < 300) { mode = "train"; note = "Too close to fly; the train is quicker door to door."; }
  if (mode === "train" && (b.id === "leh" || a.id === "leh")) { mode = straight > 450 ? "flight" : "road"; note = "Leh has no railway."; }
  const hilly = HILLS.has(a.id) || HILLS.has(b.id);
  const lm = (LAST_MILE[a.id]?.hours ?? 0) + (LAST_MILE[b.id]?.hours ?? 0);
  let hours: number;
  if (mode === "flight") hours = 3.5 + straight / 650 + lm * 0.6;
  else if (mode === "train") hours = dist / 60 + 0.5 + lm;
  else hours = dist / (hilly ? 32 : 48);
  hours = Math.max(1, Math.round(hours * 2) / 2);
  const t = o.tier;
  let fare: number;
  if (mode === "flight") fare = round([2800 + 2.6 * straight, 3500 + 3.4 * straight, 9000 + 7 * straight][t], 100);
  else if (mode === "train") fare = round(Math.max([150, 400, 700][t], [0.45, 1.3, 2.1][t] * dist), 10);
  // Bus for backpackers, AC bus or shared cab for comfort, a private car (shared by the group) for luxury
  else fare = round(t === 2 ? (16 * dist) / Math.min(people, 4) : [1.3, 2.4][t] * dist, 10);
  const overnight = mode === "train" && hours >= 8 && hours <= 16;
  const day = !overnight && hours > 6.5;
  const bLast = LAST_MILE[b.id]?.[mode === "flight" ? "air" : "rail"];
  if (!note && bLast && mode !== "road") note = bLast;
  if (!note && overnight) note = "Take the night train and arrive in the morning.";
  return { from: a.id, to: b.id, mode, km: dist, hours, fare, day, overnight, note };
}

/* ---------- Building ---------- */

export function buildTrip(o: TripOptions, cities: PlanCity[]): TripDay[] {
  const byId = (id: string) => cities.find((c) => c.id === id)!;
  const out: TripDay[] = [];
  const startDate = new Date(o.start + "T00:00:00");
  const dayStart = dayStartOf(o);
  const baseCap = o.pace === "relaxed" ? 330 : o.pace === "balanced" ? 390 : 450;
  const sightInterests = o.interests.filter((i) => i !== "food" && i !== "cafes");
  const used = new Set<string>();
  o.legs.forEach((leg, li) => {
    const c = byId(leg.city);
    if (!c) return;
    let travel: Transfer | undefined;
    if (li > 0) {
      travel = transfer(byId(o.legs[li - 1].city), c, o.between, o);
      if (travel.day) { out.push({ city: c.id, stops: [], start: dayStart, travel, note: `Travel day: about ${hours(travel.hours)} ${modeText(travel.mode)} to ${c.name}.` }); travel = undefined; }
    }
    // Sights: whatever matches the interests, or the city's best if only food was picked
    const pick = (p: Place) => !used.has(p.id) && (sightInterests.length ? matches(c, p, sightInterests).length > 0 : (p.priority ?? 0) >= 4);
    const boost = (p: Place) => {
      const m = matches(c, p, o.interests);
      let b = m.filter((i) => SPECIAL.includes(i)).length * 1.2 + (m.length > 1 ? 0.5 : 0);
      if (o.group === "family" && (p.tags.includes("nature") || p.tags.includes("museums"))) b += 0.8;
      if (o.group === "seniors" && is.adventure(p)) b -= 2;
      return b;
    };
    const wantFood = o.interests.includes("food"), wantCafe = o.interests.includes("cafes");
    const foods = !o.meals ? [] : c.places.filter((p) => p.kind === "food" && (wantCafe && !wantFood ? p.style === "cafe" || p.meals?.includes("l") : wantFood && !wantCafe ? p.style !== "cafe" : true));
    const sights = c.places.filter((p) => p.kind === "sight");
    const startDay = out.length;
    const wd = new Date(startDate); wd.setDate(wd.getDate() + startDay);
    const late: Record<number, { start: number; cap: number }> = {};
    if (travel && !travel.overnight) {
      const arrive = Math.ceil((dayStart + travel.hours * 60 + 45) / 15) * 15;
      late[0] = { start: arrive, cap: Math.max(45, Math.min(baseCap - (arrive - dayStart), 19 * 60 - arrive)) };
    }
    const plan = buildPlan(asCity(c, [...sights, ...foods]), {
      days: leg.days,
      startWeekday: wd.getDay(),
      interests: [...(o.dayTrips ? (["heritage"] as Interest[]) : []), ...(wantFood ? (["food"] as Interest[]) : [])],
      pace: o.pace,
      budget: (["low", "mid", "high"] as const)[o.tier],
      pick, boost,
      // A day trip only when the city still has a full day to itself besides it
      dayTrips: o.dayTrips && !(o.group === "seniors" && o.pace === "relaxed") && leg.days - (late[0] ? 0.5 : 0) >= 2.5,
      dayStart,
      late,
      spread: 22,
    });
    for (let d = 0; d < leg.days; d++) {
      const pd = plan.days.find((x) => x.index === d);
      const stops = pd?.stops.map((s) => s.place.id) ?? [];
      stops.forEach((id) => { if (c.places.find((p) => p.id === id)?.kind === "sight") used.add(id); });
      out.push({
        city: c.id,
        stops,
        start: late[d]?.start ?? dayStart,
        travel: d === 0 ? travel : undefined,
        note: pd?.note ?? (stops.length ? undefined : "A free day. Add places from the suggestions below, or keep it for rest and wandering."),
      });
    }
  });
  return out;
}

/* ---------- Timings ---------- */

export interface Timed { place: Place; start: number; minutes: number; travel: number; walk: boolean; shut: boolean; overrun: boolean }

/** Times for a day's stops in the order given: rides between them, waiting for opening hours, sunset spots in the late afternoon. */
export function timeline(places: Place[], start: number, weekday: number): Timed[] {
  let t = start;
  let pos: [number, number] | null = null;
  return places.map((p) => {
    const travel = pos ? travelMinutes(pos, p.ll) : 0;
    const walk = pos ? isWalk(pos, p.ll) : false;
    t = Math.ceil((t + travel) / 5) * 5;
    const minutes = p.kind === "food" && p.meals?.includes("l") && !p.meals.includes("b") ? Math.max(p.minutes, 40) : p.minutes;
    const { opens: listed, closes } = openingHours(p);
    const late4 = 16 * 60 + 30;
    const opens = p.kind === "sight" && p.evening && t < late4 && (closes == null || late4 + minutes <= closes) && t + 120 >= late4 ? late4 : listed;
    if (opens != null && t < opens) t = opens;
    const row: Timed = { place: p, start: t, minutes, travel, walk, shut: p.closed.includes(weekday), overrun: closes != null && t + minutes > closes };
    t += minutes;
    pos = p.ll;
    return row;
  });
}

export const dateOf = (o: TripOptions, i: number) => { const d = new Date(o.start + "T00:00:00"); d.setDate(d.getDate() + i); return d; };

export function formatTime(min: number): string {
  const h = Math.floor(min / 60) % 24, m = Math.round(min % 60);
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "am" : "pm"}`;
}
export const hours = (h: number) => (h < 1 ? `${Math.round(h * 60)} min` : `${String(h).replace(".5", "½")} h`);
export const modeText = (m: Between) => (m === "train" ? "by train" : m === "flight" ? "by flight" : "by road");

/* ---------- Cost ---------- */

const FALLBACK = { stay: [700, 2500, 9000], food: [400, 1000, 2800], transport: [250, 700, 2000] };

export interface CostLine { key: string; label: string; amount: number; note: string }

export function tripCost(o: TripOptions, days: TripDay[], cities: PlanCity[]) {
  const byId = (id: string) => cities.find((c) => c.id === id)!;
  const t = o.tier, adults = Math.max(1, o.adults), kids = o.kids, people = adults + kids;
  let stay = 0, food = 0, local = 0, tickets = 0, travel = 0, unknown = 0;
  days.forEach((d, i) => {
    const c = byId(d.city);
    if (!c) return;
    const k = c.costs ?? FALLBACK;
    const next = days[i + 1];
    // A night in this city, unless it is the last day or tonight is spent on a train
    if (i < days.length - 1 && !next?.travel?.overnight) stay += Math.ceil(adults / 2) * 2 * k.stay[t] * (adults === 1 ? 0.8 : 1);
    food += k.food[t] * (adults + kids * 0.6);
    if (!d.travel?.day) local += o.around === "cab" ? Math.ceil(people / 4) * [2200, 2800, 4500][t] : k.transport[t] * (people >= 3 ? people * 0.8 : people);
    for (const id of d.stops) {
      const p = c.places.find((x) => x.id === id);
      if (!p || p.kind !== "sight") continue;
      if (p.cost == null) unknown++;
      else tickets += p.cost * (adults + kids * 0.5);
    }
    if (d.travel) travel += d.travel.mode === "road" && t === 2 ? d.travel.fare * Math.min(people, 4) * Math.ceil(people / 4) : d.travel.fare * people;
  });
  const lines: CostLine[] = [
    { key: "stay", label: "Stay", amount: stay, note: `${Math.ceil(adults / 2)} room${adults > 2 ? "s" : ""}, ${TIERS[t].label.toLowerCase()} level` },
    { key: "food", label: "Food", amount: food, note: "Three meals and snacks a day" },
    { key: "local", label: "Getting around", amount: local, note: o.around === "cab" ? "A cab with driver each day" : "Autos, metro and short cab rides" },
    { key: "tickets", label: "Tickets", amount: tickets, note: unknown ? `Plus ${unknown} place${unknown > 1 ? "s" : ""} with unverified prices` : "Indian visitor prices, kids at about half" },
    { key: "travel", label: "Between cities", amount: travel, note: "Trains, flights or road, one way each" },
  ].map((l) => ({ ...l, amount: round(l.amount, 50) }));
  const total = lines.reduce((a, l) => a + l.amount, 0);
  return { lines, total, perPerson: round(total / people, 50), perDay: round(total / Math.max(1, days.length), 50) };
}

/* ---------- Tips ---------- */

export interface Tip { tone: "good" | "warn" | "info"; text: string }

export function tripTips(o: TripOptions, days: TripDay[], cities: PlanCity[]): Tip[] {
  const tips: Tip[] = [];
  const byId = (id: string) => cities.find((c) => c.id === id)!;
  const seen = new Set<string>();
  days.forEach((d, i) => {
    const c = byId(d.city);
    if (!c) return;
    const date = dateOf(o, i), m = date.getMonth();
    if (!seen.has(c.id)) {
      seen.add(c.id);
      if (c.avoid.includes(m)) tips.push({ tone: "warn", text: `${MONTHS[m]} is a hard month in ${c.name}. ${c.climateNote}` });
      else if (c.best.includes(m)) tips.push({ tone: "good", text: `${MONTHS[m]} is one of the best months for ${c.name}.` });
      for (const f of c.festivals) if (f.months.includes(m)) tips.push({ tone: "info", text: `${f.name} in ${c.name}: ${f.when}. Check this year's dates; it is worth planning around.` });
    }
    const places = d.stops.map((id) => c.places.find((p) => p.id === id)).filter((p): p is Place => !!p);
    const tl = timeline(places, d.start, date.getDay());
    for (const s of tl) if (s.shut) tips.push({ tone: "warn", text: `Day ${i + 1}: ${s.place.name} is closed on ${date.toLocaleDateString("en-IN", { weekday: "long" })}. Move it to another day.` });
    for (const s of tl) if (s.overrun && !s.shut) tips.push({ tone: "warn", text: `Day ${i + 1}: you'd reach ${s.place.name} close to closing time. Drag it earlier.` });
    const end = tl.at(-1);
    if (end && end.start + end.minutes > 22 * 60 + 30) tips.push({ tone: "warn", text: `Day ${i + 1} runs past 10:30 pm. Remove a stop or move one to a quieter day.` });
    if (d.travel && d.travel.mode === "road" && d.travel.hours > 9) tips.push({ tone: "warn", text: `The road from ${byId(d.travel.from).name} to ${c.name} is about ${hours(d.travel.hours)}. A train or flight may save a day.` });
  });
  if (o.legs.length > 1 && days.length / o.legs.length < 2) tips.push({ tone: "info", text: "That's a fast route: under two days a city. Dropping one city gives the others room to breathe." });
  return tips;
}

/* ---------- Saving and sharing ---------- */

export interface SavedTrip { id: string; name: string; saved: number; o: TripOptions; days: TripDay[] }

export function encodeTrip(o: TripOptions, days: TripDay[]): string {
  const json = JSON.stringify({ v: 1, o, d: days.map((d) => [d.city, d.stops, d.start, d.travel ? 1 : 0, d.note ?? ""]) });
  const bytes = new TextEncoder().encode(json);
  let bin = "";
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export function decodeTrip(s: string, cities: PlanCity[]): { o: TripOptions; days: TripDay[] } | null {
  try {
    const bin = atob(s.replace(/-/g, "+").replace(/_/g, "/"));
    const json = JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, (ch) => ch.charCodeAt(0))));
    const o = json.o as TripOptions;
    const byId = (id: string) => cities.find((c) => c.id === id);
    const days: TripDay[] = [];
    for (const [city, stops, start, hasTravel, note] of json.d as [string, string[], number, number, string][]) {
      if (!byId(city)) continue;
      const prev = days.at(-1);
      const travel = hasTravel && prev && byId(prev.city) ? transfer(byId(prev.city)!, byId(city)!, o.between, o) : undefined;
      days.push({ city, stops: stops.filter((id) => byId(city)!.places.some((p) => p.id === id)), start, travel, note: note || undefined });
    }
    return days.length ? { o, days } : null;
  } catch {
    return null;
  }
}

export function tripText(o: TripOptions, days: TripDay[], cities: PlanCity[]): string {
  const byId = (id: string) => cities.find((c) => c.id === id)!;
  const names = [...new Set(days.map((d) => byId(d.city).name))];
  return `${names.join(" → ")} · ${days.length} days\n\n` + days.map((d, i) => {
    const c = byId(d.city), date = dateOf(o, i);
    const places = d.stops.map((id) => c.places.find((p) => p.id === id)).filter((p): p is Place => !!p);
    const head = `Day ${i + 1}, ${date.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" })} · ${c.name}`;
    const tr = d.travel ? `\n  ${modeText(d.travel.mode)} from ${byId(d.travel.from).name}, about ${hours(d.travel.hours)}` : "";
    return head + tr + "\n" + timeline(places, d.start, date.getDay()).map((s) => `  ${formatTime(s.start)}  ${s.place.name}`).join("\n");
  }).join("\n\n");
}

/** A calendar file with one event per stop, so the plan shows up in Google or Apple Calendar. */
export function tripIcs(o: TripOptions, days: TripDay[], cities: PlanCity[]): string {
  const byId = (id: string) => cities.find((c) => c.id === id)!;
  const pad = (n: number) => String(n).padStart(2, "0");
  const stamp = (d: Date, min: number) => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(Math.floor(min / 60) % 24)}${pad(min % 60)}00`;
  const esc = (s: string) => s.replace(/[,;\\]/g, (m) => "\\" + m);
  const ev: string[] = [];
  days.forEach((d, i) => {
    const c = byId(d.city), date = dateOf(o, i);
    const places = d.stops.map((id) => c.places.find((p) => p.id === id)).filter((p): p is Place => !!p);
    timeline(places, d.start, date.getDay()).forEach((s, j) => {
      ev.push(["BEGIN:VEVENT", `UID:${o.start}-${i}-${j}-${s.place.id}@shehar`, `DTSTAMP:${stamp(new Date(), 0)}`, `DTSTART:${stamp(date, s.start)}`, `DTEND:${stamp(date, s.start + s.minutes)}`,
        `SUMMARY:${esc(s.place.name)}`, `LOCATION:${esc(`${s.place.area}, ${c.name}`)}`, `GEO:${s.place.ll[0]};${s.place.ll[1]}`, "END:VEVENT"].join("\r\n"));
    });
  });
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Shehar//Trip planner//EN", ...ev, "END:VCALENDAR"].join("\r\n");
}

/** Cities nearest to the last city on the route, for the "add next" suggestions. */
export function nearby(from: PlanCity, cities: PlanCity[], skip: string[], n = 4): PlanCity[] {
  return cities.filter((c) => c.id !== from.id && !skip.includes(c.id))
    .map((c) => ({ c, d: km(ll(from), ll(c)) }))
    .sort((a, b) => a.d - b.d).slice(0, n).map((x) => x.c);
}
export const distanceKm = (a: PlanCity, b: PlanCity) => Math.round(km(ll(a), ll(b)) * 1.3);
