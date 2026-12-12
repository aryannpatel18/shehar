"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { useState } from "react";
import type { Interest } from "@/data/types";
import type { CompareCity } from "@/lib/compare";
import { LandmarkShape } from "../home/Landmarks";
import { ShareButton, type CardData } from "../share/ShareCard";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const TIERS = ["Backpacker", "Comfort", "Luxury"] as const;
const VIBES: [Interest, string][] = [["heritage", "Heritage"], ["food", "Food"], ["spiritual", "Spiritual"], ["nature", "Nature"], ["museums", "Museums"]];
const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/** Two cities side by side: cost, weather by month, vibe, food and what's on. */
export default function CompareView({ cities }: { cities: CompareCity[] }) {
  const params = useSearchParams();
  const router = useRouter();
  const find = (id: string | null, fallback: string) => cities.find((c) => c.id === id) ?? cities.find((c) => c.id === fallback)!;
  const [a, setA] = useState(() => find(params.get("a"), "jaipur"));
  const [b, setB] = useState(() => find(params.get("b"), "udaipur"));
  const [month, setMonth] = useState(() => new Date().getMonth());
  const [tier, setTier] = useState(1);
  const set = (na: CompareCity, nb: CompareCity) => { setA(na); setB(nb); router.replace(`/compare?a=${na.id}&b=${nb.id}`, { scroll: false }); };

  const day = (c: CompareCity) => (c.costs ? c.costs.stay[tier] + c.costs.food[tier] + c.costs.transport[tier] : null);
  const da = day(a), db = day(b);
  const sorted = [...cities].sort((x, y) => x.name.localeCompare(y.name));

  const verdicts = [
    da != null && db != null && da !== db ? `${da < db ? a.name : b.name} is cheaper, by about ${inr(Math.abs(da - db))} a day` : null,
    a.climate && b.climate ? (() => {
      const sa = score(a, month), sb = score(b, month);
      return sa === sb ? null : `${sa > sb ? a.name : b.name} has the better weather in ${MONTHS[month]}`;
    })() : null,
    a.counts.food !== b.counts.food ? `${a.counts.food > b.counts.food ? a.name : b.name} has more street food on the map` : null,
  ].filter(Boolean) as string[];

  const card = (): CardData => ({
    eyebrow: `${a.name} or ${b.name}?`,
    title: `${a.name} vs ${b.name}`,
    subtitle: `In ${MONTHS[month]}, ${TIERS[tier].toLowerCase()} budget`,
    color: a.color,
    signature: a.signature,
    rows: [
      { label: `${a.name}: a day costs`, value: da != null ? inr(da) : "?" },
      { label: `${b.name}: a day costs`, value: db != null ? inr(db) : "?" },
      ...(a.climate && b.climate ? [{ label: `${a.name} in ${MONTHS[month]}`, value: `${a.climate.hi[month]}°C` }, { label: `${b.name} in ${MONTHS[month]}`, value: `${b.climate.hi[month]}°C` }] : []),
      { label: "Street food spots", value: `${a.counts.food} vs ${b.counts.food}` },
    ],
    total: verdicts[0],
    path: `/compare?a=${a.id}&b=${b.id}`,
    text: `${a.name} or ${b.name}? Compared on Shehar:`,
    file: `shehar-${a.id}-vs-${b.id}`,
  });

  return (
    <div className="mx-auto max-w-[1180px] px-[max(5vw,20px)] pb-24">
      {/* Pickers */}
      <div className="relative z-10 -mt-10 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-stretch gap-2 md:gap-4">
        <CityHead c={a} options={sorted} onPick={(id) => set(find(id, a.id), b)} />
        <button onClick={() => set(b, a)} aria-label="Swap cities" className="z-10 grid h-12 w-12 self-center rounded-full bg-[var(--ink)] text-white shadow-lg transition-transform hover:rotate-180 place-items-center">⇄</button>
        <CityHead c={b} options={sorted} onPick={(id) => set(a, find(id, b.id))} right />
      </div>

      {verdicts.length > 0 && (
        <motion.ul key={a.id + b.id + month + tier} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-6 flex flex-wrap gap-2">
          {verdicts.map((v) => <li key={v} className="rounded-full bg-[#e3f6e8] px-4 py-2 text-[14.5px] font-semibold text-[#1f6b3a]">✓ {v}</li>)}
        </motion.ul>
      )}

      {/* Cost */}
      <Section title="What a day costs" note="Per person, with two sharing a room. Rough figures.">
        <div className="mb-4 flex flex-wrap gap-2">{TIERS.map((t, i) => <button key={t} className="chip" aria-pressed={tier === i} onClick={() => setTier(i)}>{t}</button>)}</div>
        {[a, b].map((c) => {
          const total = day(c);
          const max = Math.max(da ?? 0, db ?? 0, 1);
          return (
            <div key={c.id} className="mt-3 grid grid-cols-[92px_minmax(0,1fr)_86px] items-center gap-3 md:grid-cols-[130px_minmax(0,1fr)_100px]">
              <span className="truncate font-semibold">{c.name}</span>
              <div className="h-9 overflow-hidden rounded-full bg-[var(--paper2)]">
                {c.costs && total != null && (
                  <motion.div className="flex h-full" initial={{ width: 0 }} animate={{ width: `${(total / max) * 100}%` }} transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}>
                    {(["stay", "food", "transport"] as const).map((k, i) => (
                      <span key={k} title={`${k} ${inr(c.costs![k][tier])}`} style={{ flexGrow: c.costs![k][tier], background: c.color, opacity: 1 - i * 0.28 }} className="h-full" />
                    ))}
                  </motion.div>
                )}
              </div>
              <span className="font-display num text-right text-[26px] leading-none">{total != null ? inr(total) : "–"}</span>
            </div>
          );
        })}
        <p className="mt-3 text-[13px] text-[var(--mute)]">Bar shades, darkest first: stay, food, getting around.</p>
      </Section>

      {/* Weather */}
      <Section title="Weather by month" note="Long-term averages, rounded.">
        <div className="no-scrollbar -mx-1 flex gap-1 overflow-x-auto px-1 pb-1">
          {MONTHS.map((m, i) => <button key={m} className="chip chip-sm shrink-0 !px-3" aria-pressed={month === i} onClick={() => setMonth(i)}>{m}</button>)}
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {[a, b].map((c) => (
            <div key={c.id} className="rounded-[22px] p-5 ring-1 ring-[var(--line)]" style={{ background: `color-mix(in srgb, ${c.color} 8%, white)` }}>
              <p className="font-semibold">{c.name} in {MONTHS[month]}</p>
              {c.climate ? (
                <>
                  <div className="mt-2 flex items-end gap-5">
                    <p className="font-display num text-[52px] leading-none">{c.climate.hi[month]}°</p>
                    <p className="num pb-1.5 text-[15px] text-[var(--ink2)]">low {c.climate.lo[month]}° · rain {c.climate.rain[month]} mm</p>
                  </div>
                  <p className={`mt-2 text-[14px] font-semibold ${c.climate.best.includes(month) ? "text-[#1f7a43]" : c.climate.avoid.includes(month) ? "text-[#a3361b]" : "text-[var(--ink2)]"}`}>
                    {c.climate.best.includes(month) ? "A great time to go" : c.climate.avoid.includes(month) ? "Better avoided" : "Okay to go"}
                  </p>
                  <div className="mt-4 grid grid-cols-12 gap-1" aria-label="Best months">
                    {MONTHS.map((m, i) => (
                      <button key={m} onClick={() => setMonth(i)} title={m} className={`h-8 rounded-md text-[10px] font-semibold ${i === month ? "ring-2 ring-[var(--ink)]" : ""} ${c.climate!.best.includes(i) ? "bg-[#2fb36b] text-white" : c.climate!.avoid.includes(i) ? "bg-[#f2a08c] text-[#5a1606]" : "bg-[var(--paper2)] text-[var(--mute)]"}`}>{m[0]}</button>
                    ))}
                  </div>
                  <p className="mt-3 text-[13.5px] leading-snug text-[var(--ink2)]">{c.climate.note}</p>
                </>
              ) : <p className="mt-2 text-[var(--mute)]">No weather data yet.</p>}
              {c.festivals.filter((f) => f.months.includes(month)).map((f) => (
                <p key={f.name} className="mt-3 rounded-xl bg-white/80 px-3 py-2 text-[13.5px]"><b>{f.name}</b> · {f.when}</p>
              ))}
            </div>
          ))}
        </div>
      </Section>

      {/* Vibe */}
      <Section title="The vibe" note="Share of places on the map with each feel.">
        <div className="grid grid-cols-[minmax(0,1fr)_96px_minmax(0,1fr)] items-center gap-y-3 md:grid-cols-[minmax(0,1fr)_130px_minmax(0,1fr)]">
          <span className="text-right text-[13px] font-semibold" style={{ color: a.color }}>{a.name}</span><span />
          <span className="text-[13px] font-semibold" style={{ color: b.color }}>{b.name}</span>
          {VIBES.map(([k, l]) => (
            <Vibe key={k} label={l} a={a.vibe[k]} b={b.vibe[k]} ca={a.color} cb={b.color} />
          ))}
        </div>
      </Section>

      {/* Counts */}
      <Section title="On the map">
        <div className="overflow-hidden rounded-[22px] ring-1 ring-[var(--line)]">
          {([["Street food spots", "food"], ["Cafes", "cafes"], ["Sights", "sights"], ["Hidden gems", "gems"], ["Themed trails", "trails"], ["Signature dishes", "dishes"], ["After-dark spots", "night"]] as const).map(([l, k], i) => {
            const x = a.counts[k], y = b.counts[k];
            return (
              <div key={k} className={`grid grid-cols-[1fr_auto_1fr] items-center gap-3 px-4 py-3 ${i % 2 ? "bg-[var(--card)]" : "bg-[var(--paper)]"}`}>
                <span className={`num text-right text-[20px] ${x > y ? "font-bold" : "text-[var(--mute)]"}`}>{x}</span>
                <span className="w-[140px] text-center text-[14px] text-[var(--ink2)]">{l}</span>
                <span className={`num text-[20px] ${y > x ? "font-bold" : "text-[var(--mute)]"}`}>{y}</span>
              </div>
            );
          })}
          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 bg-[var(--paper)] px-4 py-3">
            <span className="num text-right text-[20px] font-semibold">{a.plate != null ? inr(a.plate) : "–"}</span>
            <span className="w-[140px] text-center text-[14px] text-[var(--ink2)]">Typical food stop</span>
            <span className="num text-[20px] font-semibold">{b.plate != null ? inr(b.plate) : "–"}</span>
          </div>
        </div>
      </Section>

      {/* Food and areas */}
      <Section title="Eat this, stay here">
        <div className="grid gap-4 md:grid-cols-2">
          {[a, b].map((c) => (
            <div key={c.id} className="rounded-[22px] bg-[var(--card)] p-5 ring-1 ring-[var(--line)]">
              <p className="eyebrow" style={{ color: c.color }}>{c.name}</p>
              <ul className="mt-3 space-y-2">
                {c.dishes.map((d) => (
                  <li key={d.name} className="flex items-baseline justify-between gap-3 text-[15px]">
                    <span><span className={`mr-2 inline-block h-2.5 w-2.5 rounded-sm border-2 ${d.veg ? "border-[#1f8a4c]" : "border-[#b4321a]"}`} />{d.name}</span>
                    <span className="num shrink-0 text-[14px] text-[var(--mute)]">{d.price}</span>
                  </li>
                ))}
              </ul>
              {c.areas.length > 0 && (
                <div className="mt-4 border-t border-[var(--line)] pt-3">
                  {c.areas.map((ar) => <p key={ar.name} className="mt-1.5 text-[14px] leading-snug"><b>{ar.name}</b> <span className="text-[var(--ink2)]">{ar.vibe}</span></p>)}
                </div>
              )}
              {c.arrive.length > 0 && <p className="mt-3 text-[13.5px] text-[var(--mute)]">Arrive: {c.arrive.map((x) => `${x.from} (${x.distance})`).join(" · ")}</p>}
              <Link href={`/${c.id}`} className="mt-4 inline-flex text-[14.5px] font-semibold text-[var(--accent)] hover:underline">Open {c.name} on the map →</Link>
            </div>
          ))}
        </div>
      </Section>

      <div className="mt-10 flex flex-wrap gap-2.5">
        <ShareButton className="btn-primary" label="Share this comparison" card={card} />
        <Link href={`/getaways?from=${a.id}`} className="btn-ghost">Weekend trips from {a.name}</Link>
      </div>
    </div>
  );
}

/** Higher is nicer weather: best months win, avoid months lose, then mild temperatures. */
function score(c: CompareCity, m: number) {
  if (!c.climate) return 0;
  return (c.climate.best.includes(m) ? 2 : 0) - (c.climate.avoid.includes(m) ? 2 : 0) - Math.abs(c.climate.hi[m] - 26) / 20;
}

function CityHead({ c, options, onPick, right }: { c: CompareCity; options: CompareCity[]; onPick: (id: string) => void; right?: boolean }) {
  return (
    <motion.div key={c.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden rounded-[24px] p-4 text-white shadow-[0_24px_50px_-26px_rgba(0,0,0,.6)] md:p-6" style={{ background: `linear-gradient(150deg, ${c.color}, color-mix(in srgb, ${c.color} 60%, #000))` }}>
      <svg viewBox="0 0 200 200" className={`absolute bottom-0 h-[78%] opacity-30 ${right ? "-left-4" : "-right-4"}`} aria-hidden><LandmarkShape kind={c.signature} fill="#fff" shade="rgba(255,255,255,.7)" detail="rgba(0,0,0,.1)" /></svg>
      <label className="relative block">
        <span className="sr-only">City</span>
        <select value={c.id} onChange={(e) => onPick(e.target.value)} className="font-display w-full max-w-full cursor-pointer appearance-none truncate bg-transparent pr-6 text-[clamp(28px,5vw,52px)] leading-none outline-none [&>option]:text-[16px] [&>option]:text-[var(--ink)]">
          {options.map((o) => <option key={o.id} value={o.id}>{o.name}</option>)}
        </select>
        <span className="pointer-events-none absolute top-1/2 right-0 -translate-y-1/2 text-[18px]">▾</span>
      </label>
      <p className="relative mt-1 text-[13px] text-white/80 md:text-[14px]">{c.state}</p>
      <p className="relative mt-3 hidden max-w-[34ch] text-[15px] leading-snug text-white/95 md:block">{c.tagline}.</p>
    </motion.div>
  );
}

function Vibe({ label, a, b, ca, cb }: { label: string; a: number; b: number; ca: string; cb: string }) {
  return (
    <>
      <div className="flex justify-end"><motion.span className="h-6 rounded-l-full" style={{ background: ca }} initial={{ width: 0 }} animate={{ width: `${Math.max(4, a * 100)}%` }} transition={{ duration: 0.6 }} /></div>
      <span className="text-center text-[13.5px] font-medium text-[var(--ink2)]">{label}</span>
      <div><motion.span className="block h-6 rounded-r-full" style={{ background: cb }} initial={{ width: 0 }} animate={{ width: `${Math.max(4, b * 100)}%` }} transition={{ duration: 0.6 }} /></div>
    </>
  );
}

function Section({ title, note, children }: { title: string; note?: string; children: React.ReactNode }) {
  return (
    <section className="mt-12">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--line)] pb-3">
        <h2 className="font-display text-[34px] leading-none">{title}</h2>
        {note && <p className="text-[13px] text-[var(--mute)]">{note}</p>}
      </div>
      {children}
    </section>
  );
}
