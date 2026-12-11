"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { CITIES } from "@/data";

export default function Search({ onPlace }: { onPlace?: (cityId: string, placeId: string) => void }) {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const v = q.trim().toLowerCase();
  const results = useMemo(() => {
    if (!v) return [];
    const cs = CITIES.filter((c) => c.name.toLowerCase().includes(v)).map((c) => ({ key: c.id, city: c.id, place: undefined as string | undefined, title: c.name, sub: `${c.state} · ${c.places.length} places` }));
    const ps = CITIES.flatMap((c) => c.places.filter((p) => p.name.toLowerCase().includes(v)).map((p) => ({ key: c.id + p.id, city: c.id, place: p.id as string | undefined, title: p.name, sub: c.name }))).slice(0, 6);
    return [...cs, ...ps];
  }, [v]);
  const pick = (city: string, place?: string) => {
    setQ(""); setOpen(false);
    if (place && onPlace) onPlace(city, place); else router.push(place ? `/${city}?place=${place}` : `/${city}`);
  };
  return (
    <div className="relative w-full max-w-[360px]">
      <svg className="pointer-events-none absolute top-[13px] left-4 h-5 w-5 text-[var(--mute)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>
      <input
        value={q}
        onChange={(e) => { setQ(e.target.value); setOpen(true); }}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        onKeyDown={(e) => { if (e.key === "Enter" && results[0]) pick(results[0].city, results[0].place); if (e.key === "Escape") setOpen(false); }}
        placeholder="Search a city or a place"
        aria-label="Search a city or a place"
        className="h-[46px] w-full rounded-full bg-[var(--card)] pr-4 pl-11 text-base shadow-lg outline-none focus-visible:ring-4 focus-visible:ring-[var(--sight)]"
      />
      {open && v && (
        <div className="absolute top-[52px] right-0 left-0 z-20 overflow-hidden rounded-2xl bg-[var(--card)] shadow-2xl">
          {results.length ? results.map((r) => (
            <button key={r.key} onMouseDown={(e) => e.preventDefault()} onClick={() => pick(r.city, r.place)} className="block min-h-11 w-full px-4 py-2 text-left hover:bg-[var(--sight)]/20">
              <b>{r.title}</b> <small className="text-[var(--mute)]">{r.sub}</small>
            </button>
          )) : (
            <p className="px-4 py-3 text-sm">We have not mapped “{q}” yet. Live now: {CITIES.map((c) => c.name).join(", ")}.</p>
          )}
        </div>
      )}
    </div>
  );
}
