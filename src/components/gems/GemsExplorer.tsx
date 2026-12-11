"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { priceText } from "@/components/explore/kinds";
import { REGIONS, type Region } from "@/data/upcoming";
import type { Gem } from "@/lib/gems";
import GemCard, { Spark } from "./GemCard";
import GemPhoto from "./GemPhoto";

type Kind = "all" | "sight" | "food" | "free" | "photo";
const KINDS: { id: Kind; label: string }[] = [
  { id: "all", label: "Everything" },
  { id: "sight", label: "Places to see" },
  { id: "food", label: "Food and cafes" },
  { id: "free", label: "Free entry" },
  { id: "photo", label: "Photo spots" },
];
const PAGE = 24;
const ease = [0.2, 0.8, 0.2, 1] as const;

/** Filterable wall of hidden gems: region, city and kind, a spotlight on top, and photo cards below. */
export default function GemsExplorer({ gems }: { gems: Gem[] }) {
  const reduce = useReducedMotion();
  const [region, setRegion] = useState<Region | "All">("All");
  const [city, setCity] = useState<string | null>(null);
  const [kind, setKind] = useState<Kind>("all");
  const [shown, setShown] = useState(PAGE);
  const [spot, setSpot] = useState(0);

  // Filters live in the URL (?city=goa, ?region=South) so a filtered list can be shared
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const c = q.get("city"), r = q.get("region") as Region | null;
    const t = setTimeout(() => {
      if (c && gems.some((g) => g.city.id === c)) setCity(c);
      else if (r && REGIONS.includes(r)) setRegion(r);
    }, 0);
    return () => clearTimeout(t);
  }, [gems]);
  useEffect(() => {
    const q = new URLSearchParams();
    if (city) q.set("city", city); else if (region !== "All") q.set("region", region);
    window.history.replaceState(null, "", q.size ? `?${q}` : window.location.pathname);
  }, [city, region]);

  const cities = useMemo(() => {
    const m = new Map<string, { id: string; name: string; color: string; n: number }>();
    for (const g of gems) if (region === "All" || g.city.region === region) {
      const c = m.get(g.city.id) ?? { id: g.city.id, name: g.city.name, color: g.city.color, n: 0 };
      c.n++;
      m.set(g.city.id, c);
    }
    return [...m.values()].sort((a, b) => a.name.localeCompare(b.name));
  }, [gems, region]);

  const list = useMemo(() => gems.filter((g) =>
    (city ? g.city.id === city : region === "All" || g.city.region === region) &&
    (kind === "all" || (kind === "sight" && g.place.kind === "sight") || (kind === "food" && g.place.kind === "food") || (kind === "free" && g.place.cost === 0) || (kind === "photo" && g.photo))
  ), [gems, city, region, kind]);

  // Spotlight: one gem with a photo-led layout; "Show me another" steps through the filtered list
  const lead = list.length ? list[spot % list.length] : null;
  const rest = list.filter((g) => g !== lead);
  const reset = () => { setShown(PAGE); setSpot(0); };

  const chip = (on: boolean) => `shrink-0 min-h-10 rounded-full px-4 text-[14px] font-medium transition-colors ${on ? "bg-[var(--ink)] text-white" : "bg-[var(--card)] text-[var(--ink2)] ring-1 ring-[var(--line2)] hover:ring-[var(--ink)]"}`;

  return (
    <div>
      {/* Filters stay in reach while scrolling */}
      <div className="sticky top-0 z-20 -mx-[max(5vw,20px)] border-b border-[var(--line)] bg-[var(--paper)]/92 px-[max(5vw,20px)] py-3 backdrop-blur-md">
        <div className="mx-auto max-w-[1280px] space-y-2.5">
          <div className="no-scrollbar -mx-[max(5vw,20px)] flex gap-2 overflow-x-auto px-[max(5vw,20px)]" role="group" aria-label="Region">
            {(["All", ...REGIONS] as const).map((r) => (
              <button key={r} aria-pressed={region === r && !city} onClick={() => { setRegion(r); setCity(null); reset(); }} className={chip(region === r && !city)}>
                {r === "All" ? `All India · ${gems.length}` : r}
              </button>
            ))}
          </div>
          <div className="no-scrollbar -mx-[max(5vw,20px)] flex gap-1.5 overflow-x-auto px-[max(5vw,20px)] pb-0.5" role="group" aria-label="City">
            {cities.map((c) => (
              <button key={c.id} aria-pressed={city === c.id} onClick={() => { setCity(city === c.id ? null : c.id); reset(); }}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full py-1.5 pr-3.5 pl-2 text-[13.5px] font-medium transition-colors ${city === c.id ? "bg-[var(--ink)] text-white" : "text-[var(--ink2)] hover:bg-[var(--paper2)]"}`}>
                <span className="h-3 w-3 rounded-full ring-2 ring-white" style={{ background: c.color }} />
                {c.name}<span className={`num ${city === c.id ? "text-white/70" : "text-[var(--mute)]"}`}>{c.n}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="no-scrollbar -mx-[max(5vw,20px)] mt-6 flex gap-2 overflow-x-auto px-[max(5vw,20px)]" role="group" aria-label="Kind of gem">
        {KINDS.map((k) => (
            <button key={k.id} aria-pressed={kind === k.id} onClick={() => { setKind(k.id); reset(); }}
              className={`shrink-0 min-h-10 rounded-full px-4 text-[14px] font-medium transition-colors ${kind === k.id ? "bg-[var(--accent)] text-white" : "bg-[var(--paper2)] text-[var(--ink2)] hover:bg-[var(--line)]"}`}>
              {k.label}
            </button>
          ))}
      </div>

      <p className="num mt-5 text-[15px] text-[var(--mute)]" aria-live="polite">
        {list.length === 0 ? "No gems match these filters." : `${list.length} ${list.length === 1 ? "gem" : "gems"}${city ? ` in ${cities.find((c) => c.id === city)?.name ?? ""}` : region !== "All" ? ` in the ${region === "Mountains" ? "mountains" : region.toLowerCase()}` : " across India"}`}
      </p>

      {lead && (
        <AnimatePresence mode="wait">
          <motion.article key={lead.key} initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, y: -10 }} transition={{ duration: 0.5, ease }}
            className="mt-5 grid overflow-hidden rounded-[28px] bg-[var(--night)] text-white shadow-[0_30px_60px_-30px_rgba(12,58,66,.7)] md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
            <Link href={`/${lead.city.id}?place=${lead.place.id}`} className="group relative block overflow-hidden" aria-label={`Open ${lead.place.name} on the map`}>
              <GemPhoto gem={lead} width={960} className="aspect-[4/3] h-full w-full transition-transform duration-700 group-hover:scale-[1.03] md:aspect-auto md:min-h-[420px]" />
            </Link>
            <div className="grain relative flex flex-col p-6 sm:p-8 md:p-10">
              <p className="eyebrow flex items-center gap-2 !text-[var(--brass-lt)]"><Spark />Gem spotlight</p>
              <h2 className="font-display mt-4 text-[clamp(36px,4.4vw,58px)] leading-[0.98] tracking-[-0.02em]">{lead.place.name}</h2>
              <p className="mt-3 flex flex-wrap items-center gap-x-2 text-[15px] text-white/80">
                <span className="h-2.5 w-2.5 rounded-full ring-2 ring-white/70" style={{ background: lead.city.color }} />
                <span className="font-semibold text-white">{lead.city.name}</span><span>·</span><span>{lead.place.area}</span>
              </p>
              <p className="mt-5 max-w-[46ch] text-[17px] leading-[1.6] text-white/90">{lead.place.description}</p>
              <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/15 pt-5">
                {lead.place.cost != null && <div><dt className="eyebrow !text-white/65">Entry</dt><dd className="font-display num mt-1 text-[28px] leading-none">{priceText(lead.place)}</dd></div>}
                <div><dt className="eyebrow !text-white/65">Time there</dt><dd className="font-display num mt-1 text-[28px] leading-none">{lead.place.minutes >= 60 ? `${Math.round(lead.place.minutes / 30) / 2} h` : `${lead.place.minutes} min`}</dd></div>
              </dl>
              <div className="mt-auto flex flex-wrap gap-3 pt-8">
                <Link href={`/${lead.city.id}?place=${lead.place.id}`} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--brass-lt)] px-6 text-[15px] font-semibold text-[var(--ink)] transition-colors hover:bg-white">See it on the map <span aria-hidden>→</span></Link>
                {list.length > 1 && (
                  <button onClick={() => setSpot((s) => s + 1)} className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/35 px-6 text-[15px] font-semibold text-white transition-colors hover:bg-white hover:text-[var(--night)]">
                    <Shuffle />Show me another
                  </button>
                )}
              </div>
            </div>
          </motion.article>
        </AnimatePresence>
      )}

      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {rest.slice(0, shown).map((g, i) => (
          <motion.li key={g.key} initial={reduce ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-30px" }} transition={{ duration: 0.6, delay: (i % 4) * 0.06, ease }}>
            <GemCard gem={g} />
          </motion.li>
        ))}
      </ul>
      {rest.length > shown && (
        <div className="mt-10 flex justify-center">
          <button onClick={() => setShown((n) => n + PAGE)} className="btn-primary">Show {Math.min(PAGE, rest.length - shown)} more gems <span aria-hidden>↓</span></button>
        </div>
      )}
      {list.length === 0 && (
        <div className="mt-6 rounded-[22px] bg-[var(--paper2)] p-8 text-center">
          <p className="text-[16px] text-[var(--ink2)]">Nothing here yet for this mix.</p>
          <button onClick={() => { setKind("all"); setCity(null); setRegion("All"); reset(); }} className="btn-ghost mt-4">Show all gems</button>
        </div>
      )}
    </div>
  );
}

function Shuffle() {
  return <svg viewBox="0 0 24 24" aria-hidden className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5" /></svg>;
}
