"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import type { NightCity } from "@/lib/home";
import { LandmarkShape, type Silhouette } from "./Landmarks";

const SKYLINE: { kind: Silhouette; x: number; w: number }[] = [
  { kind: "fort", x: 0, w: 24 }, { kind: "temple", x: 22, w: 11 }, { kind: "dome", x: 32, w: 17 }, { kind: "minar", x: 48, w: 6 },
  { kind: "palace", x: 53, w: 22 }, { kind: "gate", x: 74, w: 13 }, { kind: "facade", x: 86, w: 14 },
];
const STARS = Array.from({ length: 40 }, (_, i) => ({ x: (i * 37) % 100, y: (i * 53) % 55, r: 0.6 + ((i * 7) % 3) * 0.4, d: (i % 7) * 0.4 }));

/** Night map teaser: the skyline turns from dusk to night as it scrolls in, with floodlit monuments and late food per city. */
export default function NightTeaser({ cities }: { cities: NightCity[] }) {
  const [night, setNight] = useState(false);
  return (
    <motion.section id="night" onViewportEnter={() => setTimeout(() => setNight(true), 500)} viewport={{ once: true, amount: 0.35 }}
      className="relative isolate scroll-mt-6 overflow-hidden text-white">
      {/* Dusk underneath, night fades in over it */}
      <div aria-hidden className="absolute inset-0 -z-20 bg-[linear-gradient(180deg,#2f6f9a_0%,#e98a6b_60%,#f6c453_100%)]" />
      <div aria-hidden className={`absolute inset-0 -z-20 bg-[linear-gradient(180deg,#0b1026_0%,#16213a_55%,#2a2a5a_100%)] transition-opacity duration-[2200ms] ${night ? "opacity-100" : "opacity-0"}`} />
      <svg aria-hidden className={`absolute inset-0 -z-10 h-full w-full transition-opacity duration-[2500ms] ${night ? "opacity-100" : "opacity-0"}`}>
        {STARS.map((s, i) => <circle key={i} cx={`${s.x}%`} cy={`${s.y}%`} r={s.r} fill="#fff" className="motion-safe:animate-pulse" style={{ animationDelay: `${s.d}s` }} />)}
      </svg>
      <div aria-hidden className={`absolute top-[12%] right-[10%] -z-10 h-24 w-24 rounded-full transition-all duration-[2200ms] md:h-32 md:w-32 ${night ? "bg-[radial-gradient(circle_at_35%_35%,#fffbe8,#e9e4c8)] shadow-[0_0_80px_20px_rgba(255,250,220,.25)]" : "translate-y-24 bg-[radial-gradient(circle_at_40%_35%,#fff3d0,#f8c552)] opacity-80"}`} />

      <div className="mx-auto max-w-[1280px] px-[max(5vw,20px)] pt-[clamp(64px,9vw,120px)]">
        <p className="eyebrow !text-[var(--brass-lt)]">08 · After dark</p>
        <h2 className="font-display mt-3 max-w-[16ch] text-[clamp(38px,5vw,64px)] leading-[0.98] tracking-[-0.025em]">Flip the map to <em className="text-[var(--brass-lt)]">night</em></h2>
        <p className="mt-3 max-w-[48ch] text-[16.5px] leading-[1.6] text-white/90">Every city has a night map. Floodlit monuments glow, late-night food stalls light up and night markets appear.</p>
        <button onClick={() => setNight((n) => !n)} aria-pressed={night}
          className="mt-6 inline-flex min-h-12 items-center gap-3 rounded-full bg-white/15 py-1.5 pr-5 pl-1.5 text-[15px] font-semibold ring-1 ring-white/30 backdrop-blur transition-colors hover:bg-white/25">
          <span className={`relative h-9 w-16 rounded-full transition-colors duration-500 ${night ? "bg-[#3a2fb8]" : "bg-[#f6c453]"}`}>
            <span className={`absolute top-1 grid h-7 w-7 place-items-center rounded-full bg-white text-[14px] shadow transition-transform duration-500 ${night ? "translate-x-8" : "translate-x-1"}`}>{night ? "🌙" : "☀️"}</span>
          </span>
          {night ? "Night map" : "Day map"}
        </button>
      </div>

      {/* Skyline with windows that light up */}
      <div aria-hidden className="relative mt-10 h-[clamp(120px,18vw,220px)]">
        <svg viewBox="0 0 1000 200" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full">
          {SKYLINE.map((s, i) => (
            <svg key={i} x={s.x * 10} y={200 - s.w * 10 * 0.9} width={s.w * 10} height={s.w * 10 * 0.9} viewBox="0 0 200 200" preserveAspectRatio="xMidYMax meet" overflow="visible">
              <LandmarkShape kind={s.kind} fill={night ? "#1d2747" : "#8a4a52"} shade={night ? "#151d38" : "#6d3940"} detail={night ? "#ffd27a" : "rgba(0,0,0,.15)"} />
            </svg>
          ))}
        </svg>
        <div className={`absolute inset-x-0 bottom-0 h-1/2 bg-[radial-gradient(60%_100%_at_50%_100%,rgba(255,196,83,.35),transparent)] transition-opacity duration-[2000ms] ${night ? "opacity-100" : "opacity-0"}`} />
      </div>

      <div className="bg-[#0b1026]">
        <ul className="no-scrollbar mx-auto flex max-w-[1280px] snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-[max(5vw,20px)] px-[max(5vw,20px)] pt-8 pb-[clamp(56px,8vw,96px)]">
          {cities.map((c) => (
            <li key={c.id} className="w-[min(80vw,300px)] flex-none snap-start">
              <Link href={`/${c.id}?night=1`} className="group flex h-full flex-col rounded-[22px] bg-white/[.06] p-5 ring-1 ring-white/15 transition-colors hover:bg-white/[.12]">
                <span className="flex items-center justify-between">
                  <span className="font-display text-[30px] leading-none">{c.name}</span>
                  <span className="h-3 w-3 rounded-full shadow-[0_0_12px_4px_rgba(255,210,122,.6)]" style={{ background: "#ffd27a" }} />
                </span>
                {c.lit.length > 0 && <p className="mt-4 text-[14px] leading-[1.5] text-white/90"><span className="font-semibold text-[#ffd27a]">Lit up · </span>{c.lit.slice(0, 3).join(", ")}</p>}
                {c.late.length > 0 && <p className="mt-2 text-[14px] leading-[1.5] text-white/90"><span className="font-semibold text-[#ff9b85]">Late food · </span>{c.late.slice(0, 3).join(", ")}</p>}
                <span className="mt-auto flex items-center gap-2 pt-5 text-[14px] font-semibold text-[#ffd27a]">Open the night map <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span></span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </motion.section>
  );
}
