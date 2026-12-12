"use client";

import { motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import type { City, Interest } from "@/data/types";
import { buildPlan, formatTime, planToText, WEEKDAYS, type Plan, type PlanInput } from "@/lib/planner";
import { isWalk } from "@/lib/geo";

const INTERESTS: [Interest, string][] = [["heritage", "Heritage"], ["food", "Street food"], ["museums", "Museums"], ["nature", "Nature & family"], ["spiritual", "Spiritual"]];

export interface PlannerProps {
  city: City;
  plan: Plan | null;
  day: number;
  mustSee?: string;
  onPlan: (p: Plan) => void;
  onDay: (d: number) => void;
  onCity: (id: string) => void;
  cities: { id: string; name: string; state: string }[];
  /** Settings chosen on the /plan page; when given, the plan is built straight away. */
  initial?: Partial<PlanForm>;
}

export type PlanForm = Omit<PlanInput, "startWeekday"> & { start: number };

export default function Planner({ city, plan, day, mustSee, onPlan, onDay, onCity, cities, initial }: PlannerProps) {
  const starts = useMemo(() => {
    const d = new Date();
    return Array.from({ length: 14 }, (_, i) => {
      const x = new Date(d.getFullYear(), d.getMonth(), d.getDate() + i);
      return { i, wd: x.getDay(), label: x.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" }) };
    });
  }, []);
  const [form, setForm] = useState<PlanForm>({ days: 2, start: 0, interests: ["heritage", "food"], pace: "relaxed", budget: "mid", ...initial });
  const [copied, setCopied] = useState("");

  const go = () => onPlan(buildPlan(city, { ...form, startWeekday: starts[form.start].wd, mustSee }));
  // Coming from the /plan page: build once on arrival
  const built = useRef(false);
  useEffect(() => {
    if (!initial || built.current) return;
    built.current = true;
    onPlan(buildPlan(city, { ...form, startWeekday: starts[form.start].wd, mustSee }));
    // On a phone the plan sits under the form: bring it into view
    requestAnimationFrame(() => document.getElementById("plan-result")?.scrollIntoView({ behavior: "smooth", block: "start" }));
  }, [initial, city, form, starts, mustSee, onPlan]);
  const toggle = (k: Interest) => setForm((f) => ({ ...f, interests: f.interests.includes(k) ? f.interests.filter((x) => x !== k) : [...f.interests, k] }));

  return (
    <div>
      <label className="field-label" htmlFor="p-city">City</label>
      <select id="p-city" className="field" value={city.id} onChange={(e) => onCity(e.target.value)}>
        {cities.map((c) => <option key={c.id} value={c.id}>{c.name}, {c.state}</option>)}
      </select>
      <div className="flex flex-wrap gap-3">
        <div>
          <span className="field-label">Days</span>
          <span className="field inline-flex items-center gap-1 px-1">
            <button aria-label="Fewer days" className="h-10 w-10 text-xl text-[var(--ink2)]" onClick={() => setForm((f) => ({ ...f, days: Math.max(1, f.days - 1) }))}>−</button>
            <b className="num min-w-[4.5em] text-center font-medium">{form.days} day{form.days > 1 ? "s" : ""}</b>
            <button aria-label="More days" className="h-10 w-10 text-xl text-[var(--ink2)]" onClick={() => setForm((f) => ({ ...f, days: Math.min(5, f.days + 1) }))}>+</button>
          </span>
        </div>
        <div>
          <label className="field-label" htmlFor="p-start">Starting</label>
          <select id="p-start" className="field" value={form.start} onChange={(e) => setForm((f) => ({ ...f, start: +e.target.value }))}>
            {starts.map((s) => <option key={s.i} value={s.i}>{s.label}</option>)}
          </select>
        </div>
      </div>
      <span className="field-label">Interests</span>
      <div className="flex flex-wrap gap-2">
        {INTERESTS.map(([k, l]) => <button key={k} className="chip" aria-pressed={form.interests.includes(k)} onClick={() => toggle(k)}>{l}</button>)}
      </div>
      <label className="field-label" htmlFor="p-pace">Pace</label>
      <select id="p-pace" className="field" value={form.pace} onChange={(e) => setForm((f) => ({ ...f, pace: e.target.value as PlanInput["pace"] }))}>
        <option value="relaxed">Relaxed, about 5 hours of sights a day</option>
        <option value="packed">Packed, about 7 hours a day</option>
      </select>
      <label className="field-label" htmlFor="p-budget">Food budget</label>
      <select id="p-budget" className="field" value={form.budget} onChange={(e) => setForm((f) => ({ ...f, budget: e.target.value as PlanInput["budget"] }))}>
        <option value="low">Street food, up to ₹150 a stop</option>
        <option value="mid">Mixed, up to ₹450 a stop</option>
        <option value="high">Anything, cafes and restaurants too</option>
      </select>
      <div className="mt-7"><button className="btn-primary w-full justify-center" onClick={go}>{plan ? "Rebuild my plan" : "Build my plan"}</button></div>
      <a href={`/plan?city=${city.id}`} className="mt-3 block rounded-[14px] bg-[var(--paper2)] px-4 py-3 text-[14.5px] text-[var(--ink2)] transition-colors hover:bg-[var(--line)]">
        <b className="font-semibold text-[var(--ink)]">More cities, more options?</b> The full trip planner does routes across India, budgets, group size, drag-and-drop days and cost estimates. <span className="font-semibold text-[var(--accent)]">Open it →</span>
      </a>

      {plan && (
        <motion.div id="plan-result" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }} className="mt-8 scroll-mt-3 border-t border-[var(--line)] pt-6">
          {plan.warnings.map((w) => <p key={w} className="my-2 rounded-xl border border-[var(--accent)]/25 bg-[var(--accent)]/[.06] px-4 py-2.5 text-sm text-[var(--ink2)]">{w}</p>)}
          <div className="flex flex-wrap gap-2">
            {plan.days.map((_, i) => <button key={i} className="chip" aria-pressed={i === day} onClick={() => { onDay(i); document.getElementById(`plan-day-${i}`)?.scrollIntoView({ behavior: "smooth", block: "start" }); }}>Day {i + 1}</button>)}
          </div>
          {plan.days.map((d, i) => (
            <div key={i} id={`plan-day-${i}`} onClick={() => i !== day && onDay(i)} className={`scroll-mt-4 transition-opacity ${i === day ? "" : "cursor-pointer opacity-50 hover:opacity-80"}`}>
              <h4 className="mt-7 mb-2 flex items-baseline justify-between border-b border-[var(--ink)] pb-2"><span className="font-display text-[28px] leading-none">Day {i + 1}</span><small className="eyebrow">{WEEKDAYS[d.weekday]}</small></h4>
              {d.note && <p className="text-sm text-[var(--mute)]">{d.note}</p>}
              <ol className="mt-3 ml-[72px] border-l border-[var(--line2)]">
                {d.stops.map((s, j) => {
                  const prev = d.stops[j - 1];
                  const free = prev ? s.start - s.travel - (prev.start + prev.minutes) : 0;
                  const lift = (s.travel > 0 ? 24 : 0) + (free >= 45 ? 24 : 0); // lines above the stop name
                  return (
                  <motion.li key={s.place.id + j} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: j * 0.05 }} className="relative pb-2.5 pl-5">
                    {free >= 45 && <span className="block pb-1 text-[13px] text-[var(--mute)]">Free time, about {freeTime(free)}</span>}
                    {s.travel > 0 && <span className="block pb-1 text-[13px] text-[var(--mute)]">{s.travel} min {prev && isWalk(prev.place.ll, s.place.ll) ? "on foot" : "by auto or cab"}</span>}
                    <time className="absolute -left-[78px] w-[64px] text-right text-[13.5px] font-medium whitespace-nowrap tabular-nums text-[var(--ink2)]" style={{ top: lift + 2 }}>{formatTime(s.start)}</time>
                    <span className="absolute -left-[5px] h-[9px] w-[9px] rounded-full ring-[3px] ring-[var(--paper)]" style={{ top: lift + 7, background: s.place.kind === "food" ? "var(--food)" : "var(--trip)" }} />
                    <span className="block leading-tight font-medium">{s.place.name}</span>
                    <span className="text-sm text-[var(--mute)]">{s.place.cost == null ? "Price unverified" : s.place.cost === 0 ? "Free" : `About ₹${s.place.cost}${s.place.verified ? "" : " (unverified)"}`} · {s.minutes} min</span>
                  </motion.li>
                  );
                })}
              </ol>
            </div>
          ))}
          <div className="grain relative mt-7 overflow-hidden rounded-[20px] bg-[var(--night)] p-6 text-[var(--paper)]">
            <span className="eyebrow !text-[var(--brass-lt)]">Tickets and food, per person</span>
            <strong className="font-display num mt-2 block text-[44px] leading-none font-normal">About ₹{plan.cost.toLocaleString("en-IN")}</strong>
            {plan.hasUnknownCost && <span className="mt-2 block text-sm text-[var(--paper)]/80">plus a few unverified tickets.</span>}
            <span className="mt-3 block text-[13px] text-[var(--paper)]/60">Excludes transport and stay. Food uses the middle of listed price ranges.</span>
          </div>
          <div className="mt-3 flex items-center gap-3">
            <button className="btn-ghost" onClick={async () => { try { await navigator.clipboard.writeText(planToText(city, plan)); setCopied("Copied"); } catch { setCopied("Copy is blocked here"); } }}>Copy plan</button>
            <span className="text-sm text-[var(--mute)]">{copied}</span>
          </div>
        </motion.div>
      )}
    </div>
  );
}

/** "45 min", "1 hour", "1½ hours", "5 hours" */
function freeTime(min: number): string {
  if (min < 60) return `${min} min`;
  const halves = Math.round(min / 30), whole = Math.floor(halves / 2), half = halves % 2 ? "½" : "";
  return `${whole}${half} ${whole === 1 && !half ? "hour" : "hours"}`;
}
