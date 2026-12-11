"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { CITIES } from "@/data";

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
    const cs = CITIES.filter((c) => c.name.toLowerCase().includes(v)).map((c) => ({ key: c.id, city: c.id, place: undefined as string | undefined, title: c.name, sub: `${c.state} · ${c.places.length} places` }));
    const ps = CITIES.flatMap((c) => c.places.filter((p) => p.name.toLowerCase().includes(v)).map((p) => ({ key: c.id + p.id, city: c.id, place: p.id as string | undefined, title: p.name, sub: c.name }))).slice(0, 6);
    return [...cs, ...ps];
  }, [v]);
  const pick = (city: string, place?: string) => {
    setQ(""); setOpen(false);
    if (place && onPlace) onPlace(city, place); else router.push(place ? `/${city}?place=${place}` : `/${city}`);
  };
  return (
    <div className={`relative w-full ${size === "lg" ? "max-w-[560px]" : "max-w-[360px]"}`}>
      <svg className={`pointer-events-none absolute left-4 h-5 w-5 text-[var(--mute)] ${size === "lg" ? "top-[21px]" : "top-[13px]"}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>
      <input
        value={q}
        onChange={(e) => { setQ(e.target.value); setOpen(true); }}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        onKeyDown={(e) => { if (e.key === "Enter" && results[0]) pick(results[0].city, results[0].place); if (e.key === "Escape") setOpen(false); }}
        placeholder={size === "lg" ? `Try “${HINTS[hint]}”` : "Search a city or a place"}
        aria-label="Search a city or a place"
        className={`w-full rounded-full ${size === "lg" ? "h-[62px] text-[17px]" : "h-[46px]"} bg-[var(--card)] pr-4 pl-11 text-base shadow-lg outline-none transition-shadow focus-visible:ring-4 focus-visible:ring-[var(--sight)]`}
      />
      {open && v && (
        <div className={`absolute right-0 left-0 z-30 ${size === "lg" ? "top-[70px]" : "top-[52px]"} overflow-hidden rounded-2xl bg-[var(--card)] shadow-2xl`}>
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
