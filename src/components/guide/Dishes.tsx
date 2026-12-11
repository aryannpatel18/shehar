"use client";

import { motion } from "framer-motion";
import type { City } from "@/data/types";
import type { Dish } from "@/data/guides";
import PlaceCard from "../explore/PlaceCard";

/** Bright card colours, cycled through the dishes so a row reads like a menu board. */
const SWATCH = [
  { bg: "#ffe3d6", ink: "#9c2a12", dot: "#f06a4a" },
  { bg: "#fff1c7", ink: "#7a4b00", dot: "#f2b33d" },
  { bg: "#dff5ef", ink: "#0c6e6b", dot: "#2bb0a8" },
  { bg: "#ffe0ea", ink: "#a61e4d", dot: "#e64980" },
  { bg: "#e7e5ff", ink: "#3a2fb8", dot: "#7a6fd0" },
  { bg: "#e4f4d6", ink: "#2f6b14", dot: "#69b33b" },
];
export const swatch = (i: number) => SWATCH[i % SWATCH.length];

/** Indian food label: a green square for vegetarian, a brown one with a triangle for non-vegetarian. */
export function VegMark({ veg, size = 14 }: { veg: boolean; size?: number }) {
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} role="img" aria-label={veg ? "Vegetarian" : "Non-vegetarian"} className="shrink-0">
      <rect x="1" y="1" width="14" height="14" rx="2" fill="#fff" stroke={veg ? "#1a8a3a" : "#8a3a1a"} strokeWidth="1.6" />
      {veg ? <circle cx="8" cy="8" r="3.6" fill="#1a8a3a" /> : <path d="M8 4.2 12 11.4H4z" fill="#8a3a1a" />}
    </svg>
  );
}

/** A swipeable row of the dishes a city is known for. */
export function DishRow({ dishes, onOpen, wide }: { dishes: Dish[]; onOpen: (id: string) => void; wide: boolean }) {
  return (
    <section className="mt-5 first:mt-2" aria-label="Dishes to try">
      <div className="flex items-baseline justify-between px-6">
        <h2 className="font-display text-[26px] leading-none">Dishes to try <span className="num font-sans text-[13px] text-[var(--mute)]">{dishes.length}</span></h2>
        <span className="text-[13px] text-[var(--mute)]">and where to eat them</span>
      </div>
      <div className="no-scrollbar mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-6 px-6 pb-3">
        {dishes.map((d, i) => <DishCard key={d.id} dish={d} i={i} onOpen={onOpen} className={wide ? "w-[38%]" : "w-[58vw] max-w-[230px]"} />)}
      </div>
    </section>
  );
}

function DishCard({ dish: d, i, onOpen, className }: { dish: Dish; i: number; onOpen: (id: string) => void; className: string }) {
  const s = swatch(i);
  return (
    <button onClick={() => onOpen(d.id)} style={{ background: s.bg }}
      className={`group relative flex h-[164px] shrink-0 snap-start flex-col overflow-hidden rounded-[22px] p-4 text-left ring-1 ring-black/5 transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_30px_-18px_rgba(12,58,66,.5)] ${className}`}>
      <Plate color={s.dot} className="absolute -right-7 -bottom-7 h-[110px] w-[110px] transition-transform duration-500 group-hover:rotate-[24deg]" />
      <span className="flex items-center gap-1.5 text-[11.5px] font-semibold" style={{ color: s.ink }}><VegMark veg={d.veg} size={13} />{d.when ?? (d.veg ? "Veg" : "Non-veg")}</span>
      <span className="font-display relative mt-2 text-[25px] leading-[1.02] text-[var(--ink)]">{d.name}</span>
      <span className="relative mt-auto">
        <span className="num block text-[14px] font-semibold text-[var(--ink)]">{d.price}</span>
        <span className="text-[12.5px] font-medium" style={{ color: s.ink }}>{d.places.length ? `${d.places.length} ${d.places.length === 1 ? "place" : "places"} on the map` : "Ask around locally"}</span>
      </span>
    </button>
  );
}

/** A dish: what it is, roughly what it costs and the places on the map that serve it. */
export function DishDetail({ city, dish, index, onBack, onPlace }: { city: City; dish: Dish; index: number; onBack: () => void; onPlace: (id: string) => void }) {
  const s = swatch(index);
  const places = dish.places.map((id) => city.places.find((p) => p.id === id)).filter((p) => !!p);
  return (
    <motion.div initial={{ x: 40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -40, opacity: 0 }} transition={{ type: "spring", stiffness: 260, damping: 26 }}>
      <button onClick={onBack} className="eyebrow min-h-11 transition-colors hover:!text-[var(--ink)]">← All places</button>
      <div className="relative mt-2 overflow-hidden rounded-[24px] p-5" style={{ background: s.bg }}>
        <Plate color={s.dot} className="absolute -right-10 -bottom-12 h-[200px] w-[200px]" />
        <p className="relative flex items-center gap-2 text-[11.5px] font-semibold tracking-[.12em] uppercase" style={{ color: s.ink }}><VegMark veg={dish.veg} />Dish guide · {city.name}</p>
        <h2 className="font-display relative mt-2 text-[42px] leading-[1] tracking-[-0.02em]">{dish.name}</h2>
        {dish.local && <p className="relative mt-1 text-[15px] text-[var(--ink2)] italic">{dish.local}</p>}
        <p className="relative mt-3 max-w-[40ch] text-[15.5px] leading-snug text-[var(--ink2)]">{dish.blurb}</p>
        <p className="relative mt-4 flex flex-wrap gap-2 text-[13.5px]">
          <span className="num rounded-full bg-white/80 px-3 py-1.5 font-semibold">{dish.price}</span>
          {dish.when && <span className="rounded-full bg-white/80 px-3 py-1.5 font-medium">Best: {dish.when.toLowerCase()}</span>}
        </p>
      </div>
      <h3 className="eyebrow mt-6">{places.length ? "Where to eat it" : "Where to eat it"}</h3>
      {places.length ? (
        <div className="mt-3 grid gap-3">
          {places.map((p) => <PlaceCard key={p.id} place={p} onOpen={onPlace} variant="row" />)}
        </div>
      ) : <p className="mt-2 text-[15px] text-[var(--ink2)]">We have not pinned a shop for this one yet. Most local sweet and snack shops sell it.</p>}
      <p className="mt-5 text-[12.5px] leading-relaxed text-[var(--mute)]">Plate prices are typical ranges from food guides and shop menus. They change often, so treat them as a guide.</p>
    </motion.div>
  );
}

/** A simple plate drawn in the card colour: rings, not a stock photo. */
export function Plate({ color, className }: { color: string; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <circle cx="50" cy="50" r="48" fill={color} opacity=".22" />
      <circle cx="50" cy="50" r="36" fill="#fff" opacity=".7" />
      <circle cx="50" cy="50" r="26" fill={color} opacity=".35" />
      {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={50 + 15 * Math.cos(i * 0.7)} cy={50 + 15 * Math.sin(i * 1.3)} r={3 + (i % 3)} fill={color} opacity=".7" />)}
    </svg>
  );
}
