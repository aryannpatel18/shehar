"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import type { CityCard } from "@/data/upcoming";
import { LandmarkShape } from "./Landmarks";

export default function CityRail({ cards, counts }: { cards: CityCard[]; counts: Record<string, { food: number; sights: number }> }) {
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
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-[clamp(34px,4.4vw,52px)] leading-none tracking-[-0.02em]">Popular cities</h2>
          <p className="mt-2 text-[var(--mute)]">{cards.filter((c) => c.live).length} cities mapped so far, with more on the way.</p>
        </div>
        <div className="flex gap-2">
          <button aria-label="Previous cities" onClick={() => step(-1)} className="grid h-11 w-11 place-items-center rounded-full border border-[var(--line)] text-xl hover:bg-[var(--ink)] hover:text-white">←</button>
          <button aria-label="Next cities" onClick={() => step(1)} className="grid h-11 w-11 place-items-center rounded-full border border-[var(--line)] text-xl hover:bg-[var(--ink)] hover:text-white">→</button>
        </div>
      </div>
      <div
        ref={rail}
        tabIndex={0}
        aria-label="Cities"
        onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}
        className="-mx-[max(5vw,16px)] -mt-4 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-[max(5vw,16px)] px-[max(5vw,16px)] pt-4 pb-12 [scrollbar-width:none] md:[mask-image:linear-gradient(to_right,transparent,black_max(5vw,16px),black_calc(100%-max(5vw,16px)),transparent)]"
      >
        {cards.map((c, i) => {
          const inner = (
            <>
              <div className="relative h-[230px] overflow-hidden" style={{ background: c.color }}>
                <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_70%_10%,rgba(255,255,255,.35),transparent_60%)]" />
                <motion.svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMax meet" className="absolute inset-x-6 bottom-0 h-[82%] w-[calc(100%-48px)] transition-transform duration-500 group-hover:-translate-y-2 group-hover:scale-[1.03]">
                  <LandmarkShape kind={c.signature} fill="rgba(255,255,255,.92)" shade="rgba(255,255,255,.55)" detail="rgba(0,0,0,.12)" />
                </motion.svg>
                <div className="absolute inset-x-0 bottom-0 h-3 bg-black/15" />
                {!c.live && <span className="absolute top-4 left-4 rounded-full bg-black/35 px-3 py-1 text-[13px] font-semibold text-white backdrop-blur">Coming soon</span>}
              </div>
              <div className="flex items-start justify-between gap-3 p-5">
                <div className="min-w-0">
                  <h3 className="font-display text-[30px] leading-none">{c.name}</h3>
                  <p className="mt-1.5 truncate text-sm text-[var(--mute)]" title={`${c.landmark}, ${c.state}`}>{c.landmark}</p>
                </div>
                {c.live && counts[c.id] && (
                  <p className="text-right text-sm leading-tight whitespace-nowrap"><b>{counts[c.id].food}</b> food spots<br /><b>{counts[c.id].sights}</b> sights</p>
                )}
              </div>
            </>
          );
          return (
            <motion.div key={c.id} data-card initial={reduce ? false : { opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.6, delay: (i % 4) * 0.08, ease: [0.2, 0.8, 0.2, 1] }}
              className="w-[min(72vw,320px)] flex-none snap-start">
              {c.live ? (
                <Link href={`/${c.id}`} className="group block overflow-hidden rounded-[28px] bg-white shadow-[0_20px_40px_-20px_rgba(11,58,64,.45)] transition-transform duration-300 hover:-translate-y-1.5">{inner}</Link>
              ) : (
                <div className="group block overflow-hidden rounded-[28px] bg-white opacity-90 shadow-[0_20px_40px_-24px_rgba(11,58,64,.35)]">{inner}</div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
