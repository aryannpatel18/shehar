"use client";

import Link from "next/link";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import Search from "@/components/ui/Search";
import { CITIES } from "@/data";
import { LandmarkShape, type Silhouette } from "./Landmarks";

/* Sandstone, marble and brick lit by a low evening sun */
const MID: { kind: Silhouette; x: number; w: number; fill: string; shade: string }[] = [
  { kind: "fort", x: -2, w: 26, fill: "#c9a172", shade: "#8e6a44" },
  { kind: "facade", x: 21, w: 15, fill: "#c98d7c", shade: "#94594b" },
  { kind: "palace", x: 34, w: 24, fill: "#b0694f", shade: "#7c4232" },
  { kind: "temple", x: 56, w: 13, fill: "#e4d8c0", shade: "#a99878" },
  { kind: "dome", x: 67, w: 17, fill: "#ece4d4", shade: "#ab9e86" },
  { kind: "gate", x: 82, w: 14, fill: "#cdb68e", shade: "#8f7754" },
  { kind: "minar", x: 92, w: 7, fill: "#a87552", shade: "#6f4a31" },
];
const FAR: { kind: Silhouette; x: number; w: number }[] = [
  { kind: "station", x: 4, w: 16 }, { kind: "dome", x: 18, w: 10 }, { kind: "fort", x: 27, w: 18 }, { kind: "temple", x: 46, w: 9 },
  { kind: "palace", x: 52, w: 16 }, { kind: "minar", x: 66, w: 5 }, { kind: "gate", x: 70, w: 11 }, { kind: "station", x: 80, w: 15 }, { kind: "temple", x: 93, w: 8 },
];

const ease = [0.2, 0.8, 0.2, 1] as const;

export default function Hero() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 50, damping: 22 });
  const farX = useTransform(sx, (v) => v * -6);
  const midX = useTransform(sx, (v) => v * -14);
  const nearX = useTransform(sx, (v) => v * -22);
  const places = CITIES.reduce((n, c) => n + c.places.length, 0);
  const rise = (delay: number, y = 18) => (reduce ? {} : { initial: { y, opacity: 0 }, animate: { y: 0, opacity: 1 }, transition: { duration: 1, delay, ease } });

  return (
    <section
      className="grain relative isolate flex flex-col overflow-hidden bg-[var(--night)] text-[var(--paper)] md:min-h-[min(100svh,940px)]"
      onPointerMove={(e) => { if (!reduce) mx.set(e.clientX / window.innerWidth - 0.5); }}
    >
      {/* Dusk sky: deep green-black overhead, a warm band low on the horizon */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#0d1514_0%,#121d1b_38%,#2a2f27_62%,#7a5a3a_84%,#c08a55_100%)]" />
      <div aria-hidden className="absolute right-[calc(18%-12vw)] bottom-[calc(24%-12vw)] -z-10 hidden h-[clamp(320px,35vw,560px)] w-[clamp(320px,35vw,560px)] rounded-full bg-[radial-gradient(circle,rgba(224,166,96,.35),rgba(224,166,96,.12)_40%,transparent_70%)] blur-2xl md:block" />
      <motion.div aria-hidden {...(reduce ? {} : { initial: { y: 60, opacity: 0 }, animate: { y: 0, opacity: 1 }, transition: { duration: 2.2, ease } })}
        className="absolute right-[18%] bottom-[24%] -z-10 hidden h-[clamp(90px,11vw,170px)] w-[clamp(90px,11vw,170px)] rounded-full bg-[radial-gradient(circle_at_50%_40%,#fbe8bf,#ecbd7a_45%,#d9944f_80%,#c47f3f)] opacity-95 shadow-[0_0_60px_10px_rgba(240,190,120,.35)] blur-[0.5px] md:block" />

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-[max(5vw,20px)] pt-7">
        <nav className="flex items-center justify-between gap-6">
          <Link href="/" className="font-display text-[30px] leading-none tracking-[-0.01em]">Shehar</Link>
          <div className="flex items-center gap-1 text-[14.5px] text-[var(--paper)]/75">
            <a href="#cities" className="hidden rounded-full px-4 py-2 transition-colors hover:text-[var(--paper)] sm:block">Cities</a>
            <a href="#guide" className="hidden rounded-full px-4 py-2 transition-colors hover:text-[var(--paper)] sm:block">What&apos;s inside</a>
            <Link href="/jaipur" className="ml-2 rounded-full border border-[var(--paper)]/25 px-4 py-2 text-[var(--paper)] transition-colors hover:border-[var(--paper)]/60">Open the Jaipur map</Link>
          </div>
        </nav>

        <motion.p {...rise(0.05, 10)} className="eyebrow mt-[clamp(48px,11vh,120px)] !text-[var(--brass-lt)]">
          {CITIES.map((c) => c.name).join(" · ")}
        </motion.p>
        <motion.h1 {...rise(0.15, 24)}
          className="font-display mt-5 max-w-[14ch] text-[clamp(50px,8vw,112px)] leading-[0.95] tracking-[-0.025em] text-balance">
          See the city <em className="text-[var(--brass-lt)]">before</em> you get there
        </motion.h1>
        <motion.p {...rise(0.35)} className="mt-7 max-w-[44ch] text-[17px] leading-[1.6] text-[var(--paper)]/72 md:text-[18px]">
          Street food stalls with what a plate costs, forts and palaces with their ticket prices, and a planner that turns them into days. All on a 3D map of the real streets.
        </motion.p>
        <motion.div {...rise(0.5)} className="mt-9 text-[var(--ink)]">
          <Search size="lg" />
        </motion.div>
        <motion.dl {...rise(0.65, 10)} className="mt-9 flex flex-wrap gap-x-10 gap-y-3 text-[var(--paper)]/60">
          <div><dt className="eyebrow !text-[var(--paper)]/45">Cities mapped</dt><dd className="font-display num mt-1 text-[30px] leading-none text-[var(--paper)]">{CITIES.length}</dd></div>
          <div><dt className="eyebrow !text-[var(--paper)]/45">Places with prices</dt><dd className="font-display num mt-1 text-[30px] leading-none text-[var(--paper)]">{places}</dd></div>
          <div><dt className="eyebrow !text-[var(--paper)]/45">Trip plans</dt><dd className="font-display num mt-1 text-[30px] leading-none text-[var(--paper)]">1 to 5 days</dd></div>
        </motion.dl>
      </div>

      {/* Skyline: far, mid and near layers with pointer parallax. A 5:1 stage, wider than the screen on phones. */}
      <div aria-hidden className="pointer-events-none relative mt-14 md:mt-auto">
        <div className="relative left-1/2 aspect-[5/1] w-[160%] -translate-x-1/2 sm:w-[140%] md:w-[108%]">
          <motion.svg style={{ x: farX }} viewBox="0 0 1000 200" preserveAspectRatio="xMidYMax meet" className="absolute inset-x-0 bottom-[12%] h-[78%] w-full opacity-70">
            {FAR.map((f, i) => (
              <motion.g key={i} initial={reduce ? false : { y: 120 }} animate={{ y: 0 }} transition={{ duration: 1.4, delay: 0.3 + i * 0.05, ease }}>
                <svg x={f.x * 10} y={200 - f.w * 10 * 0.9} width={f.w * 10} height={f.w * 10 * 0.9} viewBox="0 0 200 200" preserveAspectRatio="xMidYMax meet" overflow="visible">
                  <LandmarkShape kind={f.kind} fill="#6c5a44" shade="#5a4a38" detail="rgba(0,0,0,.12)" />
                </svg>
              </motion.g>
            ))}
          </motion.svg>
          <motion.svg style={{ x: midX }} viewBox="0 0 1000 200" preserveAspectRatio="xMidYMax meet" className="absolute inset-x-0 bottom-[6%] h-full w-full">
            {MID.map((m, i) => (
              <motion.g key={i} initial={reduce ? false : { y: 220 }} animate={{ y: 0 }} transition={{ duration: 1.5, delay: 0.4 + i * 0.07, ease }}>
                <svg x={m.x * 10} y={200 - m.w * 10 * 0.8} width={m.w * 10} height={m.w * 10 * 0.8} viewBox="0 0 200 200" preserveAspectRatio="xMidYMax meet" overflow="visible">
                  <LandmarkShape kind={m.kind} fill={m.fill} shade={m.shade} />
                </svg>
              </motion.g>
            ))}
          </motion.svg>
          <motion.svg style={{ x: nearX }} viewBox="0 0 1000 60" preserveAspectRatio="none" className="absolute -inset-x-[4%] bottom-0 h-[14%] w-[108%]">
            <path d="M0 60V22c40-10 70 8 110 0s80-14 130-4 90 10 140-2 100-12 150 0 90 12 140 2 100-14 150-4 80 8 80 8v38z" fill="var(--night)" />
            {Array.from({ length: 22 }, (_, i) => <circle key={i} cx={20 + i * 46} cy={20 + ((i * 37) % 9)} r={8 + ((i * 13) % 7)} fill="#18231f" />)}
          </motion.svg>
        </div>
        {/* Solid ground under the hedge so no sky colour shows at the edges */}
        <div className="h-3 bg-[var(--night)]" />
      </div>
    </section>
  );
}
