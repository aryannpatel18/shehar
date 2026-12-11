"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import type { City } from "@/data/types";
import type { Area, CityGuide as Guide } from "@/data/guides";
import PlaceCard from "../explore/PlaceCard";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const AREA_COLORS = ["#f06a4a", "#2bb0a8", "#e8a317", "#7a6fd0", "#e64980"];
const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

/** The Guide tab: neighbourhoods, when to go, how to get around and what a day costs. */
export default function CityGuide({ city, guide, onArea }: { city: City; guide: Guide; onArea: (id: string) => void }) {
  const sections = [
    guide.areas?.length && { id: "areas", label: "Areas" },
    guide.climate && { id: "when", label: "When to go" },
    guide.getting && { id: "getting", label: "Getting around" },
    guide.costs && { id: "costs", label: "Daily cost" },
  ].filter((x): x is { id: string; label: string } => !!x);
  return (
    <div>
      <nav aria-label="Guide sections" className="chip-row">
        {sections.map((s) => (
          <a key={s.id} href={`#g-${s.id}`} className="chip chip-sm chip-quiet shrink-0 whitespace-nowrap" onClick={(e) => { e.preventDefault(); document.getElementById(`g-${s.id}`)?.scrollIntoView({ behavior: "smooth", block: "start" }); }}>{s.label}</a>
        ))}
      </nav>
      {guide.areas?.length ? <Areas city={city} areas={guide.areas} onArea={onArea} /> : null}
      {guide.climate && <WhenToGo guide={guide} />}
      {guide.getting && <Getting guide={guide} />}
      {guide.costs && <CostEstimator city={city} guide={guide} />}
      <p className="mt-8 text-[12.5px] leading-relaxed text-[var(--mute)]">Weather is long-term monthly averages, rounded. Fares and costs are rough ranges we have not verified against official tariffs; app cab prices change with demand. Festival dates follow the lunar calendar and move each year.</p>
    </div>
  );
}

function Section({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <motion.section id={`g-${id}`} className="scroll-mt-24 pt-8" initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="font-display mt-1.5 text-[32px] leading-[1.02]">{title}</h2>
      {children}
    </motion.section>
  );
}

function Areas({ city, areas, onArea }: { city: City; areas: Area[]; onArea: (id: string) => void }) {
  return (
    <Section id="areas" eyebrow="Neighbourhoods" title={`Where to spend time in ${city.name}`}>
      <div className="mt-4 grid gap-3">
        {areas.map((a, i) => {
          const c = AREA_COLORS[i % AREA_COLORS.length];
          const n = a.places.filter((id) => city.places.some((p) => p.id === id)).length;
          return (
            <button key={a.id} onClick={() => onArea(a.id)} className="group relative overflow-hidden rounded-[22px] bg-[var(--card)] p-4 pl-5 text-left ring-1 ring-[var(--line)] transition-[box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_32px_-18px_rgba(12,58,66,.45)]">
              <span className="absolute inset-y-0 left-0 w-1.5" style={{ background: c }} />
              <span className="flex items-baseline justify-between gap-3">
                <span className="text-[17px] leading-snug font-semibold text-[var(--ink)] group-hover:text-[var(--accent)]">{a.name}</span>
                <span className="num shrink-0 text-[12.5px] font-medium" style={{ color: c === "#e8a317" ? "#8a5a00" : c }}>{n} {n === 1 ? "place" : "places"} →</span>
              </span>
              <span className="mt-1 block text-[14.5px] leading-snug text-[var(--ink2)]">{a.vibe}</span>
              <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[var(--paper2)] px-2.5 py-1 text-[12.5px] font-medium text-[var(--ink2)]">Best: {a.best.charAt(0).toLowerCase() + a.best.slice(1)}</span>
            </button>
          );
        })}
      </div>
    </Section>
  );
}

/** One neighbourhood: its places, framed on the map. */
export function AreaDetail({ city, area, index, onBack, onPlace }: { city: City; area: Area; index: number; onBack: () => void; onPlace: (id: string) => void }) {
  const c = AREA_COLORS[index % AREA_COLORS.length];
  const places = area.places.map((id) => city.places.find((p) => p.id === id)).filter((p) => !!p);
  return (
    <motion.div initial={{ x: 40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -40, opacity: 0 }} transition={{ type: "spring", stiffness: 260, damping: 26 }}>
      <button onClick={onBack} className="eyebrow min-h-11 transition-colors hover:!text-[var(--ink)]">← City guide</button>
      <div className="mt-2 rounded-[24px] p-5 text-white" style={{ background: `linear-gradient(135deg, ${c}, color-mix(in srgb, ${c} 60%, #14171c))` }}>
        <p className="text-[11.5px] font-semibold tracking-[.14em] uppercase text-white/85">Neighbourhood · {city.name}</p>
        <h2 className="font-display mt-2 text-[36px] leading-[1.02]">{area.name}</h2>
        <p className="mt-3 text-[15px] leading-snug text-white/95">{area.vibe}</p>
        <p className="mt-3 inline-flex rounded-full bg-black/20 px-3 py-1.5 text-[13px] font-medium">Best: {area.best.charAt(0).toLowerCase() + area.best.slice(1)}</p>
      </div>
      <h3 className="eyebrow mt-6">Top spots here</h3>
      <div className="mt-3 grid gap-3">{places.map((p) => <PlaceCard key={p.id} place={p} onOpen={onPlace} variant="row" />)}</div>
    </motion.div>
  );
}

function WhenToGo({ guide }: { guide: Guide }) {
  const cl = guide.climate!;
  const now = new Date().getMonth();
  const [m, setM] = useState(now);
  const maxRain = Math.max(...cl.rain, 1);
  const tone = (i: number) => (cl.best.includes(i) ? { bar: "#2bb0a8", label: "Great time to go", ink: "#0c6e6b" } : cl.avoid.includes(i) ? { bar: "#f06a4a", label: "Best avoided", ink: "#b4321a" } : { bar: "#f2b33d", label: "Fine to go", ink: "#8a5a00" });
  const fests = guide.festivals ?? [];
  const t = tone(m);
  return (
    <Section id="when" eyebrow="Best time to visit" title="Weather and festivals by month">
      <p className="mt-2 text-[15px] leading-snug text-[var(--ink2)]">{cl.note}</p>
      <div className="mt-4 rounded-[22px] bg-[var(--card)] p-4 ring-1 ring-[var(--line)]">
        <div className="grid grid-cols-12 items-end gap-1" role="radiogroup" aria-label="Month">
          {MONTHS.map((name, i) => {
            const h = 22 + ((cl.hi[i] - 15) / 30) * 78;
            const tn = tone(i);
            const fest = fests.some((f) => f.months.includes(i) && f.months.length < 12);
            return (
              <button key={name} role="radio" aria-checked={m === i} aria-label={`${name}: ${cl.hi[i]}°, ${tn.label}`} onClick={() => setM(i)} className="group flex h-[150px] flex-col items-center justify-end gap-1">
                <span className="num text-[10.5px] font-semibold text-[var(--ink2)]">{cl.hi[i]}°</span>
                <motion.span initial={{ height: 0 }} whileInView={{ height: h }} viewport={{ once: true }} transition={{ duration: 0.7, delay: i * 0.03, ease: [0.2, 0.8, 0.2, 1] }}
                  className={`relative w-full rounded-t-[8px] rounded-b-[3px] transition-[filter,outline] ${m === i ? "outline-2 outline-offset-2 outline-[var(--ink)]" : "group-hover:brightness-95"}`} style={{ background: tn.bar }}>
                  {fest && <span className="absolute top-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-white" />}
                </motion.span>
                <span className="h-1.5 w-full rounded-full bg-[#3fa9e6]" style={{ opacity: 0.15 + 0.85 * (cl.rain[i] / maxRain) }} title={`${cl.rain[i]} mm rain`} />
                <span className={`text-[10.5px] ${m === i ? "font-bold text-[var(--ink)]" : "text-[var(--mute)]"} ${i === now ? "underline decoration-2 underline-offset-2" : ""}`}>{name.slice(0, 1)}</span>
              </button>
            );
          })}
        </div>
        <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2 border-t border-[var(--line)] pt-3">
          <p className="font-display text-[24px] leading-none">{MONTHS[m]}{m === now ? <span className="font-sans text-[12px] text-[var(--mute)]"> · this month</span> : null}</p>
          <p className="text-[13px] font-semibold" style={{ color: t.ink }}>{t.label}</p>
        </div>
        <p className="num mt-1.5 text-[14px] text-[var(--ink2)]">Highs around {cl.hi[m]}°C, lows {cl.lo[m]}°C · {cl.rain[m] < 10 ? "almost no rain" : `about ${cl.rain[m]} mm of rain`}</p>
        <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-[var(--mute)]">
          <Key c="#2bb0a8" t="Great" /><Key c="#f2b33d" t="Fine" /><Key c="#f06a4a" t="Avoid" /><span className="inline-flex items-center gap-1.5"><span className="h-1.5 w-3 rounded-full bg-[#3fa9e6]" />Rain</span><span className="inline-flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-[var(--ink2)]" />Festival</span>
        </p>
      </div>
      {fests.length > 0 && (
        <ul className="mt-4 grid gap-2.5">
          {fests.map((f) => {
            const on = f.months.includes(m);
            return (
              <li key={f.name} className={`rounded-[18px] p-3.5 ring-1 transition-colors ${on ? "bg-[#fff1f4] ring-[#f3a6bd]" : "bg-[var(--card)] ring-[var(--line)]"}`}>
                <p className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <span className="text-[15.5px] font-semibold text-[var(--ink)]">{f.name}</span>
                  <span className={`text-[12.5px] font-medium ${on ? "text-[#a61e4d]" : "text-[var(--mute)]"}`}>{f.when}</span>
                </p>
                <p className="mt-1 text-[14px] leading-snug text-[var(--ink2)]">{f.blurb}</p>
              </li>
            );
          })}
        </ul>
      )}
    </Section>
  );
}

const Key = ({ c, t }: { c: string; t: string }) => <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-[3px]" style={{ background: c }} />{t}</span>;

function Getting({ guide }: { guide: Guide }) {
  const g = guide.getting!;
  return (
    <Section id="getting" eyebrow="Getting around" title="Arriving and moving around">
      <div className="mt-4 grid gap-3">
        {g.arrive.map((a) => (
          <div key={a.from} className="rounded-[20px] bg-[var(--card)] p-4 ring-1 ring-[var(--line)]">
            <p className="text-[15.5px] font-semibold text-[var(--ink)]">{a.from}</p>
            <p className="text-[13px] text-[var(--mute)]">{a.distance}</p>
            <ul className="mt-2.5 divide-y divide-[var(--line)] border-t border-[var(--line)]">
              {a.options.map((o) => (
                <li key={o.how} className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-3 py-2.5 text-[14px]">
                  <span className="text-[var(--ink2)]">{o.how}<span className="block text-[12.5px] text-[var(--mute)]">{o.time}</span></span>
                  <span className="num self-center font-semibold whitespace-nowrap text-[var(--ink)]">{o.fare}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <h3 className="eyebrow mt-6">In town</h3>
      <ul className="mt-2 divide-y divide-[var(--line)] border-y border-[var(--line)]">
        {g.local.map((l) => (
          <li key={l.mode} className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-3 py-3 text-[14.5px]">
            <span className="font-medium text-[var(--ink)]">{l.mode}{l.note && <span className="block text-[13px] font-normal text-[var(--mute)]">{l.note}</span>}</span>
            <span className="num self-start font-semibold whitespace-nowrap">{l.fare}</span>
          </li>
        ))}
      </ul>
      {g.tips.length > 0 && (
        <div className="mt-4 rounded-[18px] bg-[#fff7e2] p-4 ring-1 ring-[#f3d99a]">
          <p className="text-[12px] font-semibold tracking-[.12em] text-[#7a4b00] uppercase">Good to know</p>
          <ul className="mt-1.5 space-y-1.5 text-[14px] leading-snug text-[var(--ink2)]">{g.tips.map((t) => <li key={t} className="flex gap-2"><span aria-hidden className="text-[#c98208]">•</span>{t}</li>)}</ul>
        </div>
      )}
    </Section>
  );
}

const STYLES = [
  { label: "Backpacker", hint: "Hostels, street food, buses and autos" },
  { label: "Comfort", hint: "3-star hotel, cafes and app cabs" },
  { label: "Luxury", hint: "Heritage hotel, fine dining, private car" },
] as const;

/** Rough spend per person per day for a travel style, and for the whole trip. */
function CostEstimator({ city, guide }: { city: City; guide: Guide }) {
  const c = guide.costs!;
  const [s, setS] = useState<0 | 1 | 2>(1);
  const [days, setDays] = useState(2);
  // Tickets: the top sights' Indian-adult prices, spread over about three sights a day; luxury adds a guide
  const sights = city.places.filter((p) => p.kind === "sight" && !p.dayTrip && p.cost != null).sort((a, b) => (b.priority ?? 3) - (a.priority ?? 3)).slice(0, 6);
  const perDay = sights.reduce((a, p) => a + (p.cost ?? 0), 0) / Math.max(1, Math.ceil(sights.length / 3));
  const tickets = Math.round(perDay / 10) * 10 + (s === 2 ? 1500 : 0);
  const rows = [
    { k: "Stay", v: c.stay[s], color: "#7a6fd0", note: "per person, two sharing" },
    { k: "Food", v: c.food[s], color: "#f06a4a" },
    { k: "Getting around", v: c.transport[s], color: "#2bb0a8" },
    { k: s === 2 ? "Tickets and a guide" : "Tickets", v: tickets, color: "#f2b33d" },
  ];
  const day = rows.reduce((a, r) => a + r.v, 0);
  return (
    <Section id="costs" eyebrow="Daily cost estimator" title="What a day here costs">
      <div className="mt-4 rounded-[22px] bg-[var(--card)] p-4 ring-1 ring-[var(--line)]">
        <div role="radiogroup" aria-label="Travel style" className="grid grid-cols-3 gap-1 rounded-2xl bg-[var(--paper2)] p-1">
          {STYLES.map((st, i) => (
            <button key={st.label} role="radio" aria-checked={s === i} onClick={() => setS(i as 0 | 1 | 2)} className={`relative min-h-11 rounded-xl text-[13.5px] font-semibold transition-colors ${s === i ? "text-white" : "text-[var(--ink2)] hover:text-[var(--ink)]"}`}>
              {s === i && <motion.span layoutId={`style-${city.id}`} className="absolute inset-0 rounded-xl bg-[var(--ink)]" transition={{ type: "spring", stiffness: 500, damping: 40 }} />}
              <span className="relative">{st.label}</span>
            </button>
          ))}
        </div>
        <p className="mt-2 text-center text-[12.5px] text-[var(--mute)]">{STYLES[s].hint}</p>

        <div className="mt-4 flex items-end justify-between gap-3">
          <div>
            <p className="eyebrow">Per person, per day</p>
            <motion.p key={`${s}-${day}`} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="font-display num mt-1 text-[46px] leading-none">{inr(day)}</motion.p>
          </div>
          <div className="text-right">
            <p className="eyebrow">Days</p>
            <div className="mt-1 flex items-center gap-1">
              <button aria-label="Fewer days" onClick={() => setDays(Math.max(1, days - 1))} className="grid h-9 w-9 place-items-center rounded-full ring-1 ring-[var(--line2)] hover:bg-[var(--paper2)]">−</button>
              <span className="num w-7 text-center text-[18px] font-semibold">{days}</span>
              <button aria-label="More days" onClick={() => setDays(Math.min(10, days + 1))} className="grid h-9 w-9 place-items-center rounded-full ring-1 ring-[var(--line2)] hover:bg-[var(--paper2)]">+</button>
            </div>
          </div>
        </div>

        <div className="mt-4 flex h-3 overflow-hidden rounded-full bg-[var(--paper2)]">
          {rows.map((r) => <motion.span key={r.k} animate={{ width: `${(r.v / day) * 100}%` }} transition={{ type: "spring", stiffness: 200, damping: 30 }} style={{ background: r.color }} />)}
        </div>
        <ul className="mt-3 space-y-2 text-[14px]">
          {rows.map((r) => (
            <li key={r.k} className="flex items-baseline gap-2">
              <span className="h-2.5 w-2.5 shrink-0 translate-y-[1px] rounded-[3px]" style={{ background: r.color }} />
              <span className="text-[var(--ink2)]">{r.k}{r.note && <span className="text-[12.5px] text-[var(--mute)]"> · {r.note}</span>}</span>
              <span className="num ml-auto font-semibold">{inr(r.v)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex items-baseline justify-between rounded-[16px] bg-[var(--night)] px-4 py-3 text-white">
          <span className="text-[14px] text-white/80">{days} {days === 1 ? "day" : "days"} in {city.name}</span>
          <span className="font-display num text-[28px] leading-none">{inr(day * days)}</span>
        </div>
      </div>
      <p className="mt-2 text-[12.5px] leading-relaxed text-[var(--mute)]">A rough guide for Indian travellers, not including getting to {city.name}. Ticket prices use Indian adult rates for the top sights; foreign visitors pay more at most monuments.</p>
    </Section>
  );
}
