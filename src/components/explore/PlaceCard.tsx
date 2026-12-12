"use client";

import { useContext } from "react";
import type { Place } from "@/data/types";
import Heart, { CityIdContext } from "../saved/Heart";
import Thumb from "./Thumb";
import { groupOf, KIND, priceText } from "./kinds";

interface Props {
  place: Place;
  onOpen: (id: string) => void;
  onHover?: (id: string | null) => void;
  /** "grid": photo on top (desktop list). "row": photo at the side (phone list and swipe row). */
  variant?: "grid" | "row";
  selected?: boolean;
}

/** A place in the list: photo, kind, name, area, price, and the dishes to order when the menu is known. */
export default function PlaceCard(props: Props) {
  const city = useContext(CityIdContext);
  if (!city) return <Card {...props} />;
  return (
    <div className="relative h-full">
      <Card {...props} hearted />
      <Heart city={city} place={props.place.id} name={props.place.name} size="sm" className={`absolute z-[1] ${props.variant === "row" ? "top-2 right-2" : "top-2.5 right-2.5"}`} />
    </div>
  );
}

function Card({ place: p, onOpen, onHover, variant = "grid", selected, hearted }: Props & { hearted?: boolean }) {
  const k = KIND[groupOf(p)];
  const top = (p.priority ?? 0) >= 5;
  const label = p.kind === "sight" ? p.label ?? "Sight" : k.label;
  const per = p.kind === "sight" ? "per adult" : "per person";
  if (variant === "row") {
    return (
      <button onClick={() => onOpen(p.id)}
        style={{ background: k.tint }} className={`group flex h-full w-full gap-3 rounded-[20px] p-2 text-left ring-1 transition-shadow ${selected ? "ring-2 ring-[var(--ink)]" : "ring-[var(--line)]"}`}>
        <Thumb place={p} width={240} showDish={false} className="h-[96px] w-[96px] shrink-0 rounded-[14px]" />
        <span className="flex min-w-0 flex-1 flex-col py-1 pr-1">
          <span className={`flex items-center gap-1.5 text-[11.5px] font-semibold ${hearted ? "pr-8" : ""}`} style={{ color: k.text }}>{label}{top && <span className="text-[var(--ink)]">· ★ Top pick</span>}</span>
          <span className={`mt-0.5 line-clamp-2 text-[15px] leading-snug font-semibold text-[var(--ink)] ${hearted ? "pr-6" : ""}`}>{p.name}</span>
          <span className="truncate text-[12.5px] text-[var(--mute)]">{p.area}</span>
          <span className="mt-auto flex items-baseline gap-1 pt-1">
            <span className="num text-[14px] font-semibold text-[var(--ink)]">{priceText(p)}</span>
            {p.cost ? <span className="text-[12px] text-[var(--mute)]">{per}</span> : null}
            {p.menu?.[0] && <span className="ml-auto truncate text-[12px] text-[var(--ink2)]">Try: {p.menu[0].name}</span>}
            {!p.menu?.[0] && !p.verified && p.cost != null && p.cost > 0 && <span className="ml-auto text-[11.5px] font-medium text-[#7a4b00]">unverified</span>}
          </span>
        </span>
      </button>
    );
  }
  return (
    <button
      onClick={() => onOpen(p.id)}
      onPointerEnter={() => onHover?.(p.id)}
      onPointerLeave={() => onHover?.(null)}
      onFocus={() => onHover?.(p.id)}
      onBlur={() => onHover?.(null)}
      style={{ background: k.tint }} className={`group flex w-full flex-col overflow-hidden rounded-[22px] text-left ring-1 transition-[box-shadow,transform] duration-300 ease-[cubic-bezier(.2,.8,.2,1)] hover:-translate-y-0.5 hover:shadow-[0_16px_32px_-18px_rgba(12,58,66,.45)] ${selected ? "ring-2 ring-[var(--ink)]" : "ring-[var(--line)]"}`}
    >
      <div className="relative">
        <Thumb place={p} className="aspect-[4/3]" />
        <div className="absolute inset-x-2.5 top-2.5 flex items-start justify-between gap-2">
          <span className="rounded-full bg-white/95 px-2.5 py-1 text-[11.5px] font-semibold shadow-sm" style={{ color: k.text }}>{label}</span>
          {top && <span className={`rounded-full bg-[var(--ink)] ${hearted ? "mr-10" : ""} px-2.5 py-1 text-[11px] font-semibold tracking-wide text-white shadow-sm`}>★ Top pick</span>}
        </div>
        <span className="num absolute right-2.5 bottom-2.5 rounded-full bg-white/95 px-2.5 py-1 text-[13px] font-semibold text-[var(--ink)] shadow-sm">
          {priceText(p)}{p.cost ? <span className="font-normal text-[var(--mute)]"> {per}</span> : null}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-3.5">
        <h3 className="line-clamp-2 text-[15.5px] leading-snug font-semibold text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">{p.name}</h3>
        <p className="mt-0.5 truncate text-[13px] text-[var(--mute)]">{p.area}</p>
        {p.menu?.length ? (
          <ul className="mt-2.5 space-y-1 border-t border-[var(--line)] pt-2.5 text-[13px]">
            <li className="text-[10.5px] font-semibold tracking-[.12em] text-[var(--mute)] uppercase">{p.menu.some((t) => t.price != null) ? "Top dishes" : "Known for"}</li>
            {p.menu.slice(0, 2).map((t) => (
              <li key={t.name} className="flex justify-between gap-2"><span className="truncate text-[var(--ink2)]">{t.name}</span><span className="num shrink-0 font-medium">{t.price == null ? "" : `₹${t.price}`}</span></li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 line-clamp-2 text-[13px] leading-snug text-[var(--ink2)]">{p.description}</p>
        )}
        {!p.verified && p.cost != null && p.cost > 0 && <p className="mt-auto pt-2 text-[11.5px] font-medium text-[#7a4b00]">Price not verified</p>}
      </div>
    </button>
  );
}
