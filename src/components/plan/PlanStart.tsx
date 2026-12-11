"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useState, useSyncExternalStore } from "react";
import { LandmarkShape } from "@/components/home/Landmarks";
import type { Interest } from "@/data/types";
import type { CityCard } from "@/data/upcoming";

const INTERESTS: [Interest, string][] = [["heritage", "Heritage"], ["food", "Street food"], ["museums", "Museums"], ["nature", "Nature & family"], ["spiritual", "Spiritual"]];
const BUDGETS = [["low", "Street food", "Up to ₹150 a stop"], ["mid", "Mixed", "Up to ₹450 a stop"], ["high", "Anything", "Cafes and restaurants too"]] as const;

/** The /plan page form: city, days, interests, pace and food budget, handed to the city page's planner. */
export default function PlanStart({ cities }: { cities: (CityCard & { sights: number; food: number })[] }) {
  const router = useRouter();
  const reduce = useReducedMotion();
  const [city, setCity] = useState<string | null>(null);
  const [days, setDays] = useState(2);
  const [interests, setInterests] = useState<Interest[]>(["heritage", "food"]);
  const [pace, setPace] = useState<"relaxed" | "packed">("relaxed");
  const [budget, setBudget] = useState<(typeof BUDGETS)[number][0]>("mid");
  const [start, setStart] = useState(0);
  // Dates come from the visitor's clock, so they render only in the browser
  const today = useSyncExternalStore(noop, () => new Date().toDateString(), () => null);
  const dates = today ? Array.from({ length: 14 }, (_, i) => { const d = new Date(today); d.setDate(d.getDate() + i); return d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" }); }) : [];
  const chosen = cities.find((c) => c.id === city);

  const go = () => {
    if (!city) return;
    const q = new URLSearchParams({ tab: "plan", days: String(days), i: interests.join(","), pace, budget, start: String(start) });
    router.push(`/${city}?${q}`);
  };

  return (
    <div className="mt-10">
      <Step n={1} title="Where are you going?">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {cities.map((c, i) => (
            <motion.button key={c.id} onClick={() => setCity(c.id)} aria-pressed={city === c.id}
              initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04, duration: 0.4 }}
              className={`group overflow-hidden rounded-2xl bg-white text-left shadow-[0_14px_30px_-22px_rgba(11,58,64,.6)] outline-offset-2 transition-transform hover:-translate-y-1 ${city === c.id ? "outline outline-[3px] outline-[var(--ink)]" : ""}`}>
              <div className="relative h-[92px] overflow-hidden" style={{ background: c.color }}>
                <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMax meet" className="absolute inset-x-3 bottom-0 h-[88%] w-[calc(100%-24px)] transition-transform duration-500 group-hover:-translate-y-1">
                  <LandmarkShape kind={c.signature} fill="rgba(255,255,255,.92)" shade="rgba(255,255,255,.55)" detail="rgba(0,0,0,.12)" />
                </svg>
              </div>
              <div className="p-3">
                <b className="font-display block text-[22px] leading-none">{c.name}</b>
                <span className="text-[13px] text-[var(--mute)]">{c.sights} sights, {c.food} food spots</span>
              </div>
            </motion.button>
          ))}
        </div>
      </Step>

      <Step n={2} title="How long, and what do you love?">
        <div className="flex flex-wrap items-center gap-3">
          <select aria-label="Starting on" className="field !mb-0 !w-auto" value={start} onChange={(e) => setStart(+e.target.value)}>
            {dates.length ? dates.map((d, i) => <option key={d} value={i}>{i === 0 ? `Today, ${d}` : i === 1 ? `Tomorrow, ${d}` : d}</option>) : <option value={0}>Today</option>}
          </select>
          <span className="inline-flex items-center gap-1 rounded-full border border-[var(--line)] bg-white px-1">
            <button aria-label="Fewer days" className="h-11 w-11 text-2xl font-bold" onClick={() => setDays((d) => Math.max(1, d - 1))}>−</button>
            <b className="min-w-[5em] text-center">{days} day{days > 1 ? "s" : ""}</b>
            <button aria-label="More days" className="h-11 w-11 text-2xl font-bold" onClick={() => setDays((d) => Math.min(5, d + 1))}>+</button>
          </span>
          {(["relaxed", "packed"] as const).map((p) => (
            <button key={p} className="chip" aria-pressed={pace === p} onClick={() => setPace(p)}>{p === "relaxed" ? "Relaxed pace" : "Packed days"}</button>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {INTERESTS.map(([k, l]) => (
            <button key={k} className="chip" aria-pressed={interests.includes(k)} onClick={() => setInterests((x) => (x.includes(k) ? x.filter((y) => y !== k) : [...x, k]))}>{l}</button>
          ))}
        </div>
      </Step>

      <Step n={3} title="Food budget">
        <div className="grid gap-3 sm:grid-cols-3">
          {BUDGETS.map(([k, l, sub]) => (
            <button key={k} onClick={() => setBudget(k)} aria-pressed={budget === k}
              className={`rounded-2xl border-2 bg-white p-4 text-left transition-colors ${budget === k ? "border-[var(--ink)]" : "border-[var(--line)] hover:border-[var(--mute)]"}`}>
              <b className="block">{l}</b><span className="text-sm text-[var(--mute)]">{sub}</span>
            </button>
          ))}
        </div>
      </Step>

      <div className="sticky bottom-4 z-10 mt-10 flex items-center justify-between gap-4 rounded-full bg-[var(--ink)] py-2 pr-2 pl-6 text-white shadow-2xl">
        <span className="truncate">{chosen ? `${days} day${days > 1 ? "s" : ""} in ${chosen.name}` : "Pick a city to start"}</span>
        <button disabled={!city} onClick={go} className="min-h-12 shrink-0 rounded-full bg-[var(--sight)] px-6 font-bold text-[#3a2600] transition-opacity disabled:opacity-40">Build my plan →</button>
      </div>
    </div>
  );
}

const noop = () => () => {};

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="mb-4 flex items-baseline gap-3 text-xl font-bold"><span className="font-display text-[34px] leading-none text-[var(--food)]">{n}</span>{title}</h2>
      {children}
    </section>
  );
}
