"use client";

import { motion } from "framer-motion";
import { useId } from "react";
import type { City } from "@/data/types";
import type { Trail } from "@/data/guides";
import { durationText, resolveTrail, TRAIL_STYLE } from "@/lib/trails";

type Resolved = ReturnType<typeof resolveTrail>;

/** The list of themed trails for a city. */
export function TrailList({ city, trails, onOpen }: { city: City; trails: Trail[]; onOpen: (id: string) => void }) {
  return (
    <div>
      <p className="text-[15px] leading-snug text-[var(--ink2)]">Hand-picked routes through {city.name}, with walking times between stops. Pick one to see it on the map.</p>
      <div className="mt-4 grid gap-3.5">
        {trails.map((t, i) => {
          const r = resolveTrail(city, t);
          const k = TRAIL_STYLE[t.kind];
          return (
            <motion.button key={t.id} onClick={() => onOpen(t.id)} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06, duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
              style={{ background: k.tint }}
              className="group relative flex w-full items-stretch gap-4 overflow-hidden rounded-[22px] p-3 text-left ring-1 ring-[var(--line)] transition-[box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_32px_-18px_rgba(12,58,66,.45)]">
              <RouteArt r={r} from={k.from} to={k.to} className="h-[104px] w-[104px] shrink-0 rounded-[16px]" />
              <span className="flex min-w-0 flex-1 flex-col py-0.5 pr-1">
                <span className="text-[11.5px] font-semibold tracking-[.08em] uppercase" style={{ color: k.ink }}>{k.label}</span>
                <span className="font-display mt-1 text-[24px] leading-[1.05] text-[var(--ink)]">{t.title}</span>
                <span className="mt-auto flex flex-wrap gap-x-3 gap-y-0.5 pt-2 text-[13px] text-[var(--ink2)]">
                  <span className="num font-semibold">{r.stops.length} stops</span>
                  <span className="num">{r.walkKm >= 0.1 ? `${r.walkKm.toFixed(1)} km on foot` : "By cab"}</span>
                  <span className="num">about {durationText(Math.round(r.total / 15) * 15)}</span>
                </span>
              </span>
              <span aria-hidden className="self-center pr-1 text-[20px] text-[var(--mute)] transition-transform group-hover:translate-x-0.5">→</span>
            </motion.button>
          );
        })}
      </div>
      <p className="mt-5 text-[12.5px] leading-relaxed text-[var(--mute)]">Walking times are estimates from the map, allowing for winding lanes. Hops over about 1.5 km are shown as an auto or cab ride.</p>
    </div>
  );
}

/** One trail: its stops as a timeline, with the walk or ride between each. */
export function TrailDetail({ city, trail, onBack, onPlace }: { city: City; trail: Trail; onBack: () => void; onPlace: (id: string) => void }) {
  const r = resolveTrail(city, trail);
  const k = TRAIL_STYLE[trail.kind];
  const walking = !r.rides;
  return (
    <motion.div initial={{ x: 40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -40, opacity: 0 }} transition={{ type: "spring", stiffness: 260, damping: 26 }}>
      <button onClick={onBack} className="eyebrow min-h-11 transition-colors hover:!text-[var(--ink)]">← All trails</button>
      <div className="relative mt-2 overflow-hidden rounded-[24px] p-5 text-white" style={{ background: `linear-gradient(135deg, ${k.from}, ${k.to})` }}>
        <RouteArt r={r} from="#ffffff" to="#ffffff" ghost className="pointer-events-none absolute -right-4 -bottom-6 h-[170px] w-[170px] opacity-35" />
        <p className="relative text-[11.5px] font-semibold tracking-[.14em] uppercase text-white/85">{k.label} · {city.name}</p>
        <h2 className="font-display relative mt-2 max-w-[15ch] text-[38px] leading-[1] tracking-[-0.02em]">{trail.title}</h2>
        <p className="relative mt-3 max-w-[42ch] text-[15px] leading-snug text-white/95">{trail.blurb}</p>
        <dl className="relative mt-4 grid grid-cols-3 gap-2 text-[13px]">
          <Stat label="Stops" value={String(r.stops.length)} />
          <Stat label="On foot" value={r.walkKm >= 0.1 ? `${r.walkKm.toFixed(1)} km` : "—"} />
          <Stat label="Takes" value={`~${durationText(Math.round(r.total / 15) * 15)}`} />
        </dl>
      </div>
      <p className="mt-4 flex items-center gap-2 text-[14px] font-medium text-[var(--ink2)]"><Clock />{trail.when}</p>

      <ol className="mt-4">
        {r.stops.map((s, i) => (
          <li key={s.key}>
            {i > 0 && <LegRow leg={r.legs[i - 1]} color={k.from} />}
            <div className="flex gap-3.5">
              <span className="num grid h-9 w-9 shrink-0 place-items-center rounded-full text-[15px] font-semibold text-white shadow-[0_6px_14px_-6px_rgba(0,0,0,.5)]" style={{ background: `linear-gradient(135deg, ${k.from}, ${k.to})` }}>{i + 1}</span>
              <div className="min-w-0 flex-1 pt-1">
                {s.place ? (
                  <button onClick={() => onPlace(s.place!.id)} className="text-left text-[16.5px] leading-snug font-semibold text-[var(--ink)] underline-offset-4 hover:text-[var(--accent)] hover:underline">{s.name}</button>
                ) : <p className="text-[16.5px] leading-snug font-semibold text-[var(--ink)]">{s.name}</p>}
                <p className="mt-1 text-[14.5px] leading-snug text-[var(--ink2)]">{s.note}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-7 flex flex-wrap gap-2.5">
        <a className="btn-primary" target="_blank" rel="noopener" href={mapsUrl(r.stops.map((s) => s.ll), walking)}>Open route in Google Maps ↗</a>
      </div>
      <p className="mt-4 text-[12.5px] leading-relaxed text-[var(--mute)]">Times are rough estimates. Check opening hours of each stop before you set out.</p>
    </motion.div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-black/15 px-3 py-2 backdrop-blur-sm">
      <dt className="text-[10.5px] font-semibold tracking-[.12em] uppercase text-white/80">{label}</dt>
      <dd className="num mt-0.5 text-[16px] font-semibold">{value}</dd>
    </div>
  );
}

function LegRow({ leg, color }: { leg: { minutes: number; km: number; mode: "walk" | "ride" }; color: string }) {
  return (
    <div className="flex items-stretch gap-3.5">
      <span className="flex w-9 shrink-0 justify-center"><span className="my-1 w-[3px] rounded-full" style={{ background: leg.mode === "walk" ? `repeating-linear-gradient(${color} 0 5px, transparent 5px 9px)` : color }} /></span>
      <p className="num flex items-center gap-1.5 py-3 text-[13px] font-medium text-[var(--mute)]">
        {leg.mode === "walk" ? <Walk /> : <Auto />}
        {leg.minutes} min {leg.mode === "walk" ? "walk" : "by auto or cab"} · {leg.km < 1 ? `${Math.round(leg.km * 1000 / 50) * 50} m` : `${leg.km.toFixed(1)} km`}
      </p>
    </div>
  );
}

/** A tiny drawing of the trail's shape: its stops, joined in order. */
function RouteArt({ r, from, to, className, ghost }: { r: Resolved; from: string; to: string; className?: string; ghost?: boolean }) {
  const pts = r.stops.map((s) => s.ll);
  const lats = pts.map((p) => p[0]), lngs = pts.map((p) => p[1]);
  const [y0, y1, x0, x1] = [Math.min(...lats), Math.max(...lats), Math.min(...lngs), Math.max(...lngs)];
  const span = Math.max(y1 - y0, x1 - x0, 1e-4);
  const xy = pts.map(([la, ln]) => [20 + ((ln - x0) / span) * 60 + (60 - ((x1 - x0) / span) * 60) / 2, 80 - ((la - y0) / span) * 60 - (60 - ((y1 - y0) / span) * 60) / 2]);
  const d = xy.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden style={ghost ? undefined : { background: `linear-gradient(150deg, ${from}, ${to})` }}>
      <defs><linearGradient id={id}><stop offset="0" stopColor={ghost ? from : "#fff"} /><stop offset="1" stopColor={ghost ? to : "#fff"} /></linearGradient></defs>
      {!ghost && <path d="M0 70 Q30 60 50 72 T100 66 V100 H0Z" fill="rgba(255,255,255,.12)" />}
      <path d={d} fill="none" stroke={`url(#${id})`} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={ghost ? "0" : "1 5.5"} />
      <path d={d} fill="none" stroke={`url(#${id})`} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" opacity=".6" />
      {xy.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i === 0 || i === xy.length - 1 ? 5 : 3.6} fill="#fff" stroke={ghost ? "none" : "rgba(0,0,0,.18)"} strokeWidth="1" />)}
    </svg>
  );
}

function mapsUrl(pts: [number, number][], walking: boolean) {
  const f = (p: [number, number]) => `${p[0]},${p[1]}`;
  const q = new URLSearchParams({ api: "1", origin: f(pts[0]), destination: f(pts[pts.length - 1]), travelmode: walking ? "walking" : "driving" });
  if (pts.length > 2) q.set("waypoints", pts.slice(1, -1).map(f).join("|"));
  return `https://www.google.com/maps/dir/?${q}`;
}

const Clock = () => <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>;
const Walk = () => <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><circle cx="13" cy="4" r="2" /><path d="M10.5 8.5 8 20h2.2l1.6-7 2.2 2.2V20h2v-6.2l-2.2-2.2.6-3 1.6 2.4H20v-2h-3l-2-3.2c-.4-.6-1-1-1.8-1-.3 0-.5 0-.8.1L7 6.6V11h2V8l1.5-.5" /></svg>;
const Auto = () => <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 16V9c0-2 1.5-4 4-4h6l4 5v6M4 16h16M3 16h1m16 0h1" /><circle cx="7" cy="17.5" r="1.8" /><circle cx="17" cy="17.5" r="1.8" /></svg>;
