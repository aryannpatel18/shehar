"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import type { CityCard } from "@/data/upcoming";
import { LandmarkShape } from "./Landmarks";

export default function CityRail({ cards, counts, total }: { cards: CityCard[]; counts: Record<string, { food: number; sights: number }>; total: number }) {
  const rail = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const step = (dir: number) => {
    const el = rail.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 300) + 20), behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div>
      <div className="mb-10 flex items-end justify-between gap-6 border-b border-[var(--line)] pb-6">
        <div>
          <p className="eyebrow">05 · Cities</p>
          <h2 className="font-display mt-3 text-[clamp(38px,5vw,64px)] leading-[0.98] tracking-[-0.025em]">Popular cities</h2>
          <p className="mt-3 max-w-[40ch] text-[var(--mute)]">{total} cities mapped so far. Swipe for more, or pick from the full list below.</p>
        </div>
        <div className="flex gap-2">
          <button aria-label="Previous cities" onClick={() => step(-1)} className="grid h-12 w-12 place-items-center rounded-full border border-[var(--line2)] transition-colors hover:border-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--paper)]"><Arrow dir={-1} /></button>
          <button aria-label="Next cities" onClick={() => step(1)} className="grid h-12 w-12 place-items-center rounded-full border border-[var(--line2)] transition-colors hover:border-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--paper)]"><Arrow dir={1} /></button>
        </div>
      </div>
      <div
        ref={rail}
        tabIndex={0}
        aria-label="Cities"
        onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}
        className="-mx-[max(5vw,20px)] -mt-3 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-[max(5vw,20px)] px-[max(5vw,20px)] pt-3 pb-12 [scrollbar-width:none]"
      >
        {cards.map((c, i) => {
          const inner = (
            <div className="overflow-hidden rounded-[20px] bg-[var(--card)] shadow-[0_18px_40px_-24px_rgba(12,58,66,.45)] ring-1 ring-[var(--line)] transition-shadow duration-500 group-hover:shadow-[0_28px_50px_-24px_rgba(12,58,66,.55)]">
              <div className="relative aspect-[4/3.4] overflow-hidden" style={{ background: c.color }}>
                <div className="absolute inset-0 bg-[radial-gradient(110%_70%_at_70%_0%,rgba(255,255,255,.35),transparent_60%)]" />
                <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMax meet" aria-hidden
                  className="absolute inset-x-7 bottom-0 h-[80%] w-[calc(100%-56px)] transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:-translate-y-2 group-hover:scale-[1.04]">
                  <LandmarkShape kind={c.signature} fill="rgba(255,255,255,.94)" shade="rgba(255,255,255,.6)" detail="rgba(0,0,0,.12)" />
                </svg>
                <div className="absolute inset-x-0 bottom-0 h-2.5 bg-black/12" />
                {!c.live && <span className="absolute top-4 left-4 rounded-full bg-white px-3 py-1 text-[12px] font-semibold text-[var(--ink)]">Coming soon</span>}
              </div>
              <div className="flex items-end justify-between gap-3 p-5">
                <div className="min-w-0">
                  <p className="eyebrow">{c.state}</p>
                  <h3 className="font-display mt-1.5 text-[34px] leading-none text-[var(--ink)]">{c.name}</h3>
                  <p className="mt-1.5 truncate text-[14px] text-[var(--ink2)]" title={c.landmark}>{c.landmark}</p>
                  <p className="num mt-0.5 text-[13px] text-[var(--mute)]">{c.live && counts[c.id] ? `${counts[c.id].food} food spots · ${counts[c.id].sights} sights` : "Coming soon"}</p>
                </div>
                {c.live ? (
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[var(--ink)] text-white transition-colors duration-300 group-hover:bg-[var(--accent)]"><Arrow dir={1} /></span>
                ) : null}
              </div>
            </div>
          );
          return (
            <motion.div key={c.id} data-card initial={reduce ? false : { opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.8, delay: (i % 4) * 0.08, ease: [0.2, 0.8, 0.2, 1] }}
              className="w-[min(76vw,310px)] flex-none snap-start">
              {c.live ? (
                <Link href={`/${c.id}`} className="group block">{inner}</Link>
              ) : (
                <div className="group block opacity-85">{inner}</div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function Arrow({ dir }: { dir: 1 | -1 }) {
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" style={{ transform: dir < 0 ? "scaleX(-1)" : undefined }} aria-hidden>
      <path d="M3 10h13M11 5l5 5-5 5" />
    </svg>
  );
}
