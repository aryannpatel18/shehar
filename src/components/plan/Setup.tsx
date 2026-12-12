"use client";

import { AnimatePresence, Reorder, motion, useDragControls } from "framer-motion";
import { useState } from "react";
import type { PlanCity } from "@/lib/planData";
import { distanceKm, GROUPS, INTERESTS, MONTHS, nearby, TIERS, type TripLeg, type TripOptions } from "@/lib/trip";

const MAX_DAYS = 30;

/** Every option of the trip planner on one page: route, dates, people, budget, interests and travel style. */
export default function Setup({ o, set, cities, onBuild }: {
  o: TripOptions;
  set: (f: (o: TripOptions) => TripOptions) => void;
  cities: PlanCity[];
  onBuild: () => void;
}) {
  const [q, setQ] = useState("");
  const byId = (id: string) => cities.find((c) => c.id === id)!;
  const total = o.legs.reduce((a, l) => a + l.days, 0);
  const last = o.legs.at(-1) && byId(o.legs.at(-1)!.city);
  const inRoute = o.legs.map((l) => l.city);
  const found = q.trim() ? cities.filter((c) => !inRoute.includes(c.id) && `${c.name} ${c.state}`.toLowerCase().includes(q.trim().toLowerCase())).slice(0, 6) : [];
  const next = last ? nearby(last, cities, inRoute, 5) : cities.filter((c) => !inRoute.includes(c.id)).slice(0, 8);
  const month = new Date(o.start + "T00:00:00").getMonth();
  const inSeason = cities.filter((c) => c.best.includes(month) && !inRoute.includes(c.id)).slice(0, 8);

  const add = (id: string) => { set((x) => ({ ...x, legs: [...x.legs, { city: id, days: 2 }] })); setQ(""); };
  const setLegs = (legs: TripLeg[]) => set((x) => ({ ...x, legs }));
  const perDay = (tier: number) => {
    const ks = o.legs.map((l) => byId(l.city).costs).filter(Boolean) as NonNullable<PlanCity["costs"]>[];
    if (!ks.length) return null;
    const avg = (k: "stay" | "food" | "transport") => ks.reduce((a, c) => a + c[k][tier], 0) / ks.length;
    return Math.round((avg("stay") + avg("food") + avg("transport")) / 50) * 50;
  };

  return (
    <div className="pb-40">
      <Step n={1} title="Where to?" sub="Add one city or a whole route. Drag to change the order.">
        <Reorder.Group axis="y" values={o.legs} onReorder={setLegs} className="space-y-2.5">
          <AnimatePresence initial={false}>
            {o.legs.map((l, i) => (
              <LegRow key={l.city} leg={l} i={i} city={byId(l.city)} prev={i ? byId(o.legs[i - 1].city) : null}
                onDays={(d) => setLegs(o.legs.map((x) => (x === l ? { ...x, days: d } : x)))}
                onRemove={() => setLegs(o.legs.filter((x) => x !== l))} />
            ))}
          </AnimatePresence>
        </Reorder.Group>

        <div className="relative mt-3">
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={o.legs.length ? "Add another city…" : "Search a city: Jaipur, Goa, Leh…"} aria-label="Add a city"
            className="h-14 w-full rounded-[16px] border-2 border-dashed border-[var(--line2)] bg-[var(--card)] px-5 text-[17px] outline-none transition-colors placeholder:text-[var(--mute)] focus:border-solid focus:border-[var(--ink)]" />
          {found.length > 0 && (
            <ul className="absolute inset-x-0 top-[calc(100%+6px)] z-20 overflow-hidden rounded-[16px] bg-[var(--card)] shadow-[0_24px_60px_-20px_rgba(0,0,0,.45)] ring-1 ring-[var(--line)]">
              {found.map((c) => (
                <li key={c.id}><button onClick={() => add(c.id)} className="flex w-full items-center gap-3 px-5 py-3.5 text-left hover:bg-[var(--paper2)]">
                  <span className="h-3 w-3 rounded-full" style={{ background: c.color }} /><b className="font-medium">{c.name}</b><span className="text-sm text-[var(--mute)]">{c.state}</span>
                  {last && <span className="num ml-auto text-sm text-[var(--mute)]">{distanceKm(last, c).toLocaleString("en-IN")} km</span>}
                </button></li>
              ))}
            </ul>
          )}
        </div>
        <p className="mt-4 text-[13px] font-semibold tracking-[.12em] text-[var(--mute)] uppercase">{last ? `Close to ${last.name}` : "Popular"}</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {next.map((c) => (
            <button key={c.id} onClick={() => add(c.id)} className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[var(--card)] py-1.5 pr-4 pl-1.5 text-[14.5px] font-medium ring-1 ring-[var(--line2)] transition-transform hover:-translate-y-0.5 hover:ring-[var(--ink)]">
              <span className="grid h-7 w-7 place-items-center rounded-full text-white" style={{ background: c.color }}>+</span>{c.name}
              {last && <span className="num text-[13px] font-normal text-[var(--mute)]">{distanceKm(last, c)} km</span>}
            </button>
          ))}
        </div>
        {inSeason.length > 0 && (
          <>
            <p className="mt-4 text-[13px] font-semibold tracking-[.12em] text-[var(--mute)] uppercase">At their best in {MONTHS[month]}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {inSeason.map((c) => <button key={c.id} onClick={() => add(c.id)} className="chip chip-sm">+ {c.name}</button>)}
            </div>
          </>
        )}
      </Step>

      <Step n={2} title="When, and who's coming?">
        <div className="flex flex-wrap items-end gap-4">
          <label className="block">
            <span className="field-label !mt-0">First day</span>
            <input type="date" className="field" value={o.start} onChange={(e) => e.target.value && set((x) => ({ ...x, start: e.target.value }))} />
          </label>
          <Counter label="Adults" value={o.adults} min={1} max={12} onChange={(v) => set((x) => ({ ...x, adults: v }))} />
          <Counter label="Kids" value={o.kids} min={0} max={8} onChange={(v) => set((x) => ({ ...x, kids: v }))} />
        </div>
        <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
          {GROUPS.map((g) => (
            <Card key={g.id} on={o.group === g.id} onClick={() => set((x) => ({ ...x, group: g.id, adults: g.adults, kids: g.kids, ...(g.id === "seniors" ? { pace: "relaxed" as const } : {}) }))}>
              <b className="block text-[15.5px] leading-tight font-semibold">{g.label}</b>
            </Card>
          ))}
        </div>
      </Step>

      <Step n={3} title="Budget" sub="Per person, per day, for stay, food and getting around in the cities you picked.">
        <div className="grid gap-2.5 sm:grid-cols-3">
          {TIERS.map((t, i) => {
            const p = perDay(i);
            return (
              <Card key={t.label} on={o.tier === i} onClick={() => set((x) => ({ ...x, tier: i as 0 | 1 | 2 }))}>
                <span className="flex items-baseline justify-between gap-2"><b className="font-display text-[26px] leading-none font-normal">{t.label}</b>{p && <span className="pc-acc num text-[15px] font-semibold text-[var(--accent)]">~₹{p.toLocaleString("en-IN")}</span>}</span>
                <span className="pc-mute mt-2 block text-[13.5px] leading-snug text-[var(--mute)]">{t.sub}</span>
              </Card>
            );
          })}
        </div>
      </Step>

      <Step n={4} title="What do you love?" sub="Pick as many as you like. The plan leans towards these.">
        <div className="flex flex-wrap gap-2">
          {INTERESTS.map((it) => (
            <button key={it.id} className="chip !min-h-11 !px-4" aria-pressed={o.interests.includes(it.id)}
              onClick={() => set((x) => ({ ...x, interests: x.interests.includes(it.id) ? x.interests.filter((y) => y !== it.id) : [...x.interests, it.id] }))}>{it.label}</button>
          ))}
        </div>
      </Step>

      <Step n={5} title="Travel style">
        <Seg label="Pace" value={o.pace} onChange={(v) => set((x) => ({ ...x, pace: v }))} options={[["relaxed", "Relaxed", "~5 h of sights"], ["balanced", "Balanced", "~6½ h"], ["packed", "Packed", "~7½ h"]]} />
        <Seg label="Start the day" value={o.wake} onChange={(v) => set((x) => ({ ...x, wake: v }))} options={[["early", "Early bird", "7:30 am"], ["normal", "Normal", "9 am"], ["late", "Late riser", "10:30 am"]]} />
        {o.legs.length > 1 && <Seg label="Between cities" value={o.between} onChange={(v) => set((x) => ({ ...x, between: v }))} options={[["train", "Train", "Night trains on long hops"], ["flight", "Fly", "Where there's an airport"], ["road", "Road trip", "Bus or car"]]} />}
        <Seg label="Around town" value={o.around} onChange={(v) => set((x) => ({ ...x, around: v }))} options={[["auto", "Autos & walking", "Cheapest"], ["cab", "Cab for the day", "Car with driver"]]} />
        <div className="mt-5 flex flex-wrap gap-2.5">
          <Toggle on={o.meals} onClick={() => set((x) => ({ ...x, meals: !x.meals }))}>Plan meals and snack stops</Toggle>
          <Toggle on={o.dayTrips} onClick={() => set((x) => ({ ...x, dayTrips: !x.dayTrips }))}>Allow day trips out of town</Toggle>
        </div>
      </Step>

      <div className="fixed inset-x-0 bottom-0 z-30 px-3 pb-[max(12px,env(safe-area-inset-bottom))] md:px-6">
        <div className="mx-auto flex max-w-[1100px] items-center justify-between gap-3 rounded-full bg-[var(--night)] py-2 pr-2 pl-6 text-white shadow-[0_24px_60px_-20px_rgba(0,0,0,.6)]">
          <span className="min-w-0 truncate text-[15px]">
            {o.legs.length ? <><b className="font-semibold">{o.legs.map((l) => byId(l.city).name).join(" → ")}</b><span className="text-white/75"> · {total} day{total > 1 ? "s" : ""}</span></> : "Add a city to start"}
          </span>
          <button disabled={!o.legs.length} onClick={onBuild} className="min-h-12 shrink-0 rounded-full bg-[var(--brass-lt)] px-6 font-semibold text-[var(--ink)] transition-colors hover:bg-white disabled:cursor-not-allowed disabled:bg-white/15 disabled:text-white/70">Build my trip →</button>
        </div>
      </div>
      {total > MAX_DAYS && <p className="mt-6 text-sm text-[var(--accent)]">That&apos;s over {MAX_DAYS} days; the plan will get long. It still works.</p>}
    </div>
  );
}

function LegRow({ leg, i, city, prev, onDays, onRemove }: { leg: TripLeg; i: number; city: PlanCity; prev: PlanCity | null; onDays: (d: number) => void; onRemove: () => void }) {
  const drag = useDragControls();
  return (
    <Reorder.Item value={leg} dragListener={false} dragControls={drag} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -20 }}
      className="relative flex items-center gap-3 overflow-hidden rounded-[16px] bg-[var(--card)] py-2.5 pr-2.5 pl-2 ring-1 ring-[var(--line)]">
      <button aria-label={`Drag ${city.name}`} onPointerDown={(e) => drag.start(e)} className="grid h-11 w-8 shrink-0 cursor-grab touch-none place-items-center text-[var(--mute)] active:cursor-grabbing">
        <svg width="12" height="18" viewBox="0 0 12 18" fill="currentColor"><circle cx="3" cy="3" r="1.6" /><circle cx="9" cy="3" r="1.6" /><circle cx="3" cy="9" r="1.6" /><circle cx="9" cy="9" r="1.6" /><circle cx="3" cy="15" r="1.6" /><circle cx="9" cy="15" r="1.6" /></svg>
      </button>
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full font-semibold text-white" style={{ background: city.color }}>{i + 1}</span>
      <span className="min-w-0 flex-1">
        <b className="font-display block truncate text-[24px] leading-none font-normal">{city.name}</b>
        <span className="mt-1 block truncate text-[13px] text-[var(--mute)]">{prev ? `${distanceKm(prev, city).toLocaleString("en-IN")} km from ${prev.name}` : city.state}</span>
      </span>
      <span className="inline-flex shrink-0 items-center rounded-full bg-[var(--paper2)]">
        <button aria-label="Fewer days" className="h-10 w-9 text-xl text-[var(--ink2)]" onClick={() => onDays(Math.max(1, leg.days - 1))}>−</button>
        <b className="num w-[3.6em] text-center text-[14.5px] font-semibold">{leg.days} day{leg.days > 1 ? "s" : ""}</b>
        <button aria-label="More days" className="h-10 w-9 text-xl text-[var(--ink2)]" onClick={() => onDays(Math.min(10, leg.days + 1))}>+</button>
      </span>
      <button aria-label={`Remove ${city.name}`} onClick={onRemove} className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-[20px] text-[var(--mute)] hover:bg-[var(--paper2)] hover:text-[var(--accent)]">×</button>
    </Reorder.Item>
  );
}

function Step({ n, title, sub, children }: { n: number; title: string; sub?: string; children: React.ReactNode }) {
  return (
    <motion.section initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }} className="mt-12">
      <h2 className="flex items-baseline gap-4 border-b border-[var(--line)] pb-3"><span className="eyebrow num !text-[var(--accent)]">0{n}</span><span className="font-display text-[clamp(28px,3.4vw,38px)] leading-none">{title}</span></h2>
      {sub && <p className="mt-3 text-[15px] text-[var(--mute)]">{sub}</p>}
      <div className="mt-5">{children}</div>
    </motion.section>
  );
}

function Card({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button onClick={onClick} aria-pressed={on}
      className={`rounded-[16px] p-4 text-left transition-all duration-300 ${on ? "bg-[var(--night)] text-white ring-2 ring-[var(--night)] pc-on" : "bg-[var(--card)] ring-1 ring-[var(--line2)] hover:ring-[var(--ink2)]"}`}>
      {children}
    </button>
  );
}

function Seg<T extends string>({ label, value, onChange, options }: { label: string; value: T; onChange: (v: T) => void; options: [T, string, string][] }) {
  return (
    <div className="mt-5 first:mt-0">
      <span className="field-label !mt-0">{label}</span>
      <div className="grid gap-2 rounded-[18px] bg-[var(--paper2)] p-1.5" style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}>
        {options.map(([k, l, sub]) => (
          <button key={k} onClick={() => onChange(k)} aria-pressed={value === k}
            className={`rounded-[13px] px-3 py-2.5 text-left transition-all ${value === k ? "bg-[var(--card)] shadow-[0_6px_18px_-8px_rgba(0,0,0,.35)]" : "hover:bg-white/50"}`}>
            <b className="block text-[15px] leading-tight font-semibold">{l}</b>
            <span className="mt-0.5 block text-[12.5px] leading-tight text-[var(--mute)]">{sub}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function Toggle({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button onClick={onClick} role="switch" aria-checked={on} className="inline-flex min-h-11 items-center gap-3 rounded-full bg-[var(--card)] py-1.5 pr-4 pl-1.5 text-[14.5px] font-medium ring-1 ring-[var(--line2)]">
      <span className={`relative h-7 w-12 rounded-full transition-colors ${on ? "bg-[var(--cafe)]" : "bg-[var(--line2)]"}`}><span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-[left] ${on ? "left-6" : "left-1"}`} /></span>
      {children}
    </button>
  );
}

function Counter({ label, value, min, max, onChange }: { label: string; value: number; min: number; max: number; onChange: (v: number) => void }) {
  return (
    <div>
      <span className="field-label !mt-0">{label}</span>
      <span className="field inline-flex items-center gap-1 !px-1">
        <button aria-label={`Fewer ${label.toLowerCase()}`} className="h-10 w-10 text-xl text-[var(--ink2)]" onClick={() => onChange(Math.max(min, value - 1))}>−</button>
        <b className="num w-8 text-center font-semibold">{value}</b>
        <button aria-label={`More ${label.toLowerCase()}`} className="h-10 w-10 text-xl text-[var(--ink2)]" onClick={() => onChange(Math.min(max, value + 1))}>+</button>
      </span>
    </div>
  );
}
