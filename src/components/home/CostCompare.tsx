"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import type { HomeCity } from "@/lib/home";

const TIERS = ["Backpacker", "Comfort", "Luxury"] as const;
/** Fixed colours per part of the spend, checked for colour-blind separation. */
const PARTS = [
  { key: "stay", label: "Stay", color: "#0f9a9a" },
  { key: "food", label: "Food", color: "#d9462b" },
  { key: "transport", label: "Getting around", color: "#e8a317" },
] as const;
const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/** "What a day costs": rough spend per person per day in every city, as stacked bars, cheapest first. */
export default function CostCompare({ cities }: { cities: HomeCity[] }) {
  const [tier, setTier] = useState(1);
  const [all, setAll] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const rows = cities.filter((c) => c.perDay && c.costs).sort((a, b) => a.perDay![tier] - b.perDay![tier]);
  const shown = all ? rows : rows.slice(0, 10);
  const max = Math.max(...shown.map((c) => c.perDay![tier]));

  return (
    <section id="costs" className="mx-auto max-w-[1280px] scroll-mt-6 px-[max(5vw,20px)] pt-[clamp(64px,9vw,120px)]">
      <div className="border-b border-[var(--line)] pb-6">
        <p className="eyebrow">09 · What a day costs</p>
        <h2 className="font-display mt-3 max-w-[18ch] text-[clamp(38px,5vw,64px)] leading-[0.98] tracking-[-0.025em]">Compare a day’s spend across cities</h2>
        <p className="mt-3 max-w-[52ch] text-[16.5px] leading-[1.6] text-[var(--ink2)]">Rough spend per person per day: a room shared by two, three meals and local transport. Tap a city to see the split.</p>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex rounded-full bg-[var(--paper2)] p-1" role="tablist" aria-label="Travel style">
          {TIERS.map((t, i) => (
            <button key={t} role="tab" aria-selected={tier === i} onClick={() => setTier(i)}
              className={`relative min-h-10 rounded-full px-4 text-[14.5px] font-semibold transition-colors ${tier === i ? "text-white" : "text-[var(--ink2)] hover:text-[var(--ink)]"}`}>
              {tier === i && <motion.span layoutId="tier-pill" className="absolute inset-0 rounded-full bg-[var(--ink)]" transition={{ type: "spring", stiffness: 500, damping: 40 }} />}
              <span className="relative">{t}</span>
            </button>
          ))}
        </div>
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[14px] text-[var(--ink2)]" aria-label="Legend">
          {PARTS.map((p) => <li key={p.key} className="flex items-center gap-2"><span className="h-3 w-3 rounded-[3px]" style={{ background: p.color }} />{p.label}</li>)}
        </ul>
      </div>

      <ol className="mt-6">
        {shown.map((c) => {
          const total = c.perDay![tier];
          const open = active === c.id;
          return (
            <motion.li key={c.id} layout transition={{ type: "spring", stiffness: 300, damping: 34 }} className="border-b border-[var(--line)]">
              <button onClick={() => setActive(open ? null : c.id)} onMouseEnter={() => setActive(c.id)} aria-expanded={open}
                className="grid w-full grid-cols-[96px_minmax(0,1fr)_72px] items-center gap-3 py-2.5 text-left sm:grid-cols-[140px_minmax(0,1fr)_88px]">
                <span className="truncate text-[15px] font-semibold">{c.name}</span>
                <span className="flex h-4 items-stretch gap-[2px]" style={{ width: `${(total / max) * 100}%`, transition: "width .6s cubic-bezier(.2,.8,.2,1)" }}>
                  {PARTS.map((p, i) => (
                    <span key={p.key} className={`${i === 0 ? "rounded-l-[4px]" : ""} ${i === PARTS.length - 1 ? "rounded-r-[4px]" : ""}`}
                      style={{ background: p.color, flexGrow: c.costs![p.key][tier], flexBasis: 0, opacity: active && !open ? 0.45 : 1, transition: "opacity .3s, flex-grow .6s" }} />
                  ))}
                </span>
                <span className="num text-right text-[15px] font-semibold">{inr(total)}</span>
              </button>
              {open && (
                <div className="flex flex-wrap items-center gap-x-5 gap-y-1 pb-3 pl-0 text-[14px] text-[var(--ink2)] sm:pl-[152px]">
                  {PARTS.map((p) => <span key={p.key} className="num flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-[3px]" style={{ background: p.color }} />{p.label} {inr(c.costs![p.key][tier])}</span>)}
                  <Link href={`/${c.id}?tab=guide`} className="font-semibold text-[var(--accent)] hover:underline">Full guide →</Link>
                </div>
              )}
            </motion.li>
          );
        })}
      </ol>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
        {rows.length > 10 && (
          <button onClick={() => setAll((a) => !a)} className="btn-ghost">{all ? "Show fewer" : `Show all ${rows.length} cities`}</button>
        )}
        <p className="text-[13px] text-[var(--mute)]">Rough figures from our city guides, not checked against live prices.</p>
      </div>
    </section>
  );
}
