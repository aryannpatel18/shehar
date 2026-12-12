"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import type { Place } from "@/data/types";
import type { PlanCity } from "@/lib/planData";
import {
  buildTrip, dateOf, decodeTrip, defaultOptions, encodeTrip, GROUPS, TIERS, tripCost, tripIcs, tripText, tripTips,
  type SavedTrip, type TripDay, type TripOptions,
} from "@/lib/trip";
import Setup from "./Setup";
import { DayCard } from "./Itinerary";

const PlanMap = dynamic(() => import("./PlanMap"), { ssr: false, loading: () => <div className="h-full w-full bg-[#fbe7c6]" /> });

const DRAFT = "shehar-plan-draft";
const SAVED = "shehar-trips";

const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const read = <T,>(k: string, fallback: T): T => { try { const v = localStorage.getItem(k); return v ? (JSON.parse(v) as T) : fallback; } catch { return fallback; } };

/** Where the planner starts: a shared link, a ?city= link from a city page, the last draft, or a blank trip. */
function initial(cities: PlanCity[]): { o: TripOptions; days: TripDay[] | null } {
  const q = new URLSearchParams(window.location.search);
  const t = q.get("t");
  if (t) { const got = decodeTrip(t, cities); if (got) return got; }
  const tomorrow = new Date(); tomorrow.setDate(tomorrow.getDate() + 1);
  const city = q.get("city");
  if (city && cities.some((c) => c.id === city)) return { o: defaultOptions(iso(tomorrow), city), days: null };
  const draft = read<{ o: TripOptions; days: TripDay[] | null } | null>(DRAFT, null);
  if (draft?.o?.legs) return { o: { ...defaultOptions(iso(tomorrow)), ...draft.o }, days: draft.days };
  return { o: defaultOptions(iso(tomorrow)), days: null };
}

const subscribeWide = (cb: () => void) => { const m = window.matchMedia("(min-width: 768px)"); m.addEventListener("change", cb); return () => m.removeEventListener("change", cb); };

/** The trip planner page: options first, then an editable day-by-day plan beside a map. */
export default function TripPlanner({ cities }: { cities: PlanCity[] }) {
  const [start] = useState(() => initial(cities));
  const [o, setO] = useState<TripOptions>(start.o);
  const [days, setDays] = useState<TripDay[] | null>(start.days);
  const [view, setView] = useState<"setup" | "trip">(start.days ? "trip" : "setup");
  const [sel, setSel] = useState<number | null>(0);
  const [hover, setHover] = useState<string | null>(null);
  const [mapOpen, setMapOpen] = useState(false);
  const [savedOpen, setSavedOpen] = useState(false);
  const [saved, setSaved] = useState<SavedTrip[]>(() => read(SAVED, []));
  const [toast, setToast] = useState("");
  const wide = useSyncExternalStore(subscribeWide, () => window.matchMedia("(min-width: 768px)").matches, () => true);

  // Keep the work in progress, so a refresh or a closed tab does not lose it
  useEffect(() => { try { localStorage.setItem(DRAFT, JSON.stringify({ o, days })); } catch {} }, [o, days]);
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(""), 2600); return () => clearTimeout(t); }, [toast]);

  const byId = (id: string) => cities.find((c) => c.id === id)!;
  const build = () => {
    setDays(buildTrip(o, cities));
    setSel(0);
    setView("trip");
    window.scrollTo({ top: 0 });
  };
  const persist = (list: SavedTrip[]) => { setSaved(list); try { localStorage.setItem(SAVED, JSON.stringify(list)); } catch {} };
  const route = days ? [...new Set(days.map((d) => d.city))].map((id) => byId(id).name) : [];
  const save = () => {
    if (!days) return;
    const name = `${route.join(" → ")}, ${dateOf(o, 0).toLocaleDateString("en-IN", { month: "short", year: "numeric" })}`;
    persist([{ id: String(Date.now()), name, saved: Date.now(), o, days }, ...saved.filter((s) => s.name !== name)].slice(0, 20));
    setToast("Saved on this device. Find it under My trips.");
  };
  const link = () => `${window.location.origin}/plan?t=${encodeTrip(o, days ?? [])}`;
  const share = async () => {
    if (!days) return;
    const url = link();
    try {
      if (navigator.share && !wide) await navigator.share({ title: `${route.join(" → ")} trip`, url });
      else { await navigator.clipboard.writeText(url); setToast("Link copied. Anyone with it sees this exact plan."); }
    } catch { /* closed the share sheet */ }
  };
  const whatsapp = () => days && window.open(`https://wa.me/?text=${encodeURIComponent(`${tripText(o, days, cities)}\n\nOpen the plan: ${link()}`)}`, "_blank", "noopener");
  const ics = () => {
    if (!days) return;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([tripIcs(o, days, cities)], { type: "text/calendar" }));
    a.download = `${route.join("-").toLowerCase().replace(/[^a-z-]/g, "")}-trip.ics`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  const pickDay = (i: number) => { setSel(i); document.getElementById(`day-${i}`)?.scrollIntoView({ behavior: "smooth", block: "start" }); };

  return (
    <main className="min-h-dvh bg-[var(--paper)] text-[var(--ink)]">
      <nav className="no-print sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--paper)]/92 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-[1400px] items-center gap-3 px-[max(3vw,16px)]">
          <Link href="/" className="font-display text-[28px] leading-none">Shehar</Link>
          <span className="hidden text-[var(--line2)] sm:inline">/</span>
          <span className="hidden text-[15px] font-medium sm:inline">Trip planner</span>
          <span className="flex-1" />
          {view === "trip" && <button className="chip chip-sm" onClick={() => setView("setup")}>Edit options</button>}
          <button className="chip chip-sm" onClick={() => setSavedOpen(true)}>My trips{saved.length ? ` (${saved.length})` : ""}</button>
        </div>
      </nav>

      {view === "setup" ? (
        <div className="mx-auto max-w-[1000px] px-[max(5vw,18px)] pt-10">
          <p className="eyebrow">Trip planner</p>
          <h1 className="font-display mt-3 max-w-[16ch] text-[clamp(44px,7vw,88px)] leading-[0.95] tracking-[-0.025em]">Build your own India trip</h1>
          <p className="mt-5 max-w-[56ch] text-[17px] leading-[1.6] text-[var(--ink2)]">One city or ten. Set the days, the people, the budget and what you love, and get an hour-by-hour plan with food stops, train times and a full cost estimate. Then drag things around until it&apos;s yours.</p>
          {days && <button className="btn-ghost mt-6" onClick={() => setView("trip")}>← Back to my plan (keeps your edits)</button>}
          <Setup o={o} set={(f) => setO(f)} cities={cities} onBuild={build} />
        </div>
      ) : days && (
        <div className="mx-auto max-w-[1400px] md:grid md:grid-cols-[minmax(380px,560px)_1fr]">
          <section className="px-[max(3vw,14px)] pt-6 pb-32 md:pr-6">
            <Summary o={o} days={days} cities={cities} route={route} />
            <div className="no-print mt-4 flex flex-wrap gap-2">
              <button className="btn-primary !min-h-11 !px-5" onClick={save}>Save trip</button>
              <button className="btn-ghost !min-h-11 !px-5" onClick={share}>Share link</button>
              <button className="btn-ghost !min-h-11 !px-5" onClick={whatsapp}>WhatsApp</button>
              <button className="btn-ghost !min-h-11 !px-5" onClick={ics}>Add to calendar</button>
              <button className="btn-ghost !min-h-11 !px-5" onClick={() => window.print()}>Print</button>
            </div>
            <Cost o={o} days={days} cities={cities} />
            <Tips o={o} days={days} cities={cities} />

            <div className="no-print sticky top-16 z-20 -mx-[max(3vw,14px)] mt-8 bg-[var(--paper)]/95 px-[max(3vw,14px)] py-2.5 backdrop-blur md:-mr-6 md:pr-6">
              <div className="no-scrollbar flex gap-1.5 overflow-x-auto">
                <button className="chip chip-sm chip-quiet shrink-0" aria-pressed={sel === null} onClick={() => { setSel(null); if (!wide) setMapOpen(true); }}>Whole trip</button>
                {days.map((d, i) => (
                  <button key={i} className="chip chip-sm chip-quiet shrink-0" aria-pressed={sel === i} onClick={() => pickDay(i)}>
                    <span className="mr-1.5 inline-block h-2 w-2 rounded-full align-middle" style={{ background: byId(d.city).color }} />Day {i + 1}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-3 space-y-4">
              {days.map((_, i) => (
                <DayCard key={i} o={o} days={days} i={i} cities={cities} active={sel === i} onActive={() => setSel(i)} onChange={setDays} hover={hover} onHover={setHover} />
              ))}
            </div>
            <button className="no-print btn-ghost mt-6 w-full justify-center" onClick={() => setDays([...days, { city: days.at(-1)!.city, stops: [], start: days.at(-1)!.start > 11 * 60 ? 9 * 60 : days.at(-1)!.start, note: "An extra day. Add places to it, or keep it free." }])}>+ Add a day in {byId(days.at(-1)!.city).name}</button>
          </section>

          {wide && (
            <aside className="no-print sticky top-16 h-[calc(100dvh-64px)] p-3 pl-0">
              <div className="relative h-full overflow-hidden rounded-[24px] ring-1 ring-[var(--line)]">
                <PlanMap cities={cities} days={days} day={sel} hover={hover} onDay={pickDay} onStop={setHover} />
                <MapBadge days={days} sel={sel} cities={cities} onWhole={() => setSel(null)} />
              </div>
            </aside>
          )}
        </div>
      )}

      {view === "trip" && !wide && (
        <>
          <button onClick={() => setMapOpen(true)} className="no-print fixed bottom-[max(16px,env(safe-area-inset-bottom))] left-1/2 z-30 inline-flex min-h-12 -translate-x-1/2 items-center gap-2 rounded-full bg-[var(--night)] px-6 font-semibold text-white shadow-[0_18px_40px_-14px_rgba(0,0,0,.6)]">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2Zm0 0v14m6-12v14" /></svg>
            Map{sel != null ? ` · Day ${sel + 1}` : ""}
          </button>
          <AnimatePresence>
            {mapOpen && days && (
              <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ type: "spring", damping: 30, stiffness: 260 }} className="fixed inset-0 z-50 bg-[var(--paper)]">
                <PlanMap cities={cities} days={days} day={sel} hover={hover} onDay={setSel} onStop={setHover} />
                <MapBadge days={days} sel={sel} cities={cities} onWhole={() => setSel(null)} />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/25 to-transparent px-3 pt-10 pb-[max(14px,env(safe-area-inset-bottom))]">
                  <div className="no-scrollbar flex gap-1.5 overflow-x-auto">
                    <button className="chip chip-sm shrink-0 !bg-white" aria-pressed={sel === null} onClick={() => setSel(null)}>Whole trip</button>
                    {days.map((_, i) => <button key={i} className="chip chip-sm shrink-0 !bg-white aria-pressed:!bg-[var(--ink)]" aria-pressed={sel === i} onClick={() => setSel(i)}>Day {i + 1}</button>)}
                  </div>
                </div>
                <button aria-label="Close map" onClick={() => setMapOpen(false)} className="absolute top-[max(14px,env(safe-area-inset-top))] right-3 grid h-12 w-12 place-items-center rounded-full bg-white text-[24px] shadow-lg">×</button>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}

      <AnimatePresence>
        {savedOpen && (
          <motion.div className="no-print fixed inset-0 z-50 flex justify-end bg-black/35" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSavedOpen(false)}>
            <motion.div initial={{ x: 40 }} animate={{ x: 0 }} exit={{ x: 40 }} onClick={(e) => e.stopPropagation()} className="h-full w-full max-w-[420px] overflow-y-auto bg-[var(--paper)] p-6">
              <div className="flex items-center justify-between"><h2 className="font-display text-[34px] leading-none">My trips</h2><button aria-label="Close" onClick={() => setSavedOpen(false)} className="grid h-11 w-11 place-items-center rounded-full text-[24px] hover:bg-[var(--paper2)]">×</button></div>
              <p className="mt-2 text-sm text-[var(--mute)]">Saved in this browser. Use Share link to open a trip on another phone.</p>
              {saved.length === 0 && <p className="mt-8 text-[15px] text-[var(--ink2)]">No saved trips yet. Build one and press Save trip.</p>}
              <ul className="mt-5 space-y-2.5">
                {saved.map((s) => (
                  <li key={s.id} className="flex items-center gap-2 rounded-[16px] bg-[var(--card)] p-3 ring-1 ring-[var(--line)]">
                    <button className="min-w-0 flex-1 text-left" onClick={() => { setO(s.o); setDays(s.days); setSel(0); setView("trip"); setSavedOpen(false); }}>
                      <b className="block truncate font-semibold">{s.name}</b>
                      <span className="text-[13px] text-[var(--mute)]">{s.days.length} days · saved {new Date(s.saved).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}</span>
                    </button>
                    <button aria-label={`Delete ${s.name}`} onClick={() => persist(saved.filter((x) => x.id !== s.id))} className="grid h-10 w-10 place-items-center rounded-full text-[var(--mute)] hover:bg-[var(--paper2)] hover:text-[var(--accent)]">×</button>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.p role="status" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 16 }}
            className="no-print fixed bottom-24 left-1/2 z-[60] w-max max-w-[92vw] -translate-x-1/2 rounded-full bg-[var(--ink)] px-5 py-3 text-[14.5px] text-white shadow-xl">{toast}</motion.p>
        )}
      </AnimatePresence>
    </main>
  );
}

function Summary({ o, days, cities, route }: { o: TripOptions; days: TripDay[]; cities: PlanCity[]; route: string[] }) {
  const stops = days.reduce((a, d) => a + d.stops.length, 0);
  const travelKm = days.reduce((a, d) => a + (d.travel?.km ?? 0), 0);
  const first = dateOf(o, 0), last = dateOf(o, days.length - 1);
  const fmt = (d: Date) => d.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
  const group = GROUPS.find((g) => g.id === o.group)?.label ?? "";
  const colors = [...new Set(days.map((d) => d.city))].map((id) => cities.find((c) => c.id === id)!.color);
  return (
    <header className="grain relative overflow-hidden rounded-[24px] bg-[var(--night)] p-6 text-white">
      <div className="absolute inset-x-0 top-0 flex h-1.5">{colors.map((c, i) => <span key={i} className="flex-1" style={{ background: c }} />)}</div>
      <p className="eyebrow !text-[var(--brass-lt)]">{fmt(first)} to {fmt(last)} · {group} · {TIERS[o.tier].label}</p>
      <h1 className="font-display mt-3 text-[clamp(34px,4.6vw,52px)] leading-[1] tracking-[-0.02em]">{route.join(" → ")}</h1>
      <dl className="mt-5 grid grid-cols-3 gap-3 border-t border-white/15 pt-4">
        {[["Days", days.length], ["Places", stops], [route.length > 1 ? "Km between cities" : "Cities", route.length > 1 ? travelKm.toLocaleString("en-IN") : 1]].map(([k, v]) => (
          <div key={k as string}><dt className="text-[12px] font-semibold tracking-[.12em] text-white/70 uppercase">{k}</dt><dd className="num font-display mt-1 text-[32px] leading-none">{v}</dd></div>
        ))}
      </dl>
    </header>
  );
}

const BAR = { stay: "#7a6fd0", food: "#d9462b", local: "#138a8a", tickets: "#e8a317", travel: "#2f7fb5" } as Record<string, string>;

function Cost({ o, days, cities }: { o: TripOptions; days: TripDay[]; cities: PlanCity[] }) {
  const c = useMemo(() => tripCost(o, days, cities), [o, days, cities]);
  const people = o.adults + o.kids;
  return (
    <section className="mt-5 rounded-[22px] bg-[var(--card)] p-5 ring-1 ring-[var(--line)]">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="eyebrow">Estimated cost, {people} {people > 1 ? "people" : "person"}</p>
          <strong className="font-display num mt-2 block text-[46px] leading-none font-normal">₹{c.total.toLocaleString("en-IN")}</strong>
        </div>
        <p className="num text-right text-[14px] text-[var(--ink2)]"><b className="font-semibold">₹{c.perPerson.toLocaleString("en-IN")}</b> a person<br /><b className="font-semibold">₹{c.perDay.toLocaleString("en-IN")}</b> a day</p>
      </div>
      <div className="mt-4 flex h-3 overflow-hidden rounded-full bg-[var(--paper2)]">
        {c.lines.filter((l) => l.amount > 0).map((l) => <motion.span key={l.key} layout initial={{ width: 0 }} animate={{ width: `${(l.amount / Math.max(1, c.total)) * 100}%` }} style={{ background: BAR[l.key] }} />)}
      </div>
      <ul className="mt-4 space-y-2">
        {c.lines.filter((l) => l.amount > 0 || l.key === "tickets").map((l) => (
          <li key={l.key} className="flex items-baseline gap-3 text-[14.5px]">
            <span className="h-2.5 w-2.5 shrink-0 translate-y-[-1px] rounded-full" style={{ background: BAR[l.key] }} />
            <span className="min-w-0 flex-1"><b className="font-semibold">{l.label}</b> <span className="text-[13px] text-[var(--mute)]">{l.note}</span></span>
            <span className="num shrink-0 font-semibold">₹{l.amount.toLocaleString("en-IN")}</span>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-[12.5px] text-[var(--mute)]">A rough guide from typical prices in each city, not a quote. Prices marked * are unverified.</p>
    </section>
  );
}

function Tips({ o, days, cities }: { o: TripOptions; days: TripDay[]; cities: PlanCity[] }) {
  const tips = useMemo(() => tripTips(o, days, cities), [o, days, cities]);
  const [all, setAll] = useState(false);
  if (!tips.length) return null;
  const shown = all ? tips : tips.slice(0, 4);
  const tone = { good: ["#e6f6ec", "#14532d", "Good timing"], warn: ["#fdecea", "#8a1c0c", "Heads up"], info: ["#fff4d6", "#6b4a00", "Worth knowing"] } as const;
  return (
    <section className="mt-5 space-y-2">
      {shown.map((t, i) => (
        <p key={i} className="rounded-[14px] px-4 py-3 text-[14.5px] leading-snug" style={{ background: tone[t.tone][0], color: tone[t.tone][1] }}>
          <b className="mr-1.5 font-semibold">{tone[t.tone][2]}:</b>{t.text}
        </p>
      ))}
      {tips.length > 4 && <button className="no-print text-[14px] font-semibold text-[var(--night)] underline underline-offset-4" onClick={() => setAll((a) => !a)}>{all ? "Show fewer" : `Show ${tips.length - 4} more`}</button>}
    </section>
  );
}

function MapBadge({ days, sel, cities, onWhole }: { days: TripDay[]; sel: number | null; cities: PlanCity[]; onWhole: () => void }) {
  const d = sel != null ? days[sel] : null;
  const c = d ? cities.find((x) => x.id === d.city) : null;
  const names = d && c ? d.stops.map((id) => c.places.find((p) => p.id === id)).filter((p): p is Place => !!p) : [];
  return (
    <div className="pointer-events-none absolute top-3 left-3 flex max-w-[calc(100%-80px)] flex-col items-start gap-2">
      <span className="pointer-events-auto rounded-[14px] bg-white/95 px-4 py-2.5 shadow-[0_10px_30px_-12px_rgba(0,0,0,.45)] backdrop-blur">
        <b className="font-display block text-[22px] leading-none font-normal">{d && c ? `Day ${sel! + 1} · ${c.name}` : "Your whole route"}</b>
        <span className="mt-1 block text-[13px] text-[var(--mute)]">{d ? (names.length ? `${names.length} stops, in order` : "No stops yet") : "Tap a city to jump to its days"}</span>
      </span>
      {d && <button onClick={onWhole} className="pointer-events-auto rounded-full bg-white/95 px-4 py-2 text-[13.5px] font-semibold shadow-md">Show whole trip</button>}
    </div>
  );
}
