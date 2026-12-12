"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { GETAWAY_KIND, type GetawayKind } from "@/data/getaways";
import type { Trip } from "@/lib/getaways";
import { LandmarkShape, type Silhouette } from "../home/Landmarks";

const MiniMap = dynamic(() => import("../tools/MiniMap"), { ssr: false, loading: () => <div className="h-full animate-pulse bg-[var(--paper2)]" /> });

export interface FromCity { id: string; name: string; state: string; color: string; signature: Silhouette; ll: [number, number] }
type Kind = "all" | GetawayKind | "shehar";
const BANDS: [number, string][] = [[100, "Under 100 km"], [200, "Under 200 km"], [300, "Up to 300 km"]];
const SHEHAR = { label: "On Shehar", color: "#14171c" };
const look = (t: Trip) => (t.kind === "shehar" ? { label: "Shehar city", color: t.color ?? SHEHAR.color } : GETAWAY_KIND[t.kind]);
const stay = (road: number) => (road < 110 ? "Day trip or one night" : road < 210 ? "One or two nights" : "Two nights");

/** Weekend getaways: everywhere within about 300 km by road of the city you pick. */
export default function GetawaysView({ cities, trips }: { cities: FromCity[]; trips: Record<string, Trip[]> }) {
  const params = useSearchParams();
  const router = useRouter();
  const [from, setFrom] = useState(cities.find((c) => c.id === params.get("from")) ?? cities.find((c) => c.id === "delhi") ?? cities[0]);
  const [kind, setKind] = useState<Kind>("all");
  const [band, setBand] = useState(300);
  const [open, setOpen] = useState<string | null>(null);

  const all = useMemo(() => trips[from.id] ?? [], [trips, from.id]);
  const kinds = useMemo(() => [...new Set(all.map((t) => t.kind))], [all]);
  const list = all.filter((t) => t.road <= band && (kind === "all" || t.kind === kind));

  return (
    <div className="mx-auto max-w-[1180px] px-[max(5vw,20px)] pb-24">
      <div className="relative z-10 -mt-8 overflow-hidden rounded-[26px] p-5 text-white shadow-[0_24px_60px_-30px_rgba(12,58,66,.6)] md:p-7" style={{ background: `linear-gradient(140deg, ${from.color}, color-mix(in srgb, ${from.color} 55%, #000))` }}>
        <svg viewBox="0 0 200 200" className="absolute -right-4 bottom-0 h-[130%] opacity-25" aria-hidden><LandmarkShape kind={from.signature} fill="#fff" shade="rgba(255,255,255,.7)" /></svg>
        <p className="relative text-[14px] font-medium text-white/85">Weekend trips from</p>
        <label className="relative mt-1 inline-flex items-center gap-2">
          <span className="sr-only">Starting city</span>
          <select value={from.id} onChange={(e) => { const c = cities.find((x) => x.id === e.target.value)!; setFrom(c); setKind("all"); setOpen(null); router.replace(`/getaways?from=${c.id}`, { scroll: false }); }}
            className="font-display cursor-pointer appearance-none bg-transparent pr-7 text-[clamp(40px,6vw,64px)] leading-none outline-none [&>option]:text-[16px] [&>option]:text-[var(--ink)]">
            {cities.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <span className="pointer-events-none -ml-6 text-[22px]">▾</span>
        </label>
        <p className="num relative mt-2 text-[15px] text-white/90">{all.length} places within about 300 km by road · {all.filter((t) => t.road <= 110).length} work as day trips</p>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        <button className="chip" aria-pressed={kind === "all"} onClick={() => setKind("all")}>Everything</button>
        {kinds.map((k) => {
          const l = k === "shehar" ? SHEHAR : GETAWAY_KIND[k];
          return (
            <button key={k} className="chip" aria-pressed={kind === k} onClick={() => setKind(k)}>
              <span className="mr-1.5 inline-block h-2.5 w-2.5 rounded-full" style={{ background: l.color }} />{l.label}
            </button>
          );
        })}
      </div>
      <div role="radiogroup" aria-label="How far" className="mt-3 inline-grid grid-cols-3 gap-1 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-1">
        {BANDS.map(([b, l]) => (
          <button key={b} role="radio" aria-checked={band === b} onClick={() => setBand(b)}
            className={`rounded-xl px-3 py-2 text-[13.5px] font-semibold transition-colors ${band === b ? "bg-[var(--ink)] text-white" : "text-[var(--ink2)] hover:bg-[var(--paper)]"}`}>{l}</button>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <ol className="grid gap-3 self-start">
          <AnimatePresence initial={false} mode="popLayout">
            {list.map((t, i) => {
              const l = look(t);
              const isOpen = open === t.id;
              return (
                <motion.li key={t.id} id={`trip-${t.id}`} layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ delay: Math.min(i, 8) * 0.03 }}
                  className={`overflow-hidden rounded-[22px] bg-[var(--card)] ring-1 transition-shadow ${isOpen ? "shadow-[0_20px_40px_-24px_rgba(12,58,66,.6)] ring-[var(--ink)]" : "ring-[var(--line)]"}`}>
                  <button onClick={() => setOpen(isOpen ? null : t.id)} aria-expanded={isOpen} className="grid w-full grid-cols-[76px_minmax(0,1fr)] gap-4 p-3 text-left md:grid-cols-[88px_minmax(0,1fr)]">
                    <span className="grid place-content-center rounded-[16px] text-center text-white" style={{ background: l.color }}>
                      <span className="font-display num text-[30px] leading-none">{t.road}</span>
                      <span className="text-[11px] font-semibold tracking-wide uppercase opacity-85">km</span>
                    </span>
                    <span className="min-w-0 py-1">
                      <span className="flex flex-wrap items-center gap-x-2 text-[12px] font-semibold" style={{ color: l.color }}>{l.label}<span className="text-[var(--mute)]">· about {t.hours} hrs drive</span></span>
                      <span className="mt-0.5 block text-[17px] leading-snug font-semibold">{t.name}</span>
                      <span className="block text-[13.5px] leading-snug text-[var(--ink2)]">{t.why}</span>
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
                        <div className="border-t border-[var(--line)] px-4 py-3">
                          <dl className="grid grid-cols-[110px_minmax(0,1fr)] gap-y-1.5 text-[14px]">
                            <dt className="text-[var(--mute)]">Where</dt><dd>{t.state}</dd>
                            <dt className="text-[var(--mute)]">Stay</dt><dd>{stay(t.road)}</dd>
                            {t.best && (<><dt className="text-[var(--mute)]">Best time</dt><dd>{t.best}</dd></>)}
                          </dl>
                          <div className="mt-3 flex flex-wrap gap-2">
                            {t.city && <Link href={`/${t.city}`} className="btn-primary !min-h-11">Open {t.name} on Shehar</Link>}
                            <a className="btn-ghost !min-h-11" target="_blank" rel="noopener"
                              href={`https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(`${from.name}, ${from.state}`)}&destination=${encodeURIComponent(`${t.name}, ${t.state}`)}`}>Route from {from.name} ↗</a>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.li>
              );
            })}
          </AnimatePresence>
          {!list.length && <p className="py-10 text-center text-[var(--mute)]">Nothing of this kind that close. Try a longer distance.</p>}
        </ol>
        <div className="order-first h-[300px] overflow-hidden rounded-[26px] ring-1 ring-[var(--line)] lg:order-none lg:sticky lg:top-4 lg:h-[620px]">
          <MiniMap className="h-full" me={from.ll} maxZoom={9}
            points={list.map((t) => ({ id: t.id, ll: t.ll, label: `${t.name}, ${t.road} km`, color: look(t).color }))}
            onPick={(id) => { setOpen(id); document.getElementById(`trip-${id}`)?.scrollIntoView({ behavior: "smooth", block: "center" }); }} />
        </div>
      </div>
      <p className="mt-6 text-[12.5px] leading-relaxed text-[var(--mute)]">Road distances are estimated from the straight line, and drive times assume about 55 km/h with stops. Hill roads take longer; check a route app before you go.</p>
    </div>
  );
}
