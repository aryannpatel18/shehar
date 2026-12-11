"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import type { CityCard } from "@/data/upcoming";
import { LandmarkShape } from "./Landmarks";

const WORDS = ["None", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];

export default function CityRail({ cards, counts }: { cards: CityCard[]; counts: Record<string, { food: number; sights: number }> }) {
  const rail = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const live = cards.filter((c) => c.live).length;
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
          <p className="eyebrow">01 · Cities</p>
          <h2 className="font-display mt-3 text-[clamp(38px,5vw,64px)] leading-[0.98] tracking-[-0.025em]">Popular cities</h2>
          <p className="mt-3 max-w-[40ch] text-[var(--mute)]">{WORDS[live] ?? live} are mapped so far. More are on the way.</p>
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
        className="-mx-[max(5vw,20px)] flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-[max(5vw,20px)] px-[max(5vw,20px)] pb-4 [scrollbar-width:none]"
      >
        {cards.map((c, i) => {
          const inner = (
            <div className="relative aspect-[3/4] overflow-hidden rounded-[20px]" style={{ background: c.color }}>
              <div className="absolute inset-0 bg-[radial-gradient(90%_60%_at_70%_0%,rgba(255,240,215,.22),transparent_65%)]" />
              <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMax meet" aria-hidden
                className="absolute inset-x-8 bottom-[30%] h-[52%] w-[calc(100%-64px)] transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:-translate-y-2 group-hover:scale-[1.04]">
                <LandmarkShape kind={c.signature} fill="rgba(246,241,231,.9)" shade="rgba(246,241,231,.5)" detail="rgba(0,0,0,.14)" />
              </svg>
              <div className="absolute inset-x-0 bottom-[30%] h-px bg-[rgba(246,241,231,.25)]" />
              <div className="absolute inset-x-0 bottom-0 h-[30%] bg-[linear-gradient(180deg,rgba(0,0,0,.08),rgba(0,0,0,.32))]" />
              {!c.live && <span className="eyebrow absolute top-5 left-5 rounded-full border border-white/30 px-3 py-1 !text-[10.5px] !text-white/85">Coming soon</span>}
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-[var(--paper)]">
                <div className="min-w-0">
                  <p className="eyebrow !text-[var(--paper)]/65">{c.state}</p>
                  <h3 className="font-display mt-1.5 text-[38px] leading-none">{c.name}</h3>
                  <p className="mt-1.5 truncate text-[13.5px] text-[var(--paper)]/70" title={c.landmark}>{c.landmark}</p>
                </div>
                {c.live ? (
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[var(--paper)] text-[var(--ink)] transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-rotate-45"><Arrow dir={1} /></span>
                ) : null}
              </div>
            </div>
          );
          return (
            <motion.div key={c.id} data-card initial={reduce ? false : { opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.8, delay: (i % 4) * 0.08, ease: [0.2, 0.8, 0.2, 1] }}
              className="w-[min(74vw,300px)] flex-none snap-start">
              {c.live ? (
                <Link href={`/${c.id}`} className="group block">{inner}
                  {counts[c.id] && <p className="num mt-3 text-[13.5px] text-[var(--mute)]">{counts[c.id].food} food spots · {counts[c.id].sights} sights</p>}
                </Link>
              ) : (
                <div className="group block opacity-80 saturate-[.7]">{inner}</div>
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
