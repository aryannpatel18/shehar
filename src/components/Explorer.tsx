"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useState } from "react";
import { CITIES, getCity } from "@/data";
import type { Plan } from "@/lib/planner";
import PlaceDetail from "./ui/PlaceDetail";
import Planner from "./ui/Planner";
import Search from "./ui/Search";

// Start downloading the map code as soon as this module loads, in parallel with hydration
const loadMap = () => import("./map/CityMap");
if (typeof window !== "undefined") void loadMap();
const CityMap = dynamic(loadMap, { ssr: false, loading: () => <div className="grid h-full place-items-center text-white/80">Unfolding the city…</div> });

type Filter = "all" | "food" | "sight";

export default function Explorer({ cityId }: { cityId: string }) {
  const city = getCity(cityId)!;
  const router = useRouter();
  const params = useSearchParams();
  const [selected, setSelected] = useState<string | null>(params.get("place"));
  const [filter, setFilter] = useState<Filter>("all");
  const [tab, setTab] = useState<"explore" | "plan">("explore");
  const [plan, setPlan] = useState<Plan | null>(null);
  const [day, setDay] = useState(0);
  const [mustSee, setMustSee] = useState<string | undefined>();

  const select = useCallback((id: string) => { setSelected(id); setTab("explore"); setPlan(null); }, []);
  const place = city.places.find((p) => p.id === selected);
  const dayTrips = city.places.filter((p) => p.dayTrip);
  const list = city.places.filter((p) => filter === "all" || p.kind === filter);

  return (
    <div className={`grid h-dvh overflow-hidden md:grid-cols-[minmax(0,1fr)_420px] md:grid-rows-1 ${place && tab === "explore" ? "grid-rows-[minmax(0,1fr)_62%]" : "grid-rows-[minmax(0,1fr)_48%]"}`}>
      <div className="relative overflow-hidden bg-[radial-gradient(120%_90%_at_40%_30%,var(--table2),var(--table))]">
        <CityMap city={city} selected={selected} filter={filter} plan={tab === "plan" ? plan : null} planDay={day} onSelect={select} />
        <div className="pointer-events-none absolute inset-x-4 top-4 z-10 flex items-start gap-2.5">
          <Link href="/" className="font-display pointer-events-auto hidden rounded-full bg-[var(--table)] px-4 py-2.5 text-[26px] leading-none text-white shadow-lg md:block">Shehar</Link>
          <div className="pointer-events-auto w-full max-w-[360px]"><Search onPlace={(c, p) => (c === city.id ? select(p) : router.push(`/${c}?place=${p}`))} /></div>
        </div>
        {dayTrips.length > 0 && (
          <div className="absolute top-20 right-4 z-10 flex flex-col gap-2">
            {dayTrips.map((p) => (
              <button key={p.id} onClick={() => select(p.id)} className="flex min-h-11 items-center gap-2 rounded-2xl bg-[var(--card)] py-1.5 pr-3 pl-2 text-sm font-bold shadow-lg">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-[var(--sight)] text-[#3a2600]">↗</span>{p.name}<small className="font-normal text-[var(--mute)]">{p.dayTrip!.label}</small>
              </button>
            ))}
          </div>
        )}
      </div>

      <aside className="z-20 flex min-h-0 flex-col overflow-hidden rounded-t-3xl bg-[var(--card)] shadow-[0_-10px_30px_rgba(0,0,0,.25)] md:rounded-none md:shadow-[-10px_0_30px_rgba(0,0,0,.25)]">
        <div className="px-5 pt-4 md:pt-5">
          <motion.h1 key={city.id} initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="font-display text-[32px] leading-none tracking-tight md:text-[40px]">{city.name}</motion.h1>
          <p className="mt-1 mb-3 text-[var(--mute)]">{city.tagline}. {city.places.filter((p) => p.kind === "food").length} food spots, {city.places.filter((p) => p.kind === "sight").length} sights.</p>
        </div>
        <div role="tablist" className="flex gap-2 border-b border-[var(--line)] px-5">
          {(["explore", "plan"] as const).map((t) => (
            <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={`min-h-11 border-b-[3px] px-1.5 font-bold ${tab === t ? "border-[var(--food)]" : "border-transparent text-[var(--mute)]"}`}>
              {t === "explore" ? "Explore" : "Plan a trip"}
            </button>
          ))}
        </div>
        <div className="min-h-0 flex-1 overflow-auto px-5 pt-3.5 pb-8">
          <AnimatePresence mode="wait">
            {tab === "plan" ? (
              <motion.div key="plan" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <Planner city={city} plan={plan} day={day} mustSee={mustSee} cities={CITIES} onPlan={(p) => { setPlan(p); setDay(0); setSelected(null); setMustSee(undefined); }} onDay={setDay} onCity={(id) => router.push(`/${id}`)} />
              </motion.div>
            ) : place ? (
              <PlaceDetail key={place.id} city={city} place={place} onBack={() => setSelected(null)} onPlan={() => { setMustSee(place.id); setTab("plan"); }} />
            ) : (
              <motion.div key="list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <div className="mb-3 flex flex-wrap gap-2" role="group" aria-label="Filter">
                  {([["all", "Everything"], ["food", "Street food"], ["sight", "Sights"]] as [Filter, string][]).map(([k, l]) => (
                    <button key={k} className="chip" aria-pressed={filter === k} onClick={() => setFilter(k)}>{l}</button>
                  ))}
                </div>
                {list.map((p, i) => (
                  <motion.button key={p.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.025 }} onClick={() => select(p.id)} className="group grid w-full grid-cols-[14px_minmax(0,1fr)_auto] items-start gap-2.5 border-b border-[var(--line)] py-3 text-left">
                    <span className="mt-[7px] h-3 w-3 rounded-full" style={{ background: p.kind === "food" ? "var(--food)" : "var(--sight)" }} />
                    <span><b className="block text-[17px] leading-snug group-hover:underline">{p.name}</b><span className="text-sm text-[var(--mute)]">{p.area}{p.verified ? "" : " · price unverified"}</span></span>
                    <span className="text-right text-sm font-bold whitespace-nowrap">{p.cost == null ? "?" : p.cost === 0 ? "Free" : `₹${p.cost}`}<small className="block font-normal text-[var(--mute)]">{p.kind === "food" ? "per plate" : "per adult"}</small></span>
                  </motion.button>
                ))}
                <p className="mt-4 text-[13px] text-[var(--mute)]">Prices change. Ones marked as found online come from the travel and food sites named on each place; check before you go.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </aside>
    </div>
  );
}
