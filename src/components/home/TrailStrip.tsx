import Link from "next/link";
import type { HomeTrail } from "@/lib/home";
import { TRAIL_STYLE } from "@/lib/trails";

/** A swipeable strip of walks from different cities, each opening on its route on the city map. */
export default function TrailStrip({ trails, total }: { trails: HomeTrail[]; total: number }) {
  return (
    <section id="trails" className="mx-auto max-w-[1280px] scroll-mt-6 px-[max(5vw,20px)] pt-[clamp(64px,9vw,120px)]">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--line)] pb-6">
        <div>
          <p className="eyebrow">06 · Trails</p>
          <h2 className="font-display mt-3 max-w-[18ch] text-[clamp(38px,5vw,64px)] leading-[0.98] tracking-[-0.025em]">Walks drawn on the map, stop by stop</h2>
          <p className="mt-3 max-w-[48ch] text-[16.5px] leading-[1.6] text-[var(--ink2)]">Food crawls, heritage loops, sunset spots and nature walks. {total} of them, each with what to eat or see at every stop.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(TRAIL_STYLE) as (keyof typeof TRAIL_STYLE)[]).map((k) => (
            <span key={k} className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[13px] font-semibold" style={{ background: TRAIL_STYLE[k].tint, color: TRAIL_STYLE[k].ink }}>
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: TRAIL_STYLE[k].from }} />{TRAIL_STYLE[k].label}
            </span>
          ))}
        </div>
      </div>
      <ul className="no-scrollbar -mx-[max(5vw,20px)] mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-[max(5vw,20px)] px-[max(5vw,20px)] pt-2 pb-6">
        {trails.map((t) => {
          const k = TRAIL_STYLE[t.kind];
          const shown = t.stops.slice(0, 4);
          return (
            <li key={t.key} className="w-[min(82vw,340px)] flex-none snap-start">
              <Link href={`/${t.city.id}?tab=trails&trail=${t.id}`}
                className="group flex h-full flex-col overflow-hidden rounded-[22px] bg-white ring-1 ring-[var(--line)] shadow-[0_18px_40px_-28px_rgba(12,58,66,.55)] transition-transform duration-500 hover:-translate-y-1">
                <div className="relative h-[132px] overflow-hidden p-5 text-white" style={{ background: `linear-gradient(135deg, ${k.from}, ${k.to})` }}>
                  {/* The route as a dotted line with a pin at each end */}
                  <svg viewBox="0 0 300 120" aria-hidden className="absolute inset-x-0 bottom-0 h-[70%] w-full opacity-45 transition-transform duration-700 group-hover:scale-105">
                    <path d="M20 100 C70 60 110 110 160 80 S250 60 285 50" fill="none" stroke="#fff" strokeWidth="4" strokeDasharray="2 9" strokeLinecap="round" />
                    <circle cx="20" cy="100" r="7" fill="#fff" /><circle cx="160" cy="80" r="5" fill="#fff" /><circle cx="285" cy="50" r="7" fill="#fff" />
                  </svg>
                  <div className="relative flex items-center justify-between gap-2">
                    <span className="rounded-full bg-white/95 px-3 py-1 text-[12.5px] font-semibold" style={{ color: k.ink }}>{k.label}</span>
                    <span className="rounded-full bg-black/25 px-3 py-1 text-[12.5px] font-semibold">{t.city.name}</span>
                  </div>
                  <p className="num relative mt-9 inline-block rounded-full bg-black/25 px-3 py-1 text-[13px] font-semibold text-white">{t.stops.length} stops · {t.when}</p>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-[27px] leading-[1.04]">{t.title}</h3>
                  <p className="mt-2 line-clamp-2 text-[14.5px] leading-[1.55] text-[var(--ink2)]">{t.blurb}</p>
                  <ol className="mt-4 space-y-1.5 border-l-2 pl-4" style={{ borderColor: k.from }}>
                    {shown.map((s, n) => <li key={n} className="truncate text-[14px] text-[var(--ink2)]"><span className="num mr-2 font-semibold" style={{ color: k.ink }}>{n + 1}</span>{s}</li>)}
                    {t.stops.length > shown.length && <li className="text-[13px] text-[var(--mute)]">and {t.stops.length - shown.length} more</li>}
                  </ol>
                  <span className="mt-auto flex items-center gap-2 pt-5 text-[14px] font-semibold">
                    Walk it on the map
                    <span aria-hidden className="grid h-8 w-8 place-items-center rounded-full text-white transition-transform duration-300 group-hover:translate-x-1" style={{ background: k.to }}>→</span>
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
