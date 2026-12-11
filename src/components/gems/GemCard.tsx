import Link from "next/link";
import { priceText } from "@/components/explore/kinds";
import type { Gem } from "@/lib/gems";
import GemPhoto from "./GemPhoto";

/** A gem as a photo card: city, what it is, why it's worth it, and a link to its pin on the city map. */
export default function GemCard({ gem, size = "grid" }: { gem: Gem; size?: "grid" | "rail" }) {
  const p = gem.place;
  const label = p.kind === "food" ? (p.style === "cafe" ? "Cafe" : "Street food") : p.label && p.label !== "Hidden gem" ? p.label : "Hidden gem";
  return (
    <Link href={`/${gem.city.id}?place=${p.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-[22px] bg-[var(--card)] ring-1 ring-[var(--line)] shadow-[0_18px_40px_-28px_rgba(12,58,66,.5)] transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(.2,.8,.2,1)] hover:-translate-y-1 hover:shadow-[0_30px_50px_-26px_rgba(12,58,66,.6)]">
      <div className="relative overflow-hidden">
        <GemPhoto gem={gem} width={size === "rail" ? 500 : 640} className={`${size === "rail" ? "aspect-[4/3.2]" : "aspect-[4/3]"} transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-[1.04]`} />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/30 to-transparent" />
        <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 py-1 pr-3 pl-1.5 text-[12.5px] font-semibold text-[var(--ink)] shadow-sm">
            <span className="grid h-5 w-5 place-items-center rounded-full text-white" style={{ background: gem.city.color }}><Pin /></span>{gem.city.name}
          </span>
          {gem.photo && <span className="rounded-full bg-white/95 px-2.5 py-1 text-[11.5px] font-semibold text-[var(--ink)] shadow-sm">📸 Photo spot</span>}
        </div>
        {p.cost != null && <span className="num absolute bottom-3 left-3 rounded-full bg-white/95 px-2.5 py-1 text-[13px] font-semibold text-[var(--ink)] shadow-sm">{priceText(p)}</span>}
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <p className="flex items-center gap-1.5 text-[12px] font-semibold tracking-[.08em] text-[var(--accent)] uppercase"><Spark />{label}</p>
        <h3 className="font-display mt-1.5 line-clamp-2 text-[26px] leading-[1.05] text-[var(--ink)]">{p.name}</h3>
        <p className="mt-1 truncate text-[13.5px] text-[var(--mute)]">{p.area} · {gem.city.state}</p>
        <p className={`mt-3 text-[14.5px] leading-[1.55] text-[var(--ink2)] ${size === "rail" ? "line-clamp-2" : "line-clamp-3"}`}>{p.description}</p>
        <span className="mt-auto flex items-center gap-2 pt-4 text-[14px] font-semibold text-[var(--ink)]">
          See it on the map
          <span aria-hidden className="grid h-8 w-8 place-items-center rounded-full bg-[var(--paper2)] transition-colors duration-300 group-hover:bg-[var(--accent)] group-hover:text-white">→</span>
        </span>
      </div>
    </Link>
  );
}

export function Spark({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor"><path d="M12 2l2.4 7.1L22 12l-7.6 2.9L12 22l-2.4-7.1L2 12l7.6-2.9z" /></svg>;
}

function Pin() {
  return <svg viewBox="0 0 24 24" aria-hidden className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>;
}
