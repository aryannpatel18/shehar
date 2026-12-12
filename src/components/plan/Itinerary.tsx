"use client";

import { AnimatePresence, Reorder, motion, useDragControls } from "framer-motion";
import { useState } from "react";
import type { Place } from "@/data/types";
import { km } from "@/lib/geo";
import type { PlanCity } from "@/lib/planData";
import { dateOf, formatTime, hours, matches, modeText, timeline, type Timed, type TripDay, type TripOptions } from "@/lib/trip";

const MODE_LABEL = { train: "Train", flight: "Flight", road: "Road" } as const;

/** One day of the trip: its stops in order, draggable, with timings worked out from whatever order the visitor picks. */
export function DayCard({ o, days, i, cities, active, onActive, onChange, hover, onHover }: {
  o: TripOptions;
  days: TripDay[];
  i: number;
  cities: PlanCity[];
  active: boolean;
  onActive: () => void;
  onChange: (days: TripDay[]) => void;
  hover: string | null;
  onHover: (id: string | null) => void;
}) {
  const d = days[i];
  const city = cities.find((c) => c.id === d.city)!;
  const prevCity = d.travel ? cities.find((c) => c.id === d.travel!.from) : null;
  const date = dateOf(o, i);
  const places = d.stops.map((id) => city.places.find((p) => p.id === id)).filter((p): p is Place => !!p);
  const tl = timeline(places, d.start, date.getDay());
  const [adding, setAdding] = useState(false);
  const sameCity = days.map((x, j) => ({ x, j })).filter(({ x, j }) => j !== i && x.city === d.city && !x.travel?.day);

  const update = (patch: Partial<TripDay>) => onChange(days.map((x, j) => (j === i ? { ...x, ...patch } : x)));
  const remove = (id: string) => update({ stops: d.stops.filter((s) => s !== id) });
  const moveTo = (id: string, j: number) => onChange(days.map((x, k) => (k === i ? { ...x, stops: x.stops.filter((s) => s !== id) } : k === j ? { ...x, stops: [...x.stops, id] } : x)));
  const tidy = () => update({ stops: bestOrder(places).map((p) => p.id) });
  const end = tl.at(-1);

  return (
    <motion.article id={`day-${i}`} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: Math.min(i, 6) * 0.05, ease: [0.2, 0.8, 0.2, 1] }}
      onClick={() => !active && onActive()}
      className={`scroll-mt-20 overflow-hidden rounded-[22px] bg-[var(--card)] transition-shadow ${active ? "shadow-[0_24px_60px_-28px_rgba(12,58,66,.55)] ring-2 ring-[var(--night)]" : "cursor-pointer ring-1 ring-[var(--line)] hover:ring-[var(--line2)]"}`}>
      <header className="flex items-center gap-3 px-5 pt-4 pb-3" style={{ background: `linear-gradient(90deg, color-mix(in srgb, ${city.color} 16%, white), white 75%)` }}>
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[14px] text-white" style={{ background: city.color }}>
          <span className="text-center leading-none"><small className="block text-[10px] font-semibold tracking-[.14em] uppercase opacity-85">Day</small><b className="num text-[20px] font-semibold">{i + 1}</b></span>
        </span>
        <span className="min-w-0 flex-1">
          <b className="font-display block truncate text-[26px] leading-none font-normal">{city.name}</b>
          <span className="mt-1 block text-[13.5px] text-[var(--ink2)]">{date.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "short" })}{end ? ` · ${formatTime(tl[0].start)} to ${formatTime(end.start + end.minutes)}` : ""}</span>
        </span>
        {!d.travel?.day && (
          <label className="no-print shrink-0 text-right" onClick={(e) => e.stopPropagation()}>
            <span className="sr-only">Start at</span>
            <select value={d.start} onChange={(e) => update({ start: +e.target.value })} className="h-9 rounded-full border border-[var(--line2)] bg-white px-2.5 text-[13.5px] font-medium">
              {Array.from({ length: 17 }, (_, k) => 6 * 60 + k * 45).concat(d.start).filter((v, k, a) => a.indexOf(v) === k).sort((a, b) => a - b).map((m) => <option key={m} value={m}>Start {formatTime(m)}</option>)}
            </select>
          </label>
        )}
      </header>

      {d.travel && prevCity && (
        <div className="mx-5 mt-1 flex items-start gap-3 rounded-[14px] bg-[#eef0ff] px-4 py-3 text-[14px] text-[#251d86]">
          <span className="mt-0.5 shrink-0 rounded-md bg-[#3a2fb8] px-2 py-1 text-[10.5px] font-bold tracking-[.12em] text-white uppercase">{MODE_LABEL[d.travel.mode]}</span>
          <span>
            <b className="font-semibold">{prevCity.name} to {city.name} {modeText(d.travel.mode)}</b>
            <span className="block text-[13.5px] text-[#3b338f]">About {hours(d.travel.hours)}, {d.travel.km.toLocaleString("en-IN")} km, ~₹{d.travel.fare.toLocaleString("en-IN")} a person{d.travel.overnight ? ". Overnight: you arrive this morning." : d.travel.day ? "." : `. Sightseeing starts around ${formatTime(d.start)}.`}</span>
            {d.travel.note && <span className="mt-0.5 block text-[13px] text-[#3b338f]/85">{d.travel.note}</span>}
          </span>
        </div>
      )}

      <div className="px-5 pt-3 pb-4">
        {d.note && <p className="mb-2 text-[14px] text-[var(--mute)]">{d.note}</p>}
        <Reorder.Group axis="y" values={d.stops} onReorder={(stops) => update({ stops })} className="relative">
          <AnimatePresence initial={false}>
            {tl.map((s, j) => (
              <StopRow key={s.place.id} s={s} j={j} prev={tl[j - 1]} hover={hover === s.place.id} onHover={onHover}
                moveTargets={sameCity.map(({ j: k }) => ({ k, label: `Day ${k + 1}` }))}
                onMove={(k) => moveTo(s.place.id, k)} onRemove={() => remove(s.place.id)} cityPlace={city} interests={o.interests} />
            ))}
          </AnimatePresence>
        </Reorder.Group>

        <div className="no-print mt-3 flex flex-wrap gap-2" onClick={(e) => e.stopPropagation()}>
          <button className="chip chip-sm !border-[var(--night)] !text-[var(--night)]" aria-expanded={adding} onClick={() => { setAdding((a) => !a); onActive(); }}>{adding ? "Close" : "+ Add a place"}</button>
          {places.length > 2 && <button className="chip chip-sm" onClick={tidy} title="Shortest route through these stops">Shortest route</button>}
          {places.length > 0 && <button className="chip chip-sm" onClick={() => update({ stops: [] })}>Clear day</button>}
        </div>
        <AnimatePresence>{adding && <AddPanel city={city} day={d} days={days} interests={o.interests} onAdd={(id) => update({ stops: [...d.stops, id] })} />}</AnimatePresence>
      </div>
    </motion.article>
  );
}

function StopRow({ s, j, prev, hover, onHover, moveTargets, onMove, onRemove, cityPlace, interests }: {
  s: Timed; j: number; prev?: Timed; hover: boolean; onHover: (id: string | null) => void;
  moveTargets: { k: number; label: string }[]; onMove: (k: number) => void; onRemove: () => void;
  cityPlace: PlanCity; interests: TripOptions["interests"];
}) {
  const drag = useDragControls();
  const p = s.place;
  const free = prev ? s.start - s.travel - (prev.start + prev.minutes) : 0;
  const tags = p.kind === "sight" ? matches(cityPlace, p, interests).slice(0, 2) : [];
  const color = p.kind === "food" ? (p.style === "cafe" ? "var(--cafe)" : "var(--food)") : "var(--sight)";
  return (
    <Reorder.Item value={p.id} dragListener={false} dragControls={drag} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, height: 0 }}
      onPointerEnter={() => onHover(p.id)} onPointerLeave={() => onHover(null)} className="relative bg-[var(--card)]">
      {(s.travel > 0 || free >= 45) && (
        <div className="ml-[74px] border-l-2 border-dotted border-[var(--line2)] py-1.5 pl-4 text-[13px] text-[var(--mute)]">
          {s.travel > 0 && <span className="block">{s.travel} min {s.walk ? "on foot" : "by auto or cab"}</span>}
          {free >= 45 && <span className="block">Free time, about {free < 60 ? `${free} min` : hours(Math.round(free / 30) / 2)}</span>}
        </div>
      )}
      <div className={`flex items-start gap-2 rounded-[14px] py-2 pr-1 transition-colors ${hover ? "bg-[var(--paper2)]" : ""}`}>
        <button aria-label={`Drag ${p.name}`} onPointerDown={(e) => drag.start(e)} className="no-print grid h-10 w-6 shrink-0 cursor-grab touch-none place-items-center text-[var(--line2)] hover:text-[var(--mute)] active:cursor-grabbing">
          <svg width="10" height="16" viewBox="0 0 12 18" fill="currentColor"><circle cx="3" cy="3" r="1.6" /><circle cx="9" cy="3" r="1.6" /><circle cx="3" cy="9" r="1.6" /><circle cx="9" cy="9" r="1.6" /><circle cx="3" cy="15" r="1.6" /><circle cx="9" cy="15" r="1.6" /></svg>
        </button>
        <time className="num w-[56px] shrink-0 pt-2 text-right text-[13.5px] font-semibold whitespace-nowrap text-[var(--ink2)]">{formatTime(s.start)}</time>
        <span className="relative mt-1.5 grid h-7 w-7 shrink-0 place-items-center rounded-full text-[12.5px] font-bold text-white ring-[3px] ring-white" style={{ background: color, color: p.kind === "sight" ? "#3a2600" : "#fff" }}>{j + 1}</span>
        <span className="min-w-0 flex-1 pt-1">
          <b className="block leading-tight font-semibold">{p.name}</b>
          <span className="mt-0.5 block text-[13.5px] text-[var(--mute)]">
            {p.kind === "food" ? mealAt(s.start, p.style === "cafe") : p.label ?? "Sight"}
            {" · "}{p.cost == null ? "price unverified" : p.cost === 0 ? "free" : `₹${p.cost.toLocaleString("en-IN")}${p.verified ? "" : "*"}`}
            {" · "}{s.minutes < 60 ? `${s.minutes} min` : hours(Math.round(s.minutes / 30) / 2)}
          </span>
          {tags.length > 0 && <span className="mt-1 flex flex-wrap gap-1">{tags.map((t) => <span key={t} className="rounded-full bg-[var(--paper2)] px-2 py-0.5 text-[11.5px] font-medium text-[var(--ink2)] capitalize">{t === "gems" ? "Hidden gem" : t === "photo" ? "Photo spot" : t}</span>)}</span>}
          {s.shut && <span className="mt-1 block text-[13px] font-semibold text-[var(--accent)]">Closed on this weekday</span>}
          {s.overrun && !s.shut && <span className="mt-1 block text-[13px] font-semibold text-[var(--accent)]">Closes before you&apos;d finish</span>}
        </span>
        <span className="no-print flex shrink-0 items-center" onClick={(e) => e.stopPropagation()}>
          {moveTargets.length > 0 && (
            <span className="relative grid h-9 w-9 place-items-center rounded-full text-[var(--mute)] hover:bg-[var(--paper2)]" title="Move to another day">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M7 4v16M3 8l4-4 4 4M17 20V4m4 12-4 4-4-4" /></svg>
              <select aria-label={`Move ${p.name} to another day`} value="" onChange={(e) => e.target.value && onMove(+e.target.value)} className="absolute inset-0 cursor-pointer opacity-0">
                <option value="">Move to…</option>
                {moveTargets.map((m) => <option key={m.k} value={m.k}>{m.label}</option>)}
              </select>
            </span>
          )}
          <button aria-label={`Remove ${p.name}`} onClick={onRemove} className="grid h-9 w-9 place-items-center rounded-full text-[19px] text-[var(--mute)] hover:bg-[var(--paper2)] hover:text-[var(--accent)]">×</button>
        </span>
      </div>
    </Reorder.Item>
  );
}

const TABS = [["sight", "Sights"], ["food", "Food & cafes"], ["gem", "Hidden gems"]] as const;

/** Places in the same city that are not in the trip yet, nearest to this day's stops first. */
function AddPanel({ city, day, days, interests, onAdd }: { city: PlanCity; day: TripDay; days: TripDay[]; interests: TripOptions["interests"]; onAdd: (id: string) => void }) {
  const [tab, setTab] = useState<(typeof TABS)[number][0]>("sight");
  const used = new Set(days.flatMap((d) => (d.city === city.id ? d.stops : [])));
  const here = day.stops.map((id) => city.places.find((p) => p.id === id)).filter((p): p is Place => !!p);
  const mid: [number, number] = here.length ? [here.reduce((a, p) => a + p.ll[0], 0) / here.length, here.reduce((a, p) => a + p.ll[1], 0) / here.length] : [city.center[1], city.center[0]];
  const list = city.places
    .filter((p) => !used.has(p.id) && (tab === "food" ? p.kind === "food" : tab === "gem" ? city.gems.includes(p.id) || p.label === "Hidden gem" : p.kind === "sight"))
    .map((p) => ({ p, d: km(mid, p.ll), fit: matches(city, p, interests).length }))
    .sort((a, b) => a.d - b.d - (b.fit - a.fit) * 1.5 - ((b.p.priority ?? 3) - (a.p.priority ?? 3)) * 0.8)
    .slice(0, 8);
  return (
    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="no-print overflow-hidden" onClick={(e) => e.stopPropagation()}>
      <div className="mt-3 rounded-[16px] bg-[var(--paper)] p-3 ring-1 ring-[var(--line)]">
        <div className="flex gap-1.5">{TABS.map(([k, l]) => <button key={k} className="chip chip-sm chip-quiet" aria-pressed={tab === k} onClick={() => setTab(k)}>{l}</button>)}</div>
        {list.length === 0 && <p className="px-1 pt-3 text-sm text-[var(--mute)]">Nothing left to add here; every one is already in your trip.</p>}
        <ul className="mt-2 divide-y divide-[var(--line)]">
          {list.map(({ p, d }) => (
            <li key={p.id} className="flex items-center gap-3 py-2">
              <span className="min-w-0 flex-1">
                <b className="block truncate text-[14.5px] font-semibold">{p.name}</b>
                <span className="block truncate text-[12.5px] text-[var(--mute)]">{p.label ?? (p.kind === "food" ? (p.style === "cafe" ? "Cafe" : "Street food") : "Sight")} · {d < 1 ? `${Math.round(d * 1000)} m away` : `${d.toFixed(1)} km away`} · {p.cost == null ? "price unverified" : p.cost === 0 ? "free" : `₹${p.cost}`}</span>
              </span>
              <button onClick={() => onAdd(p.id)} aria-label={`Add ${p.name}`} className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[var(--night)] text-[18px] text-white transition-transform hover:scale-105">+</button>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

/** What a food stop is, from the time you get there. */
function mealAt(min: number, cafe: boolean): string {
  if (min < 11 * 60) return cafe ? "Breakfast, cafe" : "Breakfast";
  if (min < 15 * 60 + 30) return cafe ? "Lunch, cafe" : "Lunch";
  if (min < 19 * 60) return cafe ? "Cafe break" : "Snack";
  return cafe ? "Dinner, cafe" : "Dinner";
}

/** Nearest-next ordering from the first stop, keeping sunset places and evening food at the end. */
function bestOrder(places: Place[]): Place[] {
  const lateOnes = places.filter((p) => p.evening);
  const rest = places.filter((p) => !p.evening);
  if (rest.length < 3) return [...rest, ...lateOnes];
  const out = [rest[0]];
  const left = rest.slice(1);
  while (left.length) {
    const at = out.at(-1)!.ll;
    left.sort((a, b) => km(at, a.ll) - km(at, b.ll));
    out.push(left.shift()!);
  }
  return [...out, ...lateOnes];
}

