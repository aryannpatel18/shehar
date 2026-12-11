"use client";

import Link from "next/link";
import { useState } from "react";
import { REGION, REGIONS, type CityCard, type Region } from "@/data/upcoming";
import { LandmarkShape } from "./Landmarks";

/** Every live city in a compact grid, filterable by region. */
export default function AllCities({ cards, counts }: { cards: CityCard[]; counts: Record<string, { food: number; sights: number }> }) {
  const [region, setRegion] = useState<Region | "All">("All");
  const live = cards.filter((c) => c.live).sort((a, b) => a.name.localeCompare(b.name));
  const shown = region === "All" ? live : live.filter((c) => REGION[c.id] === region);
  const chip = (r: Region | "All") => (
    <button key={r} onClick={() => setRegion(r)} aria-pressed={region === r}
      className={`min-h-10 rounded-full px-4 text-[14px] font-medium transition-colors ${region === r ? "bg-[var(--ink)] text-white" : "bg-[var(--card)] text-[var(--ink2)] ring-1 ring-[var(--line2)] hover:ring-[var(--ink)]"}`}>
      {r === "All" ? `All ${live.length}` : r}
    </button>
  );
  return (
    <div className="mt-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h3 className="font-display text-[clamp(30px,3.6vw,44px)] leading-none tracking-[-0.02em]">All cities</h3>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by region">{chip("All")}{REGIONS.map(chip)}</div>
      </div>
      <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {shown.map((c) => (
          <li key={c.id}>
            <Link href={`/${c.id}`} className="group flex items-center gap-2.5 rounded-2xl bg-[var(--card)] p-2 pr-3 sm:gap-3 sm:p-2.5 sm:pr-4 ring-1 ring-[var(--line)] transition-shadow hover:shadow-[0_14px_30px_-18px_rgba(12,58,66,.5)] hover:ring-[var(--line2)]">
              <span className="relative grid h-12 w-12 shrink-0 sm:h-14 sm:w-14 place-items-end overflow-hidden rounded-xl" style={{ background: c.color }}>
                <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMax meet" aria-hidden className="h-[86%] w-full transition-transform duration-500 group-hover:-translate-y-0.5">
                  <LandmarkShape kind={c.signature} fill="rgba(255,255,255,.94)" shade="rgba(255,255,255,.6)" detail="rgba(0,0,0,.12)" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className="block truncate text-[15px] sm:text-[16px] font-semibold text-[var(--ink)]">{c.name}</span>
                <span className="num block truncate text-[13px] text-[var(--mute)]">{counts[c.id] ? `${counts[c.id].food + counts[c.id].sights} places` : c.state}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
