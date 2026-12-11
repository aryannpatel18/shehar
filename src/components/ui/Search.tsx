"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { CITIES } from "@/data";
import { CITY_CARDS } from "@/data/upcoming";

const HINTS = ["Jaipur", "Laxmi Vilas Palace", "sev usal", "Gateway of India", "Amber Fort", "kachori"];

export default function Search({ onPlace, size = "md" }: { onPlace?: (cityId: string, placeId: string) => void; size?: "md" | "lg" }) {
  const [q, setQ] = useState("");
  const [hint, setHint] = useState(0);
  useEffect(() => {
    if (size !== "lg") return;
    const t = setInterval(() => setHint((h) => (h + 1) % HINTS.length), 2600);
    return () => clearInterval(t);
  }, [size]);
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const v = q.trim().toLowerCase();
  const results = useMemo(() => {
    if (!v) return [];
    const cs = CITIES.filter((c) => c.name.toLowerCase().startsWith(v)).map((c) => ({ key: c.id, city: c.id, place: undefined as string | undefined, title: c.name, sub: `${c.state} · ${c.places.length} places` }));
    // Rank: name starts with the query, then a word in it does, then a match anywhere
    const rank = (name: string) => { const n = name.toLowerCase(); return n.startsWith(v) ? 0 : n.split(/[\s(&-]+/).some((w) => w.startsWith(v)) ? 1 : n.includes(v) ? 2 : 3; };
    const ps = CITIES.flatMap((c) => c.places.map((p) => ({ key: c.id + p.id, city: c.id, place: p.id as string | undefined, title: p.name, sub: c.name, r: rank(p.name) })))
      .filter((x) => x.r < 3).sort((a, b) => a.r - b.r).slice(0, 6);
    const soon = CITY_CARDS.filter((c) => !c.live && c.name.toLowerCase().startsWith(v)).map((c) => ({ key: "soon-" + c.id, city: "", place: undefined as string | undefined, title: c.name, sub: "Coming soon", r: 0 }));
    return [...cs, ...ps, ...soon];
  }, [v]);
  const pick = (city: string, place?: string) => {
    if (!city) return; // a city that is coming soon
    setQ(""); setOpen(false);
    if (place && onPlace) onPlace(city, place); else router.push(place ? `/${city}?place=${place}` : `/${city}`);
  };
  return (
    <div className={`relative w-full ${size === "lg" ? "max-w-[560px]" : "max-w-[360px]"}`}>
      <svg className={`pointer-events-none absolute h-[18px] w-[18px] text-[var(--mute)] ${size === "lg" ? "left-6 top-[23px]" : "left-4 top-[14px]"}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>
      <input
        value={q}
        onChange={(e) => { setQ(e.target.value); setOpen(true); }}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        onKeyDown={(e) => { if (e.key === "Enter" && results[0]) pick(results[0].city, results[0].place); if (e.key === "Escape") setOpen(false); }}
        placeholder={size === "lg" ? `Try “${HINTS[hint]}”` : "Search a city or a place"}
        aria-label="Search a city or a place"
        className={`w-full rounded-full bg-[var(--card)] text-[var(--ink)] outline-none transition-shadow placeholder:text-[var(--mute)] ${size === "lg" ? "h-[64px] pr-[124px] pl-14 text-[17px] shadow-[0_24px_60px_-24px_rgba(0,0,0,.6)] focus-visible:ring-2 focus-visible:ring-[var(--brass-lt)]" : "h-[46px] pr-4 pl-11 text-base shadow-[0_10px_30px_-12px_rgba(27,25,21,.35)] ring-1 ring-[var(--line)] focus-visible:ring-2 focus-visible:ring-[var(--brass)]"}`}
      />
      {size === "lg" && (
        <button type="button" onClick={() => (results[0] ? pick(results[0].city, results[0].place) : setOpen(true))}
          className="absolute top-2 right-2 h-12 rounded-full bg-[var(--ink)] px-6 text-[15px] font-semibold text-[var(--paper)] transition-colors hover:bg-[var(--accent)]">Search</button>
      )}
      {open && v && (
        <div className={`absolute right-0 left-0 z-30 ${size === "lg" ? "top-[72px]" : "top-[54px]"} overflow-hidden rounded-2xl bg-[var(--card)] py-1.5 shadow-[0_24px_60px_-20px_rgba(27,25,21,.45)] ring-1 ring-[var(--line)]`}>
          {results.length ? results.map((r) => (
            <button key={r.key} disabled={!r.city} onMouseDown={(e) => e.preventDefault()} onClick={() => pick(r.city, r.place)} className="flex min-h-11 w-full items-baseline justify-between gap-4 px-5 py-2.5 text-left transition-colors hover:bg-[var(--paper)] disabled:cursor-default disabled:opacity-60 disabled:hover:bg-transparent">
              <span className="font-medium">{r.title}</span> <small className="shrink-0 text-[13px] text-[var(--mute)]">{r.sub}</small>
            </button>
          )) : (
            <p className="px-5 py-3 text-sm text-[var(--ink2)]">We have not mapped “{q}” yet. Live now: {CITIES.map((c) => c.name).join(", ")}.</p>
          )}
        </div>
      )}
    </div>
  );
}
