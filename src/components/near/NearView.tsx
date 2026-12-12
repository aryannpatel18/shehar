"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { CITIES, getCity } from "@/data";
import { getGuide } from "@/data/guides";
import type { City, Place } from "@/data/types";
import { gemIds, howFar, nearestCity, openNow } from "@/lib/near";
import { groupOf, KIND, priceText } from "../explore/kinds";
import Thumb from "../explore/Thumb";
import Heart from "../saved/Heart";

const MiniMap = dynamic(() => import("../tools/MiniMap"), { ssr: false, loading: () => <div className="h-full animate-pulse bg-[var(--paper2)]" /> });

type Kind = "all" | "food" | "cafe" | "sight" | "gem";
const KINDS: [Kind, string][] = [["all", "Everything"], ["food", "Street food"], ["cafe", "Cafes"], ["sight", "Sights"], ["gem", "Hidden gems"]];
const GEM = { bg: "#6c5ce7", tint: "#f2f0ff", text: "#3a2fb8" };

interface Spot { ll: [number, number]; label: string; gps: boolean }

/** "Near me now": the closest food, sights and hidden gems to where you stand, or to a spot you pick. */
export default function NearView() {
  const params = useSearchParams();
  const [cityId, setCityId] = useState(params.get("city") ?? "");
  const [spot, setSpot] = useState<Spot | null>(null);
  const [status, setStatus] = useState<"idle" | "asking" | "denied" | "far">("idle");
  const [farFrom, setFarFrom] = useState<{ city: City; km: number } | null>(null);
  const [kind, setKind] = useState<Kind>("all");
  const [openOnly, setOpenOnly] = useState(false);
  const [now, setNow] = useState(() => new Date());
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 60_000); return () => clearInterval(t); }, []);

  const locate = () => {
    if (!navigator.geolocation) { setStatus("denied"); return; }
    setStatus("asking");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const ll: [number, number] = [pos.coords.latitude, pos.coords.longitude];
        const near = nearestCity(ll);
        if (near.km > 40) { setFarFrom(near); setCityId(near.city.id); setStatus("far"); return; }
        setCityId(near.city.id);
        setSpot({ ll, label: "Your location", gps: true });
        setStatus("idle");
      },
      () => setStatus("denied"),
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 },
    );
  };

  const city = getCity(cityId);
  const gems = useMemo(() => (city ? gemIds(city) : new Set<string>()), [city]);
  const starts = useMemo(() => (city ? startPoints(city) : []), [city]);

  const results = useMemo(() => {
    if (!city || !spot) return [];
    return city.places
      .filter((p) => !p.dayTrip)
      .map((p) => ({ p, far: howFar(spot.ll, p.ll), open: openNow(p, now), gem: gems.has(p.id) }))
      .filter((r) => r.far.km <= 15)
      .filter((r) => (kind === "all" ? true : kind === "gem" ? r.gem : groupOf(r.p) === kind))
      .filter((r) => !openOnly || r.open !== false)
      .sort((a, b) => a.far.km - b.far.km)
      .slice(0, 30);
  }, [city, spot, kind, openOnly, now, gems]);

  const closest = useMemo(() => {
    if (!city || !spot) return [];
    const by = (f: (p: Place) => boolean) => city.places.filter((p) => !p.dayTrip && f(p) && openNow(p, now) !== false).sort((a, b) => howFar(spot.ll, a.ll).km - howFar(spot.ll, b.ll).km)[0];
    return ([["Closest bite", by((p) => groupOf(p) === "food"), KIND.food], ["Closest cafe", by((p) => groupOf(p) === "cafe"), KIND.cafe], ["Closest sight", by((p) => p.kind === "sight"), KIND.sight], ["Closest hidden gem", by((p) => gems.has(p.id)), { bg: GEM.bg, tint: GEM.tint, text: GEM.text }]] as const)
      .filter(([, p]) => !!p) as unknown as [string, Place, { bg: string; tint: string; text: string }][];
  }, [city, spot, now, gems]);

  return (
    <div className="mx-auto max-w-[1180px] px-[max(5vw,20px)] pb-24">
      {/* Where from */}
      <div className="relative z-10 -mt-8 rounded-[26px] bg-[var(--card)] p-4 shadow-[0_24px_60px_-30px_rgba(12,58,66,.6)] ring-1 ring-[var(--line)] md:p-6">
        <div className="flex flex-wrap items-center gap-3">
          <button onClick={locate} disabled={status === "asking"}
            className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-[#1a73e8] px-6 text-[15.5px] font-semibold text-white shadow-[0_10px_24px_-10px_rgba(26,115,232,.8)] transition-colors hover:bg-[#1558b8] disabled:opacity-70">
            <span className="relative grid h-4 w-4 place-items-center"><span className="absolute inset-0 animate-ping rounded-full bg-white/60" /><span className="h-2.5 w-2.5 rounded-full bg-white" /></span>
            {status === "asking" ? "Finding you…" : spot?.gps ? "Update my location" : "Use my location"}
          </button>
          <span className="text-[14px] text-[var(--mute)]">or start from</span>
          <select value={cityId} onChange={(e) => { setCityId(e.target.value); setSpot(null); }} aria-label="City"
            className="min-h-12 rounded-full border border-[var(--line2)] bg-[var(--paper)] px-4 text-[15px] font-medium">
            <option value="">Pick a city</option>
            {[...CITIES].sort((a, b) => a.name.localeCompare(b.name)).map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          {city && (
            <select value={spot && !spot.gps ? spot.label : ""} aria-label="Starting point"
              onChange={(e) => { const s = starts.find((x) => x.label === e.target.value); if (s) setSpot({ ...s, gps: false }); }}
              className="min-h-12 max-w-full min-w-0 flex-1 rounded-full border border-[var(--line2)] bg-[var(--paper)] px-4 text-[15px] font-medium sm:flex-none">
              <option value="">A spot in {city.name}…</option>
              {starts.map((s) => <option key={s.label} value={s.label}>{s.label}</option>)}
            </select>
          )}
        </div>
        {status === "denied" && <p className="mt-3 text-[14.5px] text-[#a3361b]">We couldn&apos;t get your location. Allow location for this site in your browser, or pick a spot above.</p>}
        {status === "far" && farFrom && (
          <p className="mt-3 text-[14.5px] text-[var(--ink2)]">You&apos;re about <b className="num">{Math.round(farFrom.km)} km</b> from {farFrom.city.name}, the nearest city on Shehar. Pick a spot there to see what&apos;s close by.</p>
        )}
      </div>

      {!spot ? (
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {[["Stand anywhere in town", "We list the closest street food, cafes and sights, nearest first."], ["See what's open now", "Hours are checked against the clock, so you don't walk to a shut stall."], ["Walk or ride", "Each place says how far it is and roughly how long on foot or by auto."]].map(([t, b], i) => (
            <motion.div key={t} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.08 }} className="rounded-[22px] bg-[var(--card)] p-6 ring-1 ring-[var(--line)]">
              <p className="font-display text-[44px] leading-none text-[#1a73e8]">{i + 1}</p>
              <h3 className="mt-3 text-[18px] font-semibold">{t}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-[var(--ink2)]">{b}</p>
            </motion.div>
          ))}
        </div>
      ) : city && (
        <>
          <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <div className="grid grid-cols-2 gap-3 self-start">
              {closest.map(([title, p, look]) => {
                const f = howFar(spot.ll, p.ll);
                return (
                  <Link key={title} href={`/${city.id}?place=${p.id}`} style={{ background: look.tint }} className="group flex flex-col overflow-hidden rounded-[22px] ring-1 ring-[var(--line)] transition-transform hover:-translate-y-0.5">
                    <Thumb place={p} width={500} className="aspect-[4/3]" />
                    <span className="flex flex-1 flex-col p-3">
                      <span className="text-[11.5px] font-semibold tracking-wide uppercase" style={{ color: look.text }}>{title}</span>
                      <span className="mt-0.5 line-clamp-2 text-[15px] leading-snug font-semibold">{p.name}</span>
                      <span className="num mt-auto pt-1 text-[13px] text-[var(--ink2)]">{f.text}</span>
                    </span>
                  </Link>
                );
              })}
            </div>
            <div className="h-[340px] overflow-hidden rounded-[26px] ring-1 ring-[var(--line)] lg:sticky lg:top-4 lg:h-[520px]">
              <MiniMap className="h-full" me={spot.ll} maxZoom={15.5}
                points={results.slice(0, 15).map((r, i) => ({ id: r.p.id, ll: r.p.ll, label: r.p.name, num: i + 1, color: r.gem && kind === "gem" ? GEM.bg : KIND[groupOf(r.p)].bg }))}
                onPick={(id) => document.getElementById(`near-${id}`)?.scrollIntoView({ behavior: "smooth", block: "center" })} />
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-2">
            {KINDS.map(([k, l]) => <button key={k} className="chip" aria-pressed={kind === k} onClick={() => setKind(k)}>{l}</button>)}
            <label className="ml-auto flex min-h-10 cursor-pointer items-center gap-2 rounded-full bg-[#e3f6e8] px-4 text-[14.5px] font-semibold text-[#1f6b3a]">
              <input type="checkbox" checked={openOnly} onChange={(e) => setOpenOnly(e.target.checked)} className="h-4 w-4 accent-[#1f8a4c]" />Open now
            </label>
          </div>
          <p className="mt-3 text-[14px] text-[var(--mute)]">From {spot.label}, {city.name} · nearest first</p>
          <ol className="mt-4 grid gap-3 md:grid-cols-2">
            <AnimatePresence initial={false}>
              {results.map((r, i) => {
                const k = KIND[groupOf(r.p)];
                return (
                  <motion.li key={r.p.id} id={`near-${r.p.id}`} layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ delay: Math.min(i, 8) * 0.02 }} className="relative">
                    <Link href={`/${city.id}?place=${r.p.id}`} style={{ background: k.tint }} className="flex gap-3 rounded-[20px] p-2 ring-1 ring-[var(--line)] transition-shadow hover:shadow-[0_14px_30px_-18px_rgba(12,58,66,.5)]">
                      <span className="relative shrink-0">
                        <Thumb place={r.p} width={240} showDish={false} className="h-[92px] w-[92px] rounded-[14px]" />
                        <span className="num absolute -top-1.5 -left-1.5 grid h-7 w-7 place-items-center rounded-full border-2 border-white text-[12.5px] font-bold text-white" style={{ background: k.bg }}>{i + 1}</span>
                      </span>
                      <span className="flex min-w-0 flex-1 flex-col py-0.5 pr-9">
                        <span className="flex flex-wrap items-center gap-x-2 text-[11.5px] font-semibold" style={{ color: k.text }}>
                          {r.p.kind === "sight" ? r.p.label ?? "Sight" : k.label}
                          {r.gem && <span style={{ color: GEM.text }}>◆ Gem</span>}
                          {r.open === true && <span className="text-[#1f7a43]">● Open now</span>}
                          {r.open === false && <span className="text-[#a3361b]">Closed now</span>}
                        </span>
                        <span className="line-clamp-1 text-[15px] leading-snug font-semibold">{r.p.name}</span>
                        <span className="num text-[13px] font-medium text-[var(--ink2)]">{r.far.text}</span>
                        <span className="num mt-auto text-[13.5px] font-semibold">{priceText(r.p)}</span>
                      </span>
                    </Link>
                    <Heart city={city.id} place={r.p.id} name={r.p.name} size="sm" className="absolute top-2 right-2" />
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </ol>
          {!results.length && <p className="py-10 text-center text-[var(--mute)]">Nothing matches within 15 km. Try another filter.</p>}
          <p className="mt-6 text-[12.5px] leading-relaxed text-[var(--mute)]">Distances are straight-line and times are rough. &quot;Open now&quot; reads the listed hours, which can change on holidays.</p>
        </>
      )}
    </div>
  );
}

/** Places to start from when you're not there yet: the city's neighbourhoods, then its top sights. */
function startPoints(city: City): Omit<Spot, "gps">[] {
  const areas = getGuide(city.id)?.areas?.map((a) => ({ ll: a.ll, label: a.name })) ?? [];
  const sights = city.places.filter((p) => p.kind === "sight" && !p.dayTrip && (p.priority ?? 3) >= 4).map((p) => ({ ll: p.ll, label: p.name }));
  const seen = new Set<string>();
  return [...areas, ...sights].filter((s) => (seen.has(s.label) ? false : (seen.add(s.label), true)));
}
