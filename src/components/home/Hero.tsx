"use client";

import Link from "next/link";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import Search from "@/components/ui/Search";
import { LandmarkShape, type Silhouette } from "./Landmarks";

const MID: { kind: Silhouette; x: number; w: number; fill: string; shade: string }[] = [
  { kind: "fort", x: -2, w: 26, fill: "#e9b872", shade: "#b9814a" },
  { kind: "facade", x: 21, w: 15, fill: "#ec8f86", shade: "#c0605a" },
  { kind: "palace", x: 34, w: 24, fill: "#d86a4f", shade: "#a6452f" },
  { kind: "temple", x: 56, w: 13, fill: "#f4ead6", shade: "#c9b48e" },
  { kind: "dome", x: 67, w: 17, fill: "#f6f1e7", shade: "#c8bba3" },
  { kind: "gate", x: 82, w: 14, fill: "#e2cfab", shade: "#a98f66" },
  { kind: "minar", x: 92, w: 7, fill: "#c98a5a", shade: "#94603a" },
];
const FAR: { kind: Silhouette; x: number; w: number }[] = [
  { kind: "station", x: 4, w: 16 }, { kind: "dome", x: 18, w: 10 }, { kind: "fort", x: 27, w: 18 }, { kind: "temple", x: 46, w: 9 },
  { kind: "palace", x: 52, w: 16 }, { kind: "minar", x: 66, w: 5 }, { kind: "gate", x: 70, w: 11 }, { kind: "station", x: 80, w: 15 }, { kind: "temple", x: 93, w: 8 },
];
const KITES = [
  { x: "62%", y: "14%", s: 1, c: "#f4a81d", d: 0 },
  { x: "78%", y: "26%", s: 0.7, c: "#e2452b", d: 1.4 },
  { x: "88%", y: "10%", s: 0.55, c: "#fff", d: 0.7 },
];

export default function Hero() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const farX = useTransform(sx, (v) => v * -6);
  const midX = useTransform(sx, (v) => v * -14);
  const nearX = useTransform(sx, (v) => v * -22);

  return (
    <section
      className="relative isolate flex flex-col overflow-hidden md:min-h-[min(100svh,900px)] bg-[linear-gradient(180deg,#0b4f57_0%,#0f6e78_42%,#4fa7a4_74%,#f2c98a_96%,#0b3a40_96%)] text-white"
      onPointerMove={(e) => { if (!reduce) mx.set(e.clientX / window.innerWidth - 0.5); }}
    >
      {/* Sun */}
      <motion.div aria-hidden initial={reduce ? false : { y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1.6, ease: [0.2, 0.8, 0.2, 1] }}
        className="absolute right-[16%] bottom-[30%] hidden md:block h-[clamp(70px,10vw,150px)] w-[clamp(70px,10vw,150px)] rounded-full bg-[radial-gradient(circle_at_38%_32%,#fff1c9,#f6b941_55%,#e9932e)] shadow-[0_0_80px_20px_rgba(244,168,29,.22)]" />

      {/* Kites, a nod to Uttarayan */}
      {KITES.map((k, i) => (
        <motion.svg key={i} aria-hidden viewBox="0 0 40 60" className="absolute hidden md:block" style={{ left: k.x, top: k.y, width: 40 * k.s }}
          animate={reduce ? undefined : { y: [0, -14, 4, 0], rotate: [-6, 5, -3, -6] }} transition={{ duration: 7 + i, repeat: Infinity, ease: "easeInOut", delay: k.d }}>
          <path d="M20 0 40 20 20 40 0 20z" fill={k.c} /><path d="M20 0v40M0 20h40" stroke="rgba(0,0,0,.25)" strokeWidth="1" />
          <path d="M20 40c-4 6 4 10 0 20" fill="none" stroke="rgba(255,255,255,.7)" strokeWidth="1" />
        </motion.svg>
      ))}

      <div className="relative z-10 mx-auto w-full max-w-[1240px] px-[max(5vw,16px)] pt-6">
        <nav className="flex items-center justify-between">
          <span className="font-display text-[30px] leading-none">Shehar</span>
          <div className="flex gap-1">
            <a href="#cities" className="rounded-full px-4 py-2 text-[15px] font-semibold text-white/90 hover:bg-white/10">Cities</a>
            <Link href="/plan" className="rounded-full px-4 py-2 text-[15px] font-semibold text-white/90 hover:bg-white/10">Plan a trip</Link>
          </div>
        </nav>
        <motion.h1 initial={reduce ? false : { y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.9, delay: 0.15, ease: [0.2, 0.8, 0.2, 1] }}
          className="font-display mt-[clamp(32px,7vh,80px)] max-w-[13ch] text-[clamp(46px,7.4vw,96px)] leading-[0.98] tracking-[-0.02em] text-balance">
          See the city before you get there
        </motion.h1>
        <motion.p initial={reduce ? false : { y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, delay: 0.35 }}
          className="mt-5 max-w-[46ch] text-[17px] leading-relaxed text-white/85 md:text-lg">
          Street food stalls with what a plate costs, forts and palaces with their ticket prices, and a planner that turns them into days. All on a 3D map of the real streets.
        </motion.p>
        <motion.div initial={reduce ? false : { y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, delay: 0.5 }} className="mt-7 text-[var(--ink)]">
          <Search size="lg" />
        </motion.div>
      </div>

      {/* Skyline: far, mid and near layers with pointer parallax. A 5:1 stage, wider than the screen on phones. */}
      <div aria-hidden className="pointer-events-none relative mt-10 md:mt-auto">
        <div className="relative left-1/2 aspect-[5/1] w-[160%] -translate-x-1/2 sm:w-[140%] md:w-[108%]">
          <motion.svg style={{ x: farX }} viewBox="0 0 1000 200" preserveAspectRatio="xMidYMax meet" className="absolute inset-x-0 bottom-[12%] h-[78%] w-full opacity-60">
            {FAR.map((f, i) => (
              <motion.g key={i} initial={reduce ? false : { y: 120 }} animate={{ y: 0 }} transition={{ duration: 1.1, delay: 0.2 + i * 0.05, ease: [0.2, 0.9, 0.3, 1] }}>
                <svg x={f.x * 10} y={200 - f.w * 10 * 0.9} width={f.w * 10} height={f.w * 10 * 0.9} viewBox="0 0 200 200" preserveAspectRatio="xMidYMax meet" overflow="visible">
                  <LandmarkShape kind={f.kind} fill="#8fc6c0" shade="#79b1ab" detail="rgba(0,0,0,.08)" />
                </svg>
              </motion.g>
            ))}
          </motion.svg>
          <motion.svg style={{ x: midX }} viewBox="0 0 1000 200" preserveAspectRatio="xMidYMax meet" className="absolute inset-x-0 bottom-[6%] h-full w-full">
            {MID.map((m, i) => (
              <motion.g key={i} initial={reduce ? false : { y: 220 }} animate={{ y: 0 }} transition={{ type: "spring", stiffness: 90, damping: 15, delay: 0.3 + i * 0.07 }}>
                <svg x={m.x * 10} y={200 - m.w * 10 * 0.8} width={m.w * 10} height={m.w * 10 * 0.8} viewBox="0 0 200 200" preserveAspectRatio="xMidYMax meet" overflow="visible">
                  <LandmarkShape kind={m.kind} fill={m.fill} shade={m.shade} />
                </svg>
              </motion.g>
            ))}
          </motion.svg>
          <motion.svg style={{ x: nearX }} viewBox="0 0 1000 60" preserveAspectRatio="none" className="absolute -inset-x-[4%] bottom-0 h-[14%] w-[108%]">
            <path d="M0 60V22c40-10 70 8 110 0s80-14 130-4 90 10 140-2 100-12 150 0 90 12 140 2 100-14 150-4 80 8 80 8v38z" fill="#0b3a40" />
            {Array.from({ length: 22 }, (_, i) => <circle key={i} cx={20 + i * 46} cy={20 + ((i * 37) % 9)} r={8 + ((i * 13) % 7)} fill="#0e4a50" />)}
          </motion.svg>
        </div>
        {/* Solid ground under the hedge so no sky colour shows at the edges */}
        <div className="h-3 bg-[#0b3a40]" />
      </div>
    </section>
  );
}
