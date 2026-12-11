"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type { Gem } from "@/lib/gems";
import { Spark } from "./GemCard";
import GemPhoto from "./GemPhoto";

const ease = [0.2, 0.8, 0.2, 1] as const;
// Tilted photo cards, fanned like prints on a table
const TILT = [
  { r: -7, x: "0%", y: "14%", z: 1 },
  { r: 5, x: "34%", y: "0%", z: 2 },
  { r: -3, x: "16%", y: "44%", z: 3 },
];

export default function GemsHero({ total, cities, free, collage }: { total: number; cities: number; free: number; collage: Gem[] }) {
  const reduce = useReducedMotion();
  const rise = (delay: number, y = 18) => (reduce ? {} : { initial: { y, opacity: 0 }, animate: { y: 0, opacity: 1 }, transition: { duration: 0.9, delay, ease } });
  return (
    <section className="relative isolate overflow-hidden text-white">
      {/* Dusk into jewel tones: teal night, plum, a warm glow low on the right */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(160deg,#0a3a44_0%,#0f4f5a_38%,#3d2a6e_78%,#7a2f5c_100%)]" />
      <div aria-hidden className="absolute -right-[10vw] -bottom-[18vw] -z-10 h-[60vw] w-[60vw] max-w-[760px] max-h-[760px] rounded-full bg-[radial-gradient(circle,rgba(246,196,83,.42),rgba(242,106,74,.18)_45%,transparent_70%)] blur-2xl" />
      <Sparkles reduce={!!reduce} />

      <div className="mx-auto max-w-[1280px] px-[max(5vw,20px)] pt-7 pb-[clamp(48px,7vw,96px)]">
        <nav className="flex items-center justify-between gap-6">
          <Link href="/" className="font-display text-[30px] leading-none">Shehar</Link>
          <div className="flex items-center gap-1 text-[14.5px] text-white/85">
            <Link href="/#cities" className="hidden rounded-full px-4 py-2 transition-colors hover:text-white sm:block">Cities</Link>
            <Link href="/plan" className="ml-2 rounded-full border border-white/40 px-4 py-2 text-white transition-colors hover:bg-white hover:text-[var(--night)]">Plan a trip</Link>
          </div>
        </nav>

        <div className="mt-[clamp(40px,8vh,96px)] grid items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
          <div>
            <motion.p {...rise(0.05, 10)} className="eyebrow flex items-center gap-2 !text-[var(--brass-lt)]"><Spark />Hidden gems</motion.p>
            <motion.h1 {...rise(0.15, 24)} className="font-display mt-5 max-w-[13ch] text-[clamp(48px,7.4vw,104px)] leading-[0.95] tracking-[-0.025em] text-balance">
              The India most visitors <em className="text-[var(--brass-lt)]">walk past</em>
            </motion.h1>
            <motion.p {...rise(0.3)} className="mt-6 max-w-[46ch] text-[17px] leading-[1.6] text-white/88 md:text-[18px]">
              Empty beaches, half-forgotten stepwells, rooftop views and the snack stalls locals queue at. Every gem is pinned on the city map with what it costs to get in.
            </motion.p>
            <motion.dl {...rise(0.45, 10)} className="mt-9 flex flex-wrap gap-x-10 gap-y-4">
              <Stat label="Hidden gems" value={total} />
              <Stat label="Cities" value={cities} />
              <Stat label="Free to visit" value={free} />
            </motion.dl>
            <motion.div {...rise(0.55, 10)} className="mt-9">
              <a href="#gems" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--brass-lt)] px-6 text-[15px] font-semibold text-[var(--ink)] transition-colors hover:bg-white">Start exploring <span aria-hidden>↓</span></a>
            </motion.div>
          </div>

          {collage.length === 3 && (
            <div aria-hidden className="relative mx-auto hidden aspect-[1/1] w-full max-w-[520px] sm:block">
              {collage.map((g, i) => (
                <motion.div key={g.key}
                  initial={reduce ? false : { opacity: 0, y: 60, rotate: 0 }} animate={{ opacity: 1, y: 0, rotate: TILT[i].r }} transition={{ duration: 1.1, delay: 0.3 + i * 0.15, ease }}
                  style={{ left: TILT[i].x, top: TILT[i].y, zIndex: TILT[i].z }}
                  className="absolute w-[62%] rounded-[18px] bg-white p-2.5 pb-3 text-[var(--ink)] shadow-[0_30px_60px_-20px_rgba(0,0,0,.6)]">
                  <GemPhoto gem={g} width={500} className="aspect-[4/3] rounded-[12px]" />
                  <p className="mt-2.5 truncate px-1 text-[15px] font-semibold">{g.place.name}</p>
                  <p className="truncate px-1 text-[12.5px] text-[var(--mute)]">{g.city.name}, {g.city.state}</p>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
      <span id="gems" className="block scroll-mt-0" />
    </section>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return <div><dt className="eyebrow !text-white/75">{label}</dt><dd className="font-display num mt-1 text-[34px] leading-none text-white">{value}</dd></div>;
}

/** A few slow twinkling sparks over the sky. */
function Sparkles({ reduce }: { reduce: boolean }) {
  const dots = [[8, 22, 10], [22, 70, 7], [46, 12, 9], [61, 58, 6], [78, 18, 11], [90, 74, 8], [35, 86, 6], [70, 88, 9]];
  return (
    <div aria-hidden className="absolute inset-0 -z-10 hidden sm:block">
      {dots.map(([x, y, s], i) => (
        <motion.span key={i} className="absolute text-[var(--brass-lt)]" style={{ left: `${x}%`, top: `${y}%` }}
          initial={{ opacity: 0.25, scale: 0.8 }} animate={reduce ? undefined : { opacity: [0.2, 0.9, 0.2], scale: [0.8, 1.1, 0.8] }} transition={{ duration: 3 + (i % 3), repeat: Infinity, delay: i * 0.4, ease: "easeInOut" }}>
          <Spark className={s > 8 ? "h-4 w-4" : "h-2.5 w-2.5"} />
        </motion.span>
      ))}
    </div>
  );
}
