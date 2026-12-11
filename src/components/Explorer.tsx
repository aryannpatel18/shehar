"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useMemo, useState } from "react";
import { CITIES, getCity } from "@/data";
import type { Interest, Place } from "@/data/types";
import type { Plan } from "@/lib/planner";
import PlaceDetail from "./ui/PlaceDetail";
import Planner, { type PlanForm } from "./ui/Planner";
import Search from "./ui/Search";

// Start downloading the map code as soon as this module loads, in parallel with hydration
const loadMap = () => import("./map/CityMap");
if (typeof window !== "undefined") void loadMap();
const CityMap = dynamic(loadMap, { ssr: false, loading: () => <div className="grid h-full place-items-center"><p className="eyebrow animate-pulse">Loading the map</p></div> });

type Filter = "all" | "food" | "cafe" | "sight";
type Budget = "any" | "free" | "100" | "300" | "treat";

const FILTERS: [Filter, string][] = [["all", "Everything"], ["food", "Street food"], ["cafe", "Cafes"], ["sight", "Sights"]];
const BUDGETS: [Budget, string][] = [["any", "Any budget"], ["free", "Free"], ["100", "Up to ₹100"], ["300", "Up to ₹300"], ["treat", "Over ₹300"]];

const group = (p: Place): Exclude<Filter, "all"> => (p.kind === "sight" ? "sight" : p.style === "cafe" ? "cafe" : "food");
/** Per-person cost against a budget band. Places with no known price only show under "Any budget". */
const fits = (p: Place, b: Budget) =>
  b === "any" || (p.cost != null && (b === "free" ? p.cost === 0 : b === "100" ? p.cost <= 100 : b === "300" ? p.cost <= 300 : p.cost > 300));
const SECTION: Record<Exclude<Filter, "all">, string> = { food: "Top street food", cafe: "Cafes", sight: "Sights" };

export default function Explorer({ cityId }: { cityId: string }) {
  const city = getCity(cityId)!;
  const router = useRouter();
  const params = useSearchParams();
  const [selected, setSelected] = useState<string | null>(params.get("place"));
  const [filter, setFilter] = useState<Filter>("all");
  const [budget, setBudget] = useState<Budget>("any");
  const [tab, setTab] = useState<"explore" | "plan">(params.get("tab") === "plan" ? "plan" : "explore");
  // Settings handed over from the /plan page
  const [initial] = useState(() => readPlanParams(params));
  const [plan, setPlan] = useState<Plan | null>(null);
  const [day, setDay] = useState(0);
  const [mustSee, setMustSee] = useState<string | undefined>();

  const select = useCallback((id: string) => { setSelected(id); setTab("explore"); setPlan(null); }, []);
  const place = city.places.find((p) => p.id === selected);
  const dayTrips = city.places.filter((p) => p.dayTrip);
  // Best first: the famous places, then cheaper ones
  const list = useMemo(() => getCity(cityId)!.places
    .filter((p) => (filter === "all" || group(p) === filter) && fits(p, budget))
    .sort((a, b) => (b.priority ?? 3) - (a.priority ?? 3) || (a.cost ?? 9999) - (b.cost ?? 9999)), [cityId, filter, budget]);
  const visible = useMemo(() => (filter === "all" && budget === "any" ? null : new Set(list.map((p) => p.id))), [list, filter, budget]);
  const sections = (filter === "all" ? (["food", "cafe", "sight"] as const) : [filter]).map((g) => ({ g, items: list.filter((p) => group(p) === g) })).filter((x) => x.items.length);

  return (
    <div className={`grid h-dvh overflow-hidden md:grid-cols-[minmax(0,1fr)_440px] md:grid-rows-1 ${place && tab === "explore" ? "grid-rows-[minmax(0,1fr)_62%]" : "grid-rows-[minmax(0,1fr)_48%]"}`}>
      <div className="relative overflow-hidden bg-[var(--paper2)]">
        <CityMap city={city} selected={selected} visible={visible} plan={tab === "plan" ? plan : null} planDay={day} onSelect={select} />
        <div className="pointer-events-none absolute inset-x-4 top-4 z-10 flex items-start gap-2.5">
          <Link href="/" className="font-display pointer-events-auto hidden h-[46px] items-center rounded-full bg-[var(--night)] px-5 text-[24px] leading-none text-[var(--paper)] shadow-[0_10px_30px_-12px_rgba(27,25,21,.5)] md:flex">Shehar</Link>
          <div className="pointer-events-auto w-full max-w-[360px]"><Search onPlace={(c, p) => (c === city.id ? select(p) : router.push(`/${c}?place=${p}`))} /></div>
        </div>
        {dayTrips.length > 0 && (
          <div className="absolute top-20 right-4 z-10 flex flex-col gap-2">
            {dayTrips.map((p) => (
              <button key={p.id} onClick={() => select(p.id)} className="flex min-h-11 items-center gap-2.5 rounded-full bg-[var(--card)] py-1.5 pr-4 pl-1.5 text-[14px] font-medium shadow-[0_10px_30px_-12px_rgba(27,25,21,.4)] ring-1 ring-[var(--line)] transition-colors hover:ring-[var(--ink2)]">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-[var(--sight)] text-[var(--brass-lt)]">↗</span>{p.name}<small className="text-[12.5px] text-[var(--mute)]">{p.dayTrip!.label}</small>
              </button>
            ))}
          </div>
        )}
      </div>

      <aside className="z-20 flex min-h-0 flex-col overflow-hidden rounded-t-[24px] bg-[var(--paper)] shadow-[0_-16px_40px_-12px_rgba(27,25,21,.35)] md:rounded-none md:border-l md:border-[var(--line)] md:shadow-[-20px_0_50px_-30px_rgba(27,25,21,.45)]">
        <div className="px-6 pt-5 md:pt-8">
          <p className="eyebrow">{city.state}</p>
          <motion.h1 key={city.id} initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }} className="font-display mt-1.5 text-[38px] leading-none tracking-[-0.025em] md:text-[52px]">{city.name}</motion.h1>
          <p className="mt-2.5 mb-4 text-[15px] leading-snug text-[var(--ink2)]">{city.tagline}. <span className="num text-[var(--mute)]">{city.places.filter((p) => p.kind === "food").length} food spots, {city.places.filter((p) => p.kind === "sight").length} sights.</span></p>
        </div>
        <div role="tablist" className="flex gap-6 border-b border-[var(--line)] px-6">
          {(["explore", "plan"] as const).map((t) => (
            <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={`-mb-px min-h-12 border-b-2 text-[15px] font-medium transition-colors ${tab === t ? "border-[var(--ink)] text-[var(--ink)]" : "border-transparent text-[var(--mute)] hover:text-[var(--ink2)]"}`}>
              {t === "explore" ? "Explore" : "Plan a trip"}
            </button>
          ))}
        </div>
        <div className="panel-scroll min-h-0 flex-1 overflow-auto px-6 pt-4 pb-10">
          <AnimatePresence mode="wait">
            {tab === "plan" ? (
              <motion.div key="plan" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <Planner city={city} plan={plan} day={day} mustSee={mustSee} cities={CITIES} onPlan={(p) => { setPlan(p); setDay(0); setSelected(null); setMustSee(undefined); }} onDay={setDay} onCity={(id) => router.push(`/${id}?tab=plan`)} initial={initial} />
              </motion.div>
            ) : place ? (
              <PlaceDetail key={place.id} city={city} place={place} onBack={() => setSelected(null)} onPlan={() => { setMustSee(place.id); setTab("plan"); }} />
            ) : (
              <motion.div key="list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <div className="chip-row mb-1.5" role="group" aria-label="Show">
                  {FILTERS.map(([k, l]) => <button key={k} className="chip chip-sm shrink-0" aria-pressed={filter === k} onClick={() => setFilter(k)}>{l}</button>)}
                </div>
                <div className="chip-row mb-2" role="group" aria-label="Budget per person">
                  {BUDGETS.map(([k, l]) => <button key={k} className="chip chip-sm chip-quiet shrink-0" aria-pressed={budget === k} onClick={(e) => { setBudget(k); e.currentTarget.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" }); }}>{l}</button>)}
                </div>
                {!sections.length && <p className="py-8 text-[var(--mute)]">Nothing here at this budget yet. Try a wider one.</p>}
                {sections.map(({ g, items }) => (
                  <section key={g} aria-label={SECTION[g]}>
                    {sections.length > 1 || filter !== "all" ? <h2 className="mt-7 mb-1 flex items-baseline justify-between border-b border-[var(--ink)] pb-2"><span className="font-display text-[26px] leading-none">{SECTION[g]}</span><small className="eyebrow num">{items.length}</small></h2> : null}
                    {items.map((p, i) => (
                      <motion.button key={p.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i, 12) * 0.025 }} onClick={() => select(p.id)} className="group grid w-full grid-cols-[8px_minmax(0,1fr)_auto] items-start gap-3.5 border-b border-[var(--line)] py-3.5 text-left">
                        <span className="mt-[9px] h-2 w-2 rounded-full" style={{ background: g === "food" ? "var(--food)" : g === "cafe" ? "var(--cafe)" : "var(--sight)" }} />
                        <span>
                          <span className="block text-[16.5px] leading-snug font-medium transition-colors group-hover:text-[var(--accent)]">{p.name}{(p.priority ?? 0) >= 5 && <span className="ml-2 inline-block translate-y-[-2px] align-middle text-[10.5px] font-semibold tracking-[.14em] text-[var(--brass)] uppercase">Top pick</span>}</span>
                          <span className="text-sm text-[var(--mute)]">{p.area}{p.verified ? "" : " · price unverified"}</span>
                        </span>
                        <span className="num text-right text-[15px] font-medium whitespace-nowrap">{p.cost == null ? "?" : p.cost === 0 ? "Free" : `₹${p.cost}`}<small className="block text-[12px] font-normal text-[var(--mute)]">{p.kind === "sight" ? "per adult" : "per person"}</small></span>
                      </motion.button>
                    ))}
                  </section>
                ))}
                <p className="mt-6 text-[13px] leading-relaxed text-[var(--mute)]">Prices change. Ones marked as found online come from the travel and food sites named on each place; check before you go.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </aside>
    </div>
  );
}

/** Reads ?days=2&i=heritage,food&pace=relaxed&budget=mid&start=0 from the /plan page. */
function readPlanParams(p: URLSearchParams): Partial<PlanForm> | undefined {
  if (!p.has("days")) return undefined;
  const interests = (p.get("i") ?? "").split(",").filter((x): x is Interest => ["heritage", "food", "museums", "nature", "spiritual"].includes(x));
  const pace = p.get("pace") === "packed" ? "packed" : "relaxed";
  const budget = (["low", "mid", "high"] as const).find((b) => b === p.get("budget")) ?? "mid";
  return { days: Math.min(5, Math.max(1, Number(p.get("days")) || 2)), start: Math.min(13, Math.max(0, Number(p.get("start")) || 0)), interests: interests.length ? interests : ["heritage", "food"], pace, budget };
}
