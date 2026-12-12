"use client";

import Link from "next/link";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import Search from "@/components/ui/Search";
import { CITIES } from "@/data";
import { LandmarkShape, type Silhouette } from "./Landmarks";

/* Sandstone, marble and brick in evening light */
const MID: { kind: Silhouette; x: number; w: number; fill: string; shade: string }[] = [
  { kind: "fort", x: -2, w: 26, fill: "#e9b872", shade: "#b9814a" },
  { kind: "facade", x: 21, w: 15, fill: "#ec8f86", shade: "#c0605a" },
  { kind: "palace", x: 34, w: 24, fill: "#d86a4f", shade: "#a6452f" },
  { kind: "temple", x: 56, w: 13, fill: "#f4ead6", shade: "#c9b48e" },
  { kind: "dome", x: 67, w: 17, fill: "#fbf8f3", shade: "#c8bba3" },
  { kind: "gate", x: 82, w: 14, fill: "#e2cfab", shade: "#a98f66" },
  { kind: "minar", x: 92, w: 7, fill: "#c98a5a", shade: "#94603a" },
];
const FAR: { kind: Silhouette; x: number; w: number }[] = [
  { kind: "station", x: 4, w: 16 }, { kind: "dome", x: 18, w: 10 }, { kind: "fort", x: 27, w: 18 }, { kind: "temple", x: 46, w: 9 },
  { kind: "palace", x: 52, w: 16 }, { kind: "minar", x: 66, w: 5 }, { kind: "gate", x: 70, w: 11 }, { kind: "station", x: 80, w: 15 }, { kind: "temple", x: 93, w: 8 },
];

const ease = [0.2, 0.8, 0.2, 1] as const;

export default function Hero({ gems }: { gems: number }) {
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
      className="relative isolate flex flex-col overflow-hidden bg-[var(--night)] text-white md:min-h-[min(100svh,940px)]"
      onPointerMove={(e) => { if (!reduce) mx.set(e.clientX / window.innerWidth - 0.5); }}
    >
      {/* Dusk sky: deep green-black overhead, a warm band low on the horizon */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#0a3a44_0%,#0f5c66_40%,#2f8f91_68%,#8cc3b4_84%,#f4cf92_100%)]" />
      <div aria-hidden className="absolute right-[calc(18%-12vw)] bottom-[calc(24%-12vw)] -z-10 hidden h-[clamp(320px,35vw,560px)] w-[clamp(320px,35vw,560px)] rounded-full bg-[radial-gradient(circle,rgba(255,214,140,.45),rgba(255,214,140,.15)_40%,transparent_70%)] blur-2xl md:block" />
      <motion.div aria-hidden {...(reduce ? {} : { initial: { y: 60, opacity: 0 }, animate: { y: 0, opacity: 1 }, transition: { duration: 2.2, ease } })}
        className="absolute right-[18%] bottom-[24%] -z-10 hidden h-[clamp(90px,11vw,170px)] w-[clamp(90px,11vw,170px)] rounded-full bg-[radial-gradient(circle_at_42%_36%,#fff3d0,#f8c552_55%,#ec9a2f)] shadow-[0_0_80px_16px_rgba(248,197,82,.35)] md:block" />

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-[max(5vw,20px)] pt-7">
        <nav className="flex items-center justify-between gap-6">
          <Link href="/" className="font-display text-[30px] leading-none tracking-[-0.01em]">Shehar</Link>
          <div className="flex items-center gap-1 text-[14.5px] text-white/85">
            <a href="#cities" className="hidden rounded-full px-4 py-2 transition-colors hover:text-white sm:block">Cities</a>
            <Link href="/hidden-gems" className="inline-flex items-center gap-1.5 rounded-full bg-[var(--brass-lt)]/20 px-3 py-2 font-semibold text-[var(--brass-lt)] ring-1 ring-[var(--brass-lt)]/50 transition-colors hover:bg-[var(--brass-lt)] hover:text-[var(--ink)] sm:px-4"><span aria-hidden>✦</span>Hidden gems</Link>
            <Link href="/plan" className="ml-2 rounded-full border border-white/40 px-4 py-2 text-white transition-colors hover:bg-white hover:text-[var(--night)]">Plan a trip</Link>
          </div>
        </nav>

        <motion.h1 {...rise(0.15, 24)}
          className="font-display mt-[clamp(48px,11vh,120px)] max-w-[14ch] text-[clamp(50px,8vw,112px)] leading-[0.95] tracking-[-0.025em] text-balance">
          See the city <em className="text-[var(--brass-lt)]">before</em> you get there
        </motion.h1>
        <motion.p {...rise(0.35)} className="mt-7 max-w-[44ch] text-[17px] leading-[1.6] text-white/85 md:text-[18px]">
          Street food stalls with what a plate costs, forts and palaces with their ticket prices, and a planner that turns them into days. All on a 3D map of the real streets.
        </motion.p>
        <motion.div {...rise(0.5)} className="mt-9 text-[var(--ink)]">
          <Search size="lg" />
        </motion.div>
        <motion.div {...rise(0.58, 10)} className="mt-5 flex flex-wrap gap-3">
          <Link href="/hidden-gems" className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--brass-lt)] px-5 text-[15px] font-semibold text-[var(--ink)] shadow-[0_10px_30px_-10px_rgba(246,196,83,.7)] transition-colors hover:bg-white">
            <span aria-hidden>✦</span>{gems} hidden gems locals love <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
          <a href="#fly" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/45 px-5 text-[15px] font-semibold text-white transition-colors hover:bg-white hover:text-[var(--night)]">Explore the 3D map of India</a>
          <a href="#when" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/45 px-5 text-[15px] font-semibold text-white transition-colors hover:bg-white hover:text-[var(--night)]">Where to go this month</a>
        </motion.div>
        <motion.dl {...rise(0.65, 10)} className="mt-9 flex flex-wrap gap-x-10 gap-y-3 text-white">
          <div><dt className="eyebrow !text-white/75">Cities mapped</dt><dd className="font-display num mt-1 text-[30px] leading-none text-white">{CITIES.length}</dd></div>
          <div><dt className="eyebrow !text-white/75">Places with prices</dt><dd className="font-display num mt-1 text-[30px] leading-none text-white">{places}</dd></div>
          <div><dt className="eyebrow !text-white/75">Hidden gems</dt><dd className="font-display num mt-1 text-[30px] leading-none text-white">{gems}</dd></div>
        </motion.dl>
      </div>

      {/* Skyline: far, mid and near layers with pointer parallax. A 5:1 stage, wider than the screen on phones. */}
      <div aria-hidden className="pointer-events-none relative mt-14 md:mt-auto">
        <div className="relative left-1/2 aspect-[5/1] w-[160%] -translate-x-1/2 sm:w-[140%] md:w-[108%]">
          <motion.svg style={{ x: farX }} viewBox="0 0 1000 200" preserveAspectRatio="xMidYMax meet" className="absolute inset-x-0 bottom-[12%] h-[78%] w-full opacity-60">
            {FAR.map((f, i) => (
              <motion.g key={i} initial={reduce ? false : { y: 120 }} animate={{ y: 0 }} transition={{ duration: 1.4, delay: 0.3 + i * 0.05, ease }}>
                <svg x={f.x * 10} y={200 - f.w * 10 * 0.9} width={f.w * 10} height={f.w * 10 * 0.9} viewBox="0 0 200 200" preserveAspectRatio="xMidYMax meet" overflow="visible">
                  <LandmarkShape kind={f.kind} fill="#8fc6c0" shade="#79b1ab" detail="rgba(0,0,0,.08)" />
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
            {Array.from({ length: 22 }, (_, i) => <circle key={i} cx={20 + i * 46} cy={20 + ((i * 37) % 9)} r={8 + ((i * 13) % 7)} fill="#0e4a50" />)}
          </motion.svg>
        </div>
        {/* Solid ground under the hedge so no sky colour shows at the edges */}
        <div className="h-3 bg-[var(--night)]" />
      </div>
    </section>
  );
}
