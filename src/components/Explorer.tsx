"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, animate, motion, useDragControls, useMotionValue, useMotionValueEvent } from "framer-motion";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { CITIES, getCity } from "@/data";
import type { City, Interest, Place } from "@/data/types";
import type { Plan } from "@/lib/planner";
import Dropdown from "./explore/Dropdown";
import PlaceCard from "./explore/PlaceCard";
import { groupOf, KIND, type Group } from "./explore/kinds";
import { LandmarkShape } from "./home/Landmarks";
import { CITY_CARDS } from "@/data/upcoming";
import PlaceDetail from "./ui/PlaceDetail";
import Planner, { type PlanForm } from "./ui/Planner";
import Search from "./ui/Search";
import { getGuide } from "@/data/guides";
import { resolveTrail, TRAIL_STYLE } from "@/lib/trails";
import { TrailDetail, TrailList } from "./guide/Trails";
import { DishDetail, DishRow } from "./guide/Dishes";
import CityGuide, { AreaDetail } from "./guide/CityGuide";
import { CityIdContext } from "./saved/Heart";
import ToolStrip from "./tools/ToolStrip";

// Start downloading the map code as soon as this module loads, in parallel with hydration
const loadMap = () => import("./map/CityMap");
if (typeof window !== "undefined") void loadMap();
const CityMap = dynamic(loadMap, { ssr: false, loading: () => <div className="grid h-full place-items-center"><p className="eyebrow animate-pulse">Loading the map</p></div> });

type Filter = "all" | Group;
type Budget = "any" | "free" | "100" | "300" | "treat";
type Sort = "top" | "cheap" | "dear" | "az";
type Tab = "explore" | "trails" | "guide" | "plan";
const TAB_LABEL: Record<Tab, string> = { explore: "Explore", trails: "Trails", guide: "Guide", plan: "Plan a trip" };
const readTab = (t: string | null): Tab => (t === "plan" || t === "trails" || t === "guide" ? t : "explore");

const FILTERS: [Filter, string][] = [["all", "All"], ["food", "Street food"], ["cafe", "Cafes"], ["sight", "Sights"]];
const BUDGETS: [Budget, string][] = [["any", "Any budget"], ["free", "Free"], ["100", "Up to ₹100"], ["300", "Up to ₹300"], ["treat", "Over ₹300"]];
const SORTS: [Sort, string][] = [["top", "Top picks first"], ["cheap", "Price: low to high"], ["dear", "Price: high to low"], ["az", "Name: A to Z"]];

/** Per-person cost against a budget band. Places with no known price only show under "Any budget". */
const fits = (p: Place, b: Budget) =>
  b === "any" || (p.cost != null && (b === "free" ? p.cost === 0 : b === "100" ? p.cost <= 100 : b === "300" ? p.cost <= 300 : p.cost > 300));
const SORTERS: Record<Sort, (a: Place, b: Place) => number> = {
  top: (a, b) => (b.priority ?? 3) - (a.priority ?? 3) || (a.cost ?? 9999) - (b.cost ?? 9999),
  cheap: (a, b) => (a.cost ?? 9999) - (b.cost ?? 9999) || (b.priority ?? 3) - (a.priority ?? 3),
  dear: (a, b) => (b.cost ?? -1) - (a.cost ?? -1) || (b.priority ?? 3) - (a.priority ?? 3),
  az: (a, b) => a.name.localeCompare(b.name),
};

const mq = "(min-width: 768px)";
const subscribe = (cb: () => void) => { const m = window.matchMedia(mq); m.addEventListener("change", cb); return () => m.removeEventListener("change", cb); };
/** true on tablets and desktops. The server renders the desktop layout. */
const useDesktop = () => useSyncExternalStore(subscribe, () => window.matchMedia(mq).matches, () => true);

/** Phone bottom sheet: heights it rests at, in px from the bottom of the screen */
type Snap = "peek" | "half" | "full";

export default function Explorer({ cityId }: { cityId: string }) {
  const city = getCity(cityId)!;
  const guide = getGuide(cityId);
  const router = useRouter();
  const params = useSearchParams();
  const desktop = useDesktop();
  const [selected, setSelected] = useState<string | null>(params.get("place"));
  const [hovered, setHovered] = useState<string | null>(null);
  const [filter, setFilter] = useState<Filter>("all");
  const [budget, setBudget] = useState<Budget>("any");
  const [sort, setSort] = useState<Sort>("top");
  const [tab, setTab] = useState<Tab>(readTab(params.get("tab")));
  const [dish, setDish] = useState<string | null>(params.get("dish"));
  const [trailId, setTrailId] = useState<string | null>(params.get("trail"));
  const [night, setNight] = useState(params.get("night") === "1");
  const [areaId, setAreaId] = useState<string | null>(null);
  // The night-map note shows for a few seconds after switching
  const [nightTip, setNightTip] = useState(false);
  useEffect(() => {
    if (!night) return;
    const show = setTimeout(() => setNightTip(true), 0), hide = setTimeout(() => setNightTip(false), 6000);
    return () => { clearTimeout(show); clearTimeout(hide); setNightTip(false); };
  }, [night]);
  // Settings handed over from the /plan page
  const [initial] = useState(() => readPlanParams(params));
  const [plan, setPlan] = useState<Plan | null>(null);
  const [day, setDay] = useState(0);
  const [mustSee, setMustSee] = useState<string | undefined>();
  const [mode, setMode] = useState<"3d" | "2d">("3d");
  const [recenter, setRecenter] = useState(0);
  const [snap, setSnap] = useState<Snap>(params.get("place") || params.get("tab") ? "half" : "peek");
  const [sheetH, setSheetH] = useState(0);
  const panel = useRef<HTMLElement>(null);
  // Width of the desktop side panel (it scales with the window), so the map centres on the open part
  const [panelW, setPanelW] = useState(560);
  useEffect(() => {
    const el = panel.current;
    if (!el || !desktop) return;
    const ro = new ResizeObserver(() => setPanelW(el.offsetWidth + 16));
    ro.observe(el);
    return () => ro.disconnect();
  }, [desktop]);
  const tabBar = useRef<HTMLDivElement>(null);
  // Opening a place or switching tabs: bring the panel back to the top of its content
  useEffect(() => {
    const a = panel.current, t = tabBar.current;
    if (a && t && a.scrollTop > t.offsetTop) a.scrollTo({ top: t.offsetTop, behavior: "smooth" });
  }, [selected, tab, dish, trailId]);

  // Opening a place keeps you on the Trails tab when you came from a trail
  const select = (id: string) => { setSelected(id); setTab((t) => (t === "plan" ? "explore" : t)); setPlan(null); setSnap("half"); };
  const trail = guide?.trails.find((t) => t.id === trailId);
  const trailRoute = useMemo(() => {
    const t = guide?.trails.find((x) => x.id === trailId);
    if (!t || tab !== "trails") return null;
    const k = TRAIL_STYLE[t.kind];
    return { stops: resolveTrail(getCity(cityId)!, t).stops, from: k.from, to: k.to };
  }, [guide, trailId, tab, cityId]);
  const dishIndex = guide?.dishes.findIndex((d) => d.id === dish) ?? -1;
  const openDish = dishIndex >= 0 && tab === "explore" ? guide!.dishes[dishIndex] : null;
  const areaIndex = guide?.areas?.findIndex((a) => a.id === areaId) ?? -1;
  const openArea = areaIndex >= 0 && tab === "guide" ? guide!.areas![areaIndex] : null;
  // "Whole area" and zone chips: frame every place, or the places inside one zone (a fresh array each press re-frames)
  const [frame, setFrame] = useState<{ id: string; ids: string[] } | null>(null);
  const frameTo = (id: string) => {
    const z = city.zones?.find((x) => x.name === id);
    const inZone = (p: Place) => !z || (p.ll[0] >= z.box[0][0] && p.ll[0] <= z.box[1][0] && p.ll[1] >= z.box[0][1] && p.ll[1] <= z.box[1][1]);
    setSelected(null); setDish(null); setAreaId(null);
    setFrame({ id, ids: city.places.filter(inZone).map((p) => p.id) });
  };
  const focusIds = openDish?.places ?? openArea?.places ?? frame?.ids ?? null;
  const place = city.places.find((p) => p.id === selected);
  const hasFar = city.places.some((p) => p.dayTrip) || !!city.zones?.length;
  const counts = useMemo(() => {
    const c: Record<Filter, number> = { all: 0, food: 0, cafe: 0, sight: 0 };
    for (const p of getCity(cityId)!.places) if (fits(p, budget)) { c.all++; c[groupOf(p)]++; }
    return c;
  }, [cityId, budget]);
  const list = useMemo(() => getCity(cityId)!.places.filter((p) => (filter === "all" || groupOf(p) === filter) && fits(p, budget)).sort(SORTERS[sort]), [cityId, filter, budget, sort]);
  const visible = useMemo(() => {
    const d = guide?.dishes.find((x) => x.id === dish);
    if (d && tab === "explore") return new Set(d.places);
    const a = guide?.areas?.find((x) => x.id === areaId);
    if (a && tab === "guide") return new Set(a.places);
    return filter === "all" && budget === "any" ? null : new Set(list.map((p) => p.id));
  }, [list, filter, budget, dish, guide, tab, areaId]);

  const filters = (
    <FilterBar filter={filter} setFilter={setFilter} counts={counts} budget={budget} setBudget={setBudget} sort={sort} setSort={setSort} shown={list.length} />
  );
  const body = (
    <AnimatePresence mode="wait" initial={false}>
      {tab === "plan" ? (
        <motion.div key="plan" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <Planner city={city} plan={plan} day={day} mustSee={mustSee} cities={CITIES} onPlan={(p) => { setPlan(p); setDay(0); setSelected(null); setMustSee(undefined); }} onDay={setDay} onCity={(id) => router.push(`/${id}?tab=plan`)} initial={initial} />
        </motion.div>
      ) : place ? (
        <PlaceDetail key={place.id} city={city} place={place} tags={[guide?.gems?.includes(place.id) && "Hidden gem", guide?.photo?.includes(place.id) && "Photo spot"].filter((x): x is string => !!x)} onBack={() => setSelected(null)} onPlan={() => { setMustSee(place.id); setTab("plan"); setSnap("full"); }} />
      ) : tab === "trails" && guide ? (
        trail ? (
          <TrailDetail key={trail.id} city={city} trail={trail} onBack={() => setTrailId(null)} onPlace={select} />
        ) : (
          <motion.div key="trails" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <TrailList city={city} trails={guide.trails} onOpen={(id) => { setTrailId(id); setSnap("half"); }} />
          </motion.div>
        )
      ) : tab === "guide" && guide ? (
        openArea ? (
          <AreaDetail key={openArea.id} city={city} area={openArea} index={areaIndex} onBack={() => setAreaId(null)} onPlace={select} />
        ) : (
          <motion.div key="guide" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <CityGuide city={city} guide={guide} onArea={(id) => { setAreaId(id); setSnap("half"); }} />
          </motion.div>
        )
      ) : openDish ? (
        <DishDetail key={openDish.id} city={city} dish={openDish} index={dishIndex} onBack={() => setDish(null)} onPlace={select} />
      ) : (
        <motion.div key="list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <ToolStrip city={city} />
          {filters}
          {!list.length && <p className="py-10 text-center text-[var(--mute)]">Nothing here at this budget yet. Try a wider one.</p>}
          {filter === "all" && budget === "any" && sort === "top" ? (
            <div className="-mx-6 mt-2 md:-mx-6">
              {([["top", "Top picks"], ["dish", ""], ["food", "Street food"], ["cafe", "Cafes"], ["sight", "Sights"], ["gems", "Hidden gems"], ["photo", "Photo spots"]] as const).map(([k, title]) => {
                if (k === "dish") return guide?.dishes.length ? <DishRow key="dish" dishes={guide.dishes} onOpen={(id) => { setDish(id); setSnap("half"); }} wide={desktop} /> : null;
                const items = k === "top" ? list.filter((p) => (p.priority ?? 0) >= 5)
                  : k === "gems" ? [...new Set([...(guide?.gems ?? []), ...list.filter((p) => p.label === "Hidden gem").map((p) => p.id)])].map((id) => list.find((p) => p.id === id)).filter((p) => !!p)
                  : k === "photo" ? (guide?.photo ?? []).map((id) => list.find((p) => p.id === id)).filter((p) => !!p)
                  : list.filter((p) => groupOf(p) === k);
                if (!items.length) return null;
                return <CardRow key={k} title={title} count={items.length} items={items} onOpen={select} onHover={desktop ? setHovered : undefined} onAll={k === "top" || k === "photo" ? undefined : k === "gems" ? () => router.push(`/hidden-gems?city=${city.id}`) : () => setFilter(k)} wide={desktop} />;
              })}
            </div>
          ) : (
          <div className={`mt-3 grid gap-3 ${desktop ? "grid-cols-2 gap-4" : "grid-cols-1"}`}>
            {list.map((p, i) => (
              <motion.div key={p.id} layout="position" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i, 10) * 0.025, duration: 0.35 }}>
                <PlaceCard place={p} onOpen={select} onHover={desktop ? setHovered : undefined} variant={desktop ? "grid" : "row"} />
              </motion.div>
            ))}
          </div>
          )}
          <p className="mt-6 text-[12.5px] leading-relaxed text-[var(--mute)]">Prices change. Places marked as verified name the travel or food site the price came from; check before you go.</p>
        </motion.div>
      )}
    </AnimatePresence>
  );

  const tabList: Tab[] = (["explore", "trails", "guide", "plan"] as const).filter((t) => (t === "trails" ? !!guide?.trails.length : t === "guide" ? !!(guide?.climate || guide?.areas) : true));
  const tabs = (
    <div role="tablist" className="flex rounded-full bg-[var(--paper2)] p-1">
      {tabList.map((t) => (
        <button key={t} role="tab" aria-selected={tab === t} onClick={() => { setTab(t); setSelected(null); if (t !== "trails") setTrailId(null); if (t !== "guide") setAreaId(null); if (!desktop && t !== "explore") setSnap(t === "trails" ? "half" : "full"); }}
          className={`relative min-h-9 flex-1 rounded-full ${tabList.length > 3 ? "px-2" : "px-4"} text-[14px] font-medium transition-colors ${tab === t ? "text-[var(--ink)]" : "text-[var(--mute)] hover:text-[var(--ink2)]"}`}>
          {tab === t && <motion.span layoutId="tab-pill" className="absolute inset-0 rounded-full bg-[var(--card)] shadow-sm" transition={{ type: "spring", stiffness: 500, damping: 40 }} />}
          <span className="relative whitespace-nowrap">{t === "plan" && !desktop && tabList.length > 3 ? "Plan" : TAB_LABEL[t]}</span>
        </button>
      ))}
    </div>
  );

  const header = <CityHeader city={city} compact={!desktop} />;
  const onSearch = (c: string, p: string) => (c === city.id ? select(p) : router.push(`/${c}?place=${p}`));

  return (
    <CityIdContext.Provider value={city.id}>
    <div className="relative h-dvh overflow-hidden bg-[var(--paper2)]">
      <div className="absolute inset-0">
        <CityMap city={city} selected={selected} visible={visible} plan={tab === "plan" ? plan : null} planDay={day} onSelect={select}
          hovered={hovered} mode={mode} recenter={recenter} inset={desktop ? { left: panelW } : { bottom: sheetH }}
          trail={trailRoute} focus={focusIds && !selected ? focusIds : null} night={night} nightGuide={guide?.night} />
      </div>

      {(desktop || snap !== "full") && <MapButtons mode={mode} setMode={setMode} night={night} setNight={setNight} onRecenter={() => { setSelected(null); setRecenter((n) => n + 1); }} desktop={desktop} />}
      <AnimatePresence>
        {night && nightTip && (desktop || snap !== "full") && (
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            className={`pointer-events-none absolute z-10 max-w-[300px] rounded-2xl bg-[#101a33]/90 px-4 py-3 text-[13px] leading-snug text-white shadow-[0_12px_30px_-12px_rgba(0,0,0,.6)] ring-1 ring-white/10 backdrop-blur ${desktop ? "bottom-6 left-[calc(clamp(440px,38vw,560px)+32px)]" : "top-[70px] left-3 max-w-[calc(100vw-90px)]"}`}>
            <p className="font-semibold text-[#ffd27a]">Night map</p>
            <p className="mt-0.5 text-white/85">Glowing pins are monuments lit up after dark and food spots that stay open late.</p>
          </motion.div>
        )}
      </AnimatePresence>

      {hasFar && (desktop || snap !== "full") && (
        <div className={`absolute z-10 flex gap-2 ${desktop ? "top-4 right-[76px] flex-wrap justify-end" : "top-[70px] right-[60px] left-3 overflow-x-auto [scrollbar-width:none]"}`}>
          {["Whole area", ...(city.zones?.map((z) => z.name) ?? [])].map((name) => (
            <button key={name} onClick={() => frameTo(name)} aria-pressed={frame?.id === name}
              className={`flex min-h-10 shrink-0 items-center gap-2 rounded-full py-1.5 pr-4 pl-1.5 text-[14px] font-medium whitespace-nowrap shadow-[0_10px_30px_-12px_rgba(12,58,66,.45)] ring-1 transition-colors ${frame?.id === name ? "bg-[var(--ink)] text-white ring-[var(--ink)]" : "bg-[var(--card)] text-[var(--ink)] ring-[var(--line)] hover:ring-[var(--ink2)]"}`}>
              <span className={`grid h-7 w-7 place-items-center rounded-full ${frame?.id === name ? "bg-white/15" : "bg-[var(--sight)] text-[#3a2600]"}`} aria-hidden>{name === "Whole area" ? "⤢" : "◎"}</span>{name}
            </button>
          ))}
        </div>
      )}

      {desktop ? (
        <aside ref={panel} className="panel-scroll absolute top-4 bottom-4 left-4 z-20 w-[clamp(440px,38vw,560px)] overflow-x-hidden overflow-y-auto rounded-[30px] bg-[var(--paper)] shadow-[0_30px_80px_-30px_rgba(12,58,66,.55)] ring-1 ring-black/5">
          <CityBanner city={city}>
            <div className="flex items-center gap-3 px-5 pt-5">
              <Link href="/" className="font-display grid h-[46px] shrink-0 place-items-center rounded-full bg-[var(--night)] px-5 text-[22px] leading-none text-white shadow-[0_8px_20px_-10px_rgba(0,0,0,.5)]">Shehar</Link>
              <div className="min-w-0 flex-1"><Search onPlace={onSearch} /></div>
            </div>
          </CityBanner>
          <div className="px-6 pt-5">{header}</div>
          <div ref={tabBar} className="sticky top-0 z-20 border-b border-[var(--line)] bg-[var(--paper)] px-6 pt-4 pb-3 shadow-[0_10px_16px_-14px_rgba(12,58,66,.35)]">{tabs}</div>
          <div className="px-6 pt-1 pb-8">{body}</div>
        </aside>
      ) : (
        <>
          <div className="absolute inset-x-3 top-3 z-20 flex items-center gap-2">
            <Link href="/" aria-label="Shehar home" className="font-display grid h-[46px] w-[46px] shrink-0 place-items-center rounded-full bg-[var(--night)] text-[22px] leading-none text-white shadow-[0_10px_30px_-12px_rgba(12,58,66,.5)]">S</Link>
            <div className="min-w-0 flex-1"><Search onPlace={onSearch} /></div>
          </div>
          <Sheet snap={snap} setSnap={setSnap} onHeight={setSheetH}
            head={place && tab === "explore" ? null : <div className="px-5">{header}{snap !== "peek" && <div className="mt-2.5">{tabs}</div>}</div>}
            peek={
              tab === "explore" && !place ? (
                <div className="pt-2.5">
                  <div className="no-scrollbar flex gap-2 overflow-x-auto px-5 pb-1">
                    {FILTERS.map(([k, l]) => (
                      <button key={k} className="chip chip-sm shrink-0" aria-pressed={filter === k} onClick={() => setFilter(k)}>{l} <span className="num opacity-60">{counts[k]}</span></button>
                    ))}
                    {guide?.trails.length ? <button className="chip chip-sm shrink-0 !border-transparent !bg-[var(--accent)] !text-white" onClick={() => { setTab("trails"); setSnap("half"); }}>Trails <span className="num opacity-80">{guide.trails.length}</span></button> : null}
                    {guide?.climate ? <button className="chip chip-sm shrink-0 !border-transparent !bg-[var(--night)] !text-white" onClick={() => { setTab("guide"); setSnap("full"); }}>City guide</button> : null}
                    {guide?.dishes.length ? <button className="chip chip-sm shrink-0" onClick={() => { setFilter("all"); setBudget("any"); setSort("top"); setSnap("full"); }}>Dishes <span className="num opacity-60">{guide.dishes.length}</span></button> : null}
                  </div>
                  <div className="no-scrollbar mt-2.5 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-5 px-5 pb-4">
                    {list.map((p) => (
                      <div key={p.id} className="w-[84vw] max-w-[340px] shrink-0 snap-start"><PlaceCard place={p} onOpen={select} variant="row" /></div>
                    ))}
                  </div>
                </div>
              ) : null
            }>
            <div className="px-6 pt-3 pb-10">
              {body}
              <p className="mt-4 text-[11.5px] text-[var(--mute)]">Map data © OpenStreetMap contributors · Tiles by OpenFreeMap</p>
            </div>
          </Sheet>
        </>
      )}
    </div>
    </CityIdContext.Provider>
  );
}

/** Coloured strip at the top of the panel: the city's colour with its landmark and a skyline behind. */
function CityBanner({ city, children }: { city: City; children: React.ReactNode }) {
  const card = CITY_CARDS.find((c) => c.id === city.id);
  const color = card?.color ?? "#0f6e78";
  return (
    <div className="relative h-[176px] shrink-0 overflow-hidden" style={{ background: `linear-gradient(160deg, ${color}, color-mix(in srgb, ${color} 70%, #000))` }}>
      <div className="absolute inset-0 bg-[radial-gradient(80%_90%_at_85%_10%,rgba(255,255,255,.4),transparent_60%)]" />
      <div className="absolute right-[18%] bottom-[34%] h-16 w-16 rounded-full bg-[radial-gradient(circle_at_40%_35%,#fff6d8,#ffd166_60%,#f6a73b)] opacity-90" />
      <svg viewBox="0 0 600 120" preserveAspectRatio="xMidYMax slice" aria-hidden className="absolute inset-x-0 bottom-0 h-[62%] w-full">
        {(["dome", "fort", "temple", "minar", "palace", "gate"] as const).map((k, i) => (
          <svg key={k} x={i * 100 - 10} y={40} width={110} height={80} viewBox="0 0 200 200" preserveAspectRatio="xMidYMax meet"><LandmarkShape kind={k} fill="rgba(255,255,255,.22)" shade="rgba(255,255,255,.14)" detail="rgba(0,0,0,.05)" /></svg>
        ))}
        {card && <svg x={360} y={-6} width={200} height={126} viewBox="0 0 200 200" preserveAspectRatio="xMidYMax meet"><LandmarkShape kind={card.signature} fill="rgba(255,255,255,.95)" shade="rgba(255,255,255,.62)" detail="rgba(0,0,0,.12)" /></svg>}
        <rect x="0" y="114" width="600" height="6" fill="rgba(0,0,0,.12)" />
      </svg>
      <div className="relative">{children}</div>
    </div>
  );
}

/** A titled, swipeable row of place cards. */
function CardRow({ title, count, items, onOpen, onHover, onAll, wide }: { title: string; count: number; items: Place[]; onOpen: (id: string) => void; onHover?: (id: string | null) => void; onAll?: () => void; wide: boolean }) {
  return (
    <section className="mt-5 first:mt-2" aria-label={title}>
      <div className="flex items-baseline justify-between px-6">
        <h2 className="font-display text-[26px] leading-none">{title} <span className="num font-sans text-[13px] text-[var(--mute)]">{count}</span></h2>
        {onAll && <button onClick={onAll} className="text-[13.5px] font-medium text-[var(--accent)] hover:underline">See all</button>}
      </div>
      <div className="no-scrollbar mt-3 flex snap-x snap-mandatory gap-3.5 overflow-x-auto scroll-px-6 px-6 pb-3">
        {items.map((p) => (
          <div key={p.id} className={`shrink-0 snap-start ${wide ? "w-[42%]" : "w-[68vw] max-w-[280px]"}`}>
            <PlaceCard place={p} onOpen={onOpen} onHover={onHover} />
          </div>
        ))}
      </div>
    </section>
  );
}

function CityHeader({ city, compact }: { city: City; compact: boolean }) {
  const food = city.places.filter((p) => p.kind === "food").length, sights = city.places.filter((p) => p.kind === "sight").length;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <motion.h1 key={city.id} initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
          className={`font-display leading-none tracking-[-0.02em] ${compact ? "text-[30px]" : "text-[48px]"}`}>{city.name}</motion.h1>
        <p className="eyebrow shrink-0">{city.state}</p>
      </div>
      {!compact && <p className="mt-3 text-[15px] leading-snug text-[var(--ink2)]">{city.tagline}.</p>}
      {!compact && (
        <p className="num mt-1.5 flex flex-wrap gap-x-3 text-[13px] text-[var(--mute)]">
          <span><Dot c={KIND.food.bg} />{food} food spots</span><span><Dot c={KIND.sight.bg} />{sights} sights</span>
        </p>
      )}
    </div>
  );
}

const Dot = ({ c }: { c: string }) => <span className="mr-1.5 inline-block h-2 w-2 translate-y-[-1px] rounded-full" style={{ background: c }} />;

function FilterBar({ filter, setFilter, counts, budget, setBudget, sort, setSort, shown }: {
  filter: Filter; setFilter: (f: Filter) => void; counts: Record<Filter, number>;
  budget: Budget; setBudget: (b: Budget) => void; sort: Sort; setSort: (s: Sort) => void; shown: number;
}) {
  return (
    <div>
      {/* Category: a segmented control */}
      <div role="radiogroup" aria-label="Show" className="grid grid-cols-4 gap-1 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-1">
        {FILTERS.map(([k, l]) => (
          <button key={k} role="radio" aria-checked={filter === k} onClick={() => setFilter(k)}
            className={`relative flex min-h-12 flex-col items-center justify-center rounded-xl px-1 text-center leading-tight transition-colors ${filter === k ? "text-white" : "text-[var(--ink2)] hover:bg-[var(--paper)]"}`}>
            {filter === k && <motion.span layoutId="seg" className="absolute inset-0 rounded-xl bg-[var(--ink)]" transition={{ type: "spring", stiffness: 500, damping: 40 }} />}
            <span className="relative text-[13px] font-medium">{l}</span>
            <span className={`num relative text-[11.5px] ${filter === k ? "text-white/70" : "text-[var(--mute)]"}`}>{counts[k]}</span>
          </button>
        ))}
      </div>
      <div className="mt-2.5 grid grid-cols-2 gap-2.5">
        <Dropdown label="Sort" value={sort} onChange={setSort} options={SORTS.map(([value, label]) => ({ value, label }))} />
        <Dropdown label="Budget" value={budget} onChange={setBudget} align="right" options={BUDGETS.map(([value, label]) => ({ value, label }))} />
      </div>
      <div className="mt-3 flex items-center justify-between text-[13px] text-[var(--mute)]">
        <span className="num">{shown} {shown === 1 ? "place" : "places"}</span>
        {(filter !== "all" || budget !== "any" || sort !== "top") && (
          <button onClick={() => { setFilter("all"); setBudget("any"); setSort("top"); }} className="font-medium text-[var(--accent)] hover:underline">Clear filters</button>
        )}
      </div>
    </div>
  );
}

function MapButtons({ mode, setMode, night, setNight, onRecenter, desktop }: { mode: "3d" | "2d"; setMode: (m: "3d" | "2d") => void; night: boolean; setNight: (n: boolean) => void; onRecenter: () => void; desktop: boolean }) {
  return (
    <div className={`absolute z-10 flex flex-col overflow-hidden rounded-2xl shadow-[0_12px_30px_-12px_rgba(12,58,66,.5)] ring-1 ring-black/5 ${desktop ? "top-4 right-4" : "top-[70px] right-3"}`}>
      <button className="map-btn text-[13px] font-semibold" aria-label={mode === "3d" ? "Switch to flat map" : "Switch to 3D map"} onClick={() => setMode(mode === "3d" ? "2d" : "3d")}>{mode === "3d" ? "2D" : "3D"}</button>
      <button className={`map-btn ${night ? "!bg-[#101a33] !text-[#ffd27a]" : ""}`} aria-pressed={night} aria-label={night ? "Switch to day map" : "Switch to night map"} title={night ? "Day map" : "Night map"} onClick={() => setNight(!night)}>
        {night ? (
          <svg viewBox="0 0 24 24" className="h-[19px] w-[19px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="4.2" fill="currentColor" /><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" /></svg>
        ) : (
          <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" /></svg>
        )}
      </button>
      <button className="map-btn" aria-label="Back to city overview" onClick={onRecenter}>
        <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="12" r="7" /><circle cx="12" cy="12" r="2" fill="currentColor" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3" /></svg>
      </button>
    </div>
  );
}

/** Phone bottom sheet. Drag the top part between three heights; the body scrolls when open. */
function Sheet({ snap, setSnap, onHeight, head, peek, children }: { snap: Snap; setSnap: (s: Snap) => void; onHeight: (h: number) => void; head: React.ReactNode; peek: React.ReactNode; children: React.ReactNode }) {
  const controls = useDragControls();
  const [vh, setVh] = useState(800);
  useEffect(() => {
    const r = () => setVh(window.innerHeight);
    r(); window.addEventListener("resize", r);
    return () => window.removeEventListener("resize", r);
  }, []);
  const full = Math.round(vh - 72);
  const heights: Record<Snap, number> = { peek: Math.min(peek ? 262 : 150, full), half: Math.round(vh * 0.56), full };
  const y = useMotionValue(full - heights[snap]);
  useEffect(() => {
    const target = full - heights[snap];
    const a = animate(y, target, { type: "spring", stiffness: 380, damping: 40 });
    onHeight(heights[snap]);
    return () => a.stop();
    // heights derive from vh and whether a peek row exists
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [snap, vh, !!peek]);
  useMotionValueEvent(y, "animationComplete", () => onHeight(full - y.get()));

  const showPeek = snap === "peek" && peek;
  return (
    <motion.section
      aria-label="Places"
      drag="y" dragListener={false} dragControls={controls} dragConstraints={{ top: 0, bottom: full - heights.peek }} dragElastic={0.08} dragMomentum={false}
      onDragEnd={(_, info) => {
        const at = full - (y.get() + info.velocity.y * 0.15);
        const order: Snap[] = ["peek", "half", "full"];
        setSnap(order.reduce((best, s) => (Math.abs(heights[s] - at) < Math.abs(heights[best] - at) ? s : best), "peek" as Snap));
      }}
      style={{ y, height: full }}
      className="fixed inset-x-0 bottom-0 z-30 flex flex-col rounded-t-[28px] bg-[var(--paper)] shadow-[0_-20px_60px_-20px_rgba(12,58,66,.5)]"
    >
      <div onPointerDown={(e) => controls.start(e)} className="shrink-0 cursor-grab touch-none pb-1 active:cursor-grabbing">
        <button aria-label={snap === "full" ? "Shrink panel" : "Expand panel"} onClick={() => setSnap(snap === "full" ? "peek" : "full")} className="mx-auto block px-8 pt-2.5 pb-3">
          <span className="block h-1.5 w-11 rounded-full bg-[var(--line2)]" />
        </button>
        {head}
      </div>
      {showPeek ? peek : <div className="sheet-scroll min-h-0 flex-1 overflow-y-auto">{children}</div>}
    </motion.section>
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
