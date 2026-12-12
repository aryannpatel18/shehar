"use client";

import Link from "next/link";
import type { City } from "@/data/types";
import { useSaved } from "@/lib/saved";
import { HeartIcon } from "../saved/Heart";
import OfflineButton from "../offline/OfflineButton";

/** Swipeable row of shortcuts at the top of a city's list: saved places and the trip tools. */
export default function ToolStrip({ city }: { city: City }) {
  const saved = useSaved();
  const here = saved.items.filter((i) => i.city === city.id).length;
  const tools: { href: string; label: string; icon: React.ReactNode; bg: string; fg: string }[] = [
    { href: `/saved?city=${city.id}`, label: here ? `Saved ${here}` : "Saved", icon: <HeartIcon on={here > 0} className="h-4 w-4" />, bg: "#ffe3ea", fg: "#a3123b" },
    { href: `/near?city=${city.id}`, label: "Near me", icon: <Ico d="M12 2v3M12 19v3M2 12h3M19 12h3M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z" dot />, bg: "#dff1ff", fg: "#0b5a8f" },
    { href: `/crawl?city=${city.id}`, label: "Food crawl", icon: <Ico d="M7 3v8M4 3v5a3 3 0 0 0 6 0V3M7 11v10M17 3c-2 2-3 5-3 8h3v10" />, bg: "#ffe4d6", fg: "#a3361b" },
    { href: `/getaways?from=${city.id}`, label: "Weekend trips", icon: <Ico d="M3 20h18M5 20l5-9 3 5 2-3 4 7M15 6a2 2 0 1 0 0-.01" />, bg: "#def5e6", fg: "#1f6b3a" },
    { href: `/compare?a=${city.id}`, label: "Compare", icon: <Ico d="M8 3v18M16 3v18M3 8h5M16 16h5M3 16h5M16 8h5" />, bg: "#ebe7ff", fg: "#3a2fb8" },
  ];
  return (
    <nav aria-label="Trip tools" className="no-scrollbar -mx-6 mb-4 flex gap-2 overflow-x-auto px-6 pb-1">
      {tools.map((t) => (
        <Link key={t.href} href={t.href} style={{ background: t.bg, color: t.fg }}
          className="flex min-h-10 shrink-0 items-center gap-2 rounded-full px-3.5 text-[14px] font-semibold whitespace-nowrap ring-1 ring-black/5 transition-transform active:scale-95">
          {t.icon}{t.label}
        </Link>
      ))}
      <OfflineButton city={city} />
    </nav>
  );
}

export function Ico({ d, dot }: { d: string; dot?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={d} />{dot && <circle cx="12" cy="12" r="1.6" fill="currentColor" />}
    </svg>
  );
}
