"use client";

import Link from "next/link";
import type { City } from "@/data/types";
import { useSaved } from "@/lib/saved";
import { HeartIcon } from "../saved/Heart";

/** Swipeable row of shortcuts at the top of a city's list: saved places and the trip tools. */
export default function ToolStrip({ city }: { city: City }) {
  const saved = useSaved();
  const here = saved.items.filter((i) => i.city === city.id).length;
  const tools: { href: string; label: string; icon: React.ReactNode; bg: string; fg: string }[] = [
    { href: `/saved?city=${city.id}`, label: here ? `Saved ${here}` : "Saved", icon: <HeartIcon on={here > 0} className="h-4 w-4" />, bg: "#ffe3ea", fg: "#a3123b" },
    { href: `/near?city=${city.id}`, label: "Near me", icon: <Ico d="M12 2v3M12 19v3M2 12h3M19 12h3M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z" dot />, bg: "#dff1ff", fg: "#0b5a8f" },
  ];
  return (
    <nav aria-label="Trip tools" className="no-scrollbar -mx-6 mb-4 flex gap-2 overflow-x-auto px-6 pb-1">
      {tools.map((t) => (
        <Link key={t.href} href={t.href} style={{ background: t.bg, color: t.fg }}
          className="flex min-h-10 shrink-0 items-center gap-2 rounded-full px-3.5 text-[14px] font-semibold whitespace-nowrap ring-1 ring-black/5 transition-transform active:scale-95">
          {t.icon}{t.label}
        </Link>
      ))}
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
