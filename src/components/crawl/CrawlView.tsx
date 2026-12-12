"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { CITIES, getCity } from "@/data";
import { getGuide } from "@/data/guides";
import { buildCrawl, crawlMapsUrl, crawlPool, SLOTS, type Slot } from "@/lib/crawl";
import { formatTime } from "@/lib/planner";
import { cityLook } from "@/lib/look";
import { importList } from "@/lib/saved";
import { ShareButton, type CardData } from "../share/ShareCard";
import Thumb from "../explore/Thumb";
import Heart from "../saved/Heart";

const MiniMap = dynamic(() => import("../tools/MiniMap"), { ssr: false, loading: () => <div className="h-full animate-pulse bg-[var(--paper2)]" /> });

const BUDGETS = [200, 400, 700, 1200];
const STEP = ["#f06a4a", "#e8553f", "#d9462b", "#c23a6e", "#9b3fb0", "#6c4fd0"];

/** Street food crawl builder: pick a city, a time, a budget and a number of stops; get a walkable route. */
export default function CrawlView() {
  const params = useSearchParams();
  const router = useRouter();
  const read = (k: string, d: string) => params.get(k) ?? d;
  const [cityId, setCityId] = useState(read("city", "jaipur"));
  const [slot, setSlot] = useState<Slot>((["morning", "lunch", "evening"] as const).find((s) => s === params.get("t")) ?? "evening");
  const [budget, setBudget] = useState(Number(read("b", "400")) || 400);
  const [stops, setStops] = useState(Math.min(6, Math.max(3, Number(read("n", "4")) || 4)));
  const [dish, setDish] = useState<string>(read("dish", ""));
  const [cafes, setCafes] = useState(params.get("cafes") === "1");
  const [seed, setSeed] = useState(Number(read("seed", "0")) || 0);
  const [here, setHere] = useState<[number, number] | null>(null);
  const [locating, setLocating] = useState(false);
  const [savedTo, setSavedTo] = useState(false);

  const city = getCity(cityId) ?? CITIES[0];
  const guide = getGuide(city.id);
  const look = cityLook(city);
  const poolSize = useMemo(() => crawlPool(getCity(cityId) ?? CITIES[0], slot, cafes).length, [cityId, slot, cafes]);
  const crawl = useMemo(() => buildCrawl(getCity(cityId) ?? CITIES[0], { budget, stops, slot, from: here, dish: dish || null, cafes, seed }), [cityId, budget, stops, slot, here, dish, cafes, seed]);

  // Keep the settings in the address so the link can be shared
  const sync = (patch: Record<string, string | number | boolean>) => {
    const q = new URLSearchParams({ city: city.id, t: slot, b: String(budget), n: String(stops), ...(dish ? { dish } : {}), ...(cafes ? { cafes: "1" } : {}), ...(seed ? { seed: String(seed) } : {}) });
    for (const [k, v] of Object.entries(patch)) { if (v === "" || v === false || v === 0) q.delete(k); else q.set(k, v === true ? "1" : String(v)); }
    router.replace(`/crawl?${q}`, { scroll: false });
    setSavedTo(false);
  };

  const locate = () => {
    if (!navigator.geolocation) return;
    setLocating(true);
    navigator.geolocation.getCurrentPosition((p) => { setHere([p.coords.latitude, p.coords.longitude]); setLocating(false); }, () => setLocating(false), { timeout: 12000 });
  };

  const card = (): CardData => ({
    eyebrow: `Street food crawl · ${city.name}`,
    title: `${SLOTS[slot].label} crawl, ${crawl.stops.length} stops`,
    subtitle: `${formatTime(SLOTS[slot].start)} to ${formatTime(crawl.end)} · ${crawl.km.toFixed(1)} km`,
    color: look.color,
    signature: look.signature,
    rows: crawl.stops.map((s) => ({ label: s.order[0] ? `${s.place.name}: ${s.order[0]}` : s.place.name, value: `₹${s.cost}` })),
    total: `₹${crawl.total} per person`,
    path: `/crawl?${params.toString() || `city=${city.id}`}`,
    text: `Street food crawl in ${city.name}, ₹${crawl.total} each:`,
    file: `shehar-crawl-${city.id}`,
  });

  return (
    <div className="mx-auto max-w-[1180px] px-[max(5vw,20px)] pb-24">
      {/* Settings */}
      <div className="relative z-10 -mt-8 grid gap-4 rounded-[26px] bg-[var(--card)] p-4 shadow-[0_24px_60px_-30px_rgba(12,58,66,.6)] ring-1 ring-[var(--line)] md:grid-cols-2 md:p-6 lg:grid-cols-[1fr_1.3fr_1.3fr_1fr]">
        <Field label="City">
          <select value={city.id} onChange={(e) => { setCityId(e.target.value); setDish(""); setHere(null); sync({ city: e.target.value, dish: "" }); }}
            className="min-h-12 w-full rounded-2xl border border-[var(--line2)] bg-[var(--paper)] px-3 text-[15.5px] font-semibold">
            {[...CITIES].sort((a, b) => a.name.localeCompare(b.name)).map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </Field>
        <Field label="When">
          <Seg options={(Object.keys(SLOTS) as Slot[]).map((s) => [s, SLOTS[s].label])} value={slot} onChange={(s) => { setSlot(s); sync({ t: s }); }} />
        </Field>
        <Field label="Budget per person">
          <Seg options={BUDGETS.map((b) => [String(b), `₹${b}`])} value={String(budget)} onChange={(b) => { setBudget(+b); sync({ b }); }} />
        </Field>
        <Field label="Stops">
          <div className="flex min-h-12 items-center justify-between rounded-2xl border border-[var(--line2)] bg-[var(--paper)] px-1.5">
            <button aria-label="Fewer stops" disabled={stops <= 3} onClick={() => { setStops(stops - 1); sync({ n: stops - 1 }); }} className="grid h-9 w-9 place-items-center rounded-xl text-[22px] font-semibold hover:bg-[var(--card)] disabled:opacity-30">−</button>
            <span className="num text-[18px] font-semibold">{stops}</span>
            <button aria-label="More stops" disabled={stops >= 6} onClick={() => { setStops(stops + 1); sync({ n: stops + 1 }); }} className="grid h-9 w-9 place-items-center rounded-xl text-[22px] font-semibold hover:bg-[var(--card)] disabled:opacity-30">+</button>
          </div>
        </Field>
        <div className="flex flex-wrap items-center gap-2 md:col-span-2 lg:col-span-4">
          {guide?.dishes.length ? (
            <select value={dish} onChange={(e) => { setDish(e.target.value); sync({ dish: e.target.value }); }} aria-label="Must-try dish"
              className="min-h-11 rounded-full border border-[var(--line2)] bg-[var(--paper)] px-4 text-[14.5px] font-medium">
              <option value="">Any dishes</option>
              {guide.dishes.map((d) => <option key={d.id} value={d.id}>Must try: {d.name}</option>)}
            </select>
          ) : null}
          <button className="chip" aria-pressed={cafes} onClick={() => { setCafes(!cafes); sync({ cafes: !cafes }); }}>Include cafes</button>
          <button className="chip" aria-pressed={!!here} onClick={() => (here ? setHere(null) : locate())}>{locating ? "Finding you…" : here ? "Starting from you" : "Start from my location"}</button>
          <span className="ml-auto text-[13px] text-[var(--mute)]">{poolSize} stalls open at this time in {city.name}</span>
        </div>
      </div>

      {!crawl.stops.length ? (
        <p className="py-16 text-center text-[16px] text-[var(--ink2)]">No stalls fit that time and budget in {city.name}. Try a bigger budget or another time of day.</p>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
          <div>
            {/* Totals */}
            <motion.div key={`${city.id}${crawl.total}${crawl.stops.length}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              className="grid grid-cols-3 overflow-hidden rounded-[22px] text-white" style={{ background: `linear-gradient(120deg, #f06a4a, #c23a6e 60%, #6c4fd0)` }}>
              {[["Per person", `₹${crawl.total}`], ["On foot", `${crawl.km.toFixed(1)} km`], ["Takes", `${Math.round(((crawl.end - SLOTS[slot].start) / 60) * 2) / 2} hrs`]].map(([l, v], i) => (
                <div key={l} className={`px-4 py-4 md:px-5 ${i ? "border-l border-white/20" : ""}`}>
                  <p className="text-[12px] font-semibold tracking-[.12em] text-white/80 uppercase">{l}</p>
                  <p className="font-display num mt-1 text-[34px] leading-none md:text-[40px]">{v}</p>
                </div>
              ))}
            </motion.div>
            {crawl.short && <p className="mt-3 text-[14px] text-[#8a5a00]">Only {crawl.stops.length} stalls fit this budget and time. A bigger budget adds more.</p>}

            {/* Route */}
            <ol className="relative mt-6">
              <span aria-hidden className="absolute top-6 bottom-6 left-[21px] w-[3px] rounded-full bg-[linear-gradient(#f06a4a,#c23a6e,#6c4fd0)] opacity-40" />
              <AnimatePresence initial={false} mode="popLayout">
                {crawl.stops.map((s, i) => (
                  <motion.li key={s.place.id} layout initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ delay: i * 0.05 }} className="relative pb-4 pl-14">
                    <span className="num absolute top-3 left-0 grid h-[45px] w-[45px] place-items-center rounded-full border-[3px] border-[var(--paper)] text-[17px] font-bold text-white shadow-md" style={{ background: STEP[i] }}>{i + 1}</span>
                    {s.travel > 0 && <p className="mb-1.5 text-[12.5px] font-medium text-[var(--mute)]">{s.walk ? "Walk" : "Auto"} {s.travel} min</p>}
                    <div className="relative">
                      <Link href={`/${city.id}?place=${s.place.id}`} className="flex gap-3 rounded-[20px] bg-[var(--card)] p-2 ring-1 ring-[var(--line)] transition-shadow hover:shadow-[0_14px_30px_-18px_rgba(12,58,66,.5)]">
                        <Thumb place={s.place} width={240} showDish={false} className="h-[86px] w-[86px] shrink-0 rounded-[14px]" />
                        <span className="flex min-w-0 flex-1 flex-col py-0.5 pr-10">
                          <span className="num text-[12px] font-semibold text-[var(--accent)]">{formatTime(s.start)}</span>
                          <span className="line-clamp-1 text-[15.5px] font-semibold">{s.place.name}</span>
                          <span className="line-clamp-1 text-[13px] text-[var(--ink2)]">{s.order.length ? `Order: ${s.order.join(", ")}` : s.place.area}</span>
                          <span className="num mt-auto text-[14px] font-semibold">₹{s.cost}{s.guessed && <span className="ml-1.5 text-[12px] font-medium text-[#8a5a00]">rough guess</span>}</span>
                        </span>
                      </Link>
                      <Heart city={city.id} place={s.place.id} name={s.place.name} size="sm" className="absolute top-2 right-2" />
                    </div>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ol>

            <div className="mt-2 flex flex-wrap gap-2.5">
              <button className="btn-primary" onClick={() => { setSeed(seed + 1); sync({ seed: seed + 1 }); }}>
                <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5" /></svg>
                Shuffle stalls
              </button>
              <a className="btn-ghost" target="_blank" rel="noopener" href={crawlMapsUrl(city, crawl)}>Walk it in Google Maps ↗</a>
              <ShareButton card={card} />
              <button className="btn-ghost" disabled={savedTo} onClick={() => { importList(`${city.name} food crawl`, crawl.stops.map((s) => ({ city: city.id, place: s.place.id }))); setSavedTo(true); }}>
                {savedTo ? "Saved as a list" : "Save as a list"}
              </button>
            </div>
            <p className="mt-5 text-[12.5px] leading-relaxed text-[var(--mute)]">Prices are per person for a plate or two at each stop. At sit-down places we count one shared dish, about half a meal. Stalls without a known price are counted at ₹120. Hours are checked against the start time.</p>
          </div>

          <div className="order-first h-[300px] overflow-hidden rounded-[26px] ring-1 ring-[var(--line)] lg:order-none lg:sticky lg:top-4 lg:h-[600px]">
            <MiniMap className="h-full" route me={here} maxZoom={16}
              points={crawl.stops.map((s, i) => ({ id: s.place.id, ll: s.place.ll, label: s.place.name, num: i + 1, color: STEP[i] }))} />
          </div>
        </div>
      )}
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <div><p className="eyebrow mb-1.5">{label}</p>{children}</div>;
}

function Seg<T extends string>({ options, value, onChange }: { options: [T, string][]; value: T; onChange: (v: T) => void }) {
  return (
    <div role="radiogroup" className="grid min-h-12 gap-1 rounded-2xl border border-[var(--line2)] bg-[var(--paper)] p-1" style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}>
      {options.map(([k, l]) => (
        <button key={k} role="radio" aria-checked={value === k} onClick={() => onChange(k)}
          className={`relative rounded-xl px-1 text-[14px] font-semibold transition-colors ${value === k ? "text-white" : "text-[var(--ink2)] hover:bg-[var(--card)]"}`}>
          {value === k && <motion.span layoutId={`seg-${options.map((o) => o[0]).join("")}`} className="absolute inset-0 rounded-xl bg-[var(--ink)]" transition={{ type: "spring", stiffness: 500, damping: 40 }} />}
          <span className="num relative">{l}</span>
        </button>
      ))}
    </div>
  );
}
