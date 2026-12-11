"use client";

import Link from "next/link";
import type { HomeDish } from "@/lib/home";
import { Plate, swatch, VegMark } from "@/components/guide/Dishes";

/**
 * "Dishes of India": two rows of signature dishes drifting past in opposite directions, like a menu board.
 * Hovering or focusing a card pauses its row; with reduced motion the rows simply scroll.
 */
export default function DishCarousel({ dishes }: { dishes: HomeDish[] }) {
  const half = Math.ceil(dishes.length / 2);
  const rows = [dishes.slice(0, half), dishes.slice(half)];
  return (
    <section id="dishes" className="relative isolate scroll-mt-6 overflow-hidden bg-[#fff4ea] pt-[clamp(64px,9vw,120px)] pb-[clamp(56px,8vw,96px)]">
      <div className="mx-auto max-w-[1280px] px-[max(5vw,20px)]">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#f0d9c4] pb-6">
          <div>
            <p className="eyebrow !text-[var(--accent)]">07 · Dishes of India</p>
            <h2 className="font-display mt-3 max-w-[16ch] text-[clamp(38px,5vw,64px)] leading-[0.98] tracking-[-0.025em]">One plate every city is <em className="text-[var(--accent)]">famous</em> for</h2>
            <p className="mt-3 max-w-[48ch] text-[16.5px] leading-[1.6] text-[var(--ink2)]">What it is, what a plate costs and the stall to eat it at. Tap a dish to see where it’s served on the map.</p>
          </div>
        </div>
      </div>
      <div className="mt-8 space-y-4">
        {rows.map((row, r) => (
          <div key={r} className="marquee no-scrollbar overflow-x-auto motion-safe:overflow-hidden">
            <ul className={`marquee-track flex w-max gap-4 pr-4 ${r ? "marquee-rev" : ""}`} style={{ ["--dur" as string]: `${row.length * 7}s` }}>
              {[...row, ...row].map((d, n) => {
                const s = swatch(n % row.length + r * 3);
                const dupe = n >= row.length;
                return (
                  <li key={`${d.key}-${n}`} aria-hidden={dupe || undefined} className="w-[270px] flex-none sm:w-[300px]">
                    <Link href={`/${d.city.id}?dish=${d.id}`} tabIndex={dupe ? -1 : undefined} style={{ background: s.bg }}
                      className="group relative flex h-[200px] flex-col overflow-hidden rounded-[24px] p-5 ring-1 ring-black/5 transition-transform duration-300 hover:-translate-y-1">
                      <Plate color={s.dot} className="absolute -right-8 -bottom-8 h-[130px] w-[130px] transition-transform duration-700 group-hover:rotate-[30deg]" />
                      <span className="flex items-center justify-between gap-2 text-[12.5px] font-semibold" style={{ color: s.ink }}>
                        <span className="flex items-center gap-1.5"><VegMark veg={d.veg} size={14} />{d.city.name}</span>
                        <span className="num rounded-full bg-white/90 px-2.5 py-1 text-[var(--ink)]">{d.price}</span>
                      </span>
                      <span className="font-display mt-3 line-clamp-2 pr-10 text-[28px] leading-[1.02] text-[var(--ink)]">{d.name}</span>
                      {d.local && d.local !== d.name && <span className="mt-0.5 truncate text-[13px] italic" style={{ color: s.ink }}>{d.local}</span>}
                      <span className="mt-auto max-w-[75%] truncate text-[13.5px] text-[var(--ink2)]">{d.at ? `Try it at ${d.at}` : "See where to eat it"}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
