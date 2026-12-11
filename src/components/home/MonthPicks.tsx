"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { HomeCity } from "@/lib/home";
import { LandmarkShape } from "./Landmarks";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** "Where to go in <month>": cities at their best that month, with the weather and any festival on. */
export default function MonthPicks({ cities }: { cities: HomeCity[] }) {
  // The page is prerendered, so the visitor's month is picked on their device
  const [month, setMonth] = useState<number | null>(null);
  useEffect(() => { const t = setTimeout(() => setMonth(new Date().getMonth()), 0); return () => clearTimeout(t); }, []);
  const m = month ?? 0;
  const picks = cities.filter((c) => c.best.includes(m)).slice(0, 8);
  const fests = cities.flatMap((c) => c.festivals.filter((f) => f.months.includes(m)).map((f) => ({ ...f, city: c }))).slice(0, 8);
  const avoid = cities.filter((c) => c.avoid.includes(m)).map((c) => c.name);
  const chips = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (month == null) return;
    // Centre the chosen month in the chip row without moving the page
    const row = chips.current, el = row?.querySelector<HTMLElement>(`[data-m="${month}"]`);
    if (row && el) row.scrollTo({ left: el.offsetLeft - row.clientWidth / 2 + el.offsetWidth / 2, behavior: "smooth" });
  }, [month]);

  return (
    <section id="when" className="relative isolate scroll-mt-6 overflow-hidden bg-[linear-gradient(180deg,#fff4dc_0%,#ffe6cf_55%,var(--paper)_100%)]">
      <div aria-hidden className="absolute -top-24 right-[-10vw] -z-10 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(246,196,83,.55),transparent_65%)] blur-2xl" />
      <div className="mx-auto max-w-[1280px] px-[max(5vw,20px)] pt-[clamp(64px,9vw,120px)] pb-[clamp(56px,8vw,96px)]">
        <div className="border-b border-[var(--line2)] pb-6">
          <p className="eyebrow !text-[var(--accent)]">03 · When to go</p>
          <h2 className="font-display mt-3 text-[clamp(38px,5vw,64px)] leading-[0.98] tracking-[-0.025em]">
            Where to go in <AnimatePresence mode="wait"><motion.em key={m} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35 }} className="inline-block text-[var(--accent)]">{month == null ? "…" : MONTHS[m]}</motion.em></AnimatePresence>
          </h2>
          <p className="mt-3 max-w-[50ch] text-[16.5px] leading-[1.6] text-[var(--ink2)]">Cities at their best this month, going by the weather, plus the festivals worth timing a trip around.</p>
        </div>

        <div ref={chips} className="no-scrollbar relative -mx-[max(5vw,20px)] mt-6 flex gap-2 overflow-x-auto px-[max(5vw,20px)] pb-1" role="tablist" aria-label="Month">
          {MONTHS.map((name, n) => (
            <button key={name} data-m={n} role="tab" aria-selected={n === m} onClick={() => setMonth(n)}
              className={`min-h-10 shrink-0 rounded-full px-4 text-[14.5px] font-semibold transition-colors ${n === m ? "bg-[var(--ink)] text-white" : "bg-white/80 text-[var(--ink2)] ring-1 ring-[var(--line2)] hover:bg-white"}`}>
              {name.slice(0, 3)}
            </button>
          ))}
        </div>

        <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {picks.map((c, n) => (
              <motion.li key={`${m}-${c.id}`} layout initial={{ opacity: 0, y: 20, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.45, delay: n * 0.04, ease: [0.2, 0.8, 0.2, 1] }}>
                <Link href={`/${c.id}?tab=guide`} className="group block h-full overflow-hidden rounded-[20px] bg-white ring-1 ring-[var(--line)] shadow-[0_16px_34px_-26px_rgba(12,58,66,.55)] transition-transform duration-500 hover:-translate-y-1">
                  <div className="relative h-[110px] overflow-hidden sm:h-[130px]" style={{ background: c.color }}>
                    <div className="absolute inset-0 bg-[radial-gradient(100%_80%_at_80%_0%,rgba(255,255,255,.4),transparent_60%)]" />
                    <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMax meet" aria-hidden className="absolute right-2 bottom-0 h-[88%] w-[60%] transition-transform duration-700 group-hover:-translate-y-1.5">
                      <LandmarkShape kind={c.signature} fill="rgba(255,255,255,.92)" shade="rgba(255,255,255,.55)" detail="rgba(0,0,0,.12)" />
                    </svg>
                    {c.hi[m] != null && (
                      <span className="num absolute top-3 left-3 rounded-full bg-white/95 px-2.5 py-1 text-[13px] font-semibold text-[var(--ink)]">{Math.round(c.hi[m])}° / {Math.round(c.lo[m])}°</span>
                    )}
                  </div>
                  <div className="p-4">
                    <p className="font-display text-[26px] leading-none sm:text-[30px]">{c.name}</p>
                    <p className="mt-1.5 truncate text-[13px] text-[var(--mute)]">{c.state}</p>
                  </div>
                </Link>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        {picks.length === 0 && <p className="mt-8 text-[var(--mute)]">No city is at its best this month. Try the next one.</p>}

        <div className="mt-10 grid gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div>
            <p className="eyebrow">Festivals this month</p>
            {fests.length ? (
              <ul className="mt-3 flex flex-wrap gap-2.5">
                {fests.map((f) => (
                  <li key={`${f.city.id}-${f.name}`}>
                    <Link href={`/${f.city.id}?tab=guide`} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-4 text-[14.5px] ring-1 ring-[var(--line)] transition-colors hover:ring-[var(--ink)]">
                      <span aria-hidden>🪔</span><span className="font-semibold">{f.name}</span><span className="text-[var(--mute)]">{f.city.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : <p className="mt-3 text-[15px] text-[var(--mute)]">No big festivals in our cities this month.</p>}
            <p className="mt-3 text-[13px] text-[var(--mute)]">Many festivals follow the lunar calendar, so check the dates for your year.</p>
          </div>
          {avoid.length > 0 && (
            <div className="self-start rounded-[18px] bg-white/70 p-5 ring-1 ring-[var(--line)]">
              <p className="eyebrow">Best skipped this month</p>
              <p className="mt-2 text-[15px] leading-[1.55] text-[var(--ink2)]">{avoid.slice(0, 8).join(", ")}{avoid.length > 8 ? ` and ${avoid.length - 8} more` : ""}, because of the weather (heat, heavy rain or deep cold).</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
