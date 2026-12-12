"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { CITIES, getCity } from "@/data";
import type { City, Place } from "@/data/types";
import { DEFAULT_LIST, decodeEntries, deleteList, encodeEntries, importList, renameList, useSaved } from "@/lib/saved";
import { cityLook } from "@/lib/look";
import { groupOf, KIND, priceText } from "../explore/kinds";
import Thumb from "../explore/Thumb";
import Heart, { CityIdContext } from "./Heart";
import { ShareButton, type CardData } from "../share/ShareCard";

interface Entry { city: City; place: Place }

const resolve = (list: { city: string; place: string }[]): Entry[] =>
  list.map((e) => { const city = getCity(e.city); const place = city?.places.find((p) => p.id === e.place); return city && place ? { city, place } : null; }).filter((x): x is Entry => !!x);

/** Saved places, by list and by city. Also shows a list someone shared by link. */
export default function SavedView() {
  const params = useSearchParams();
  const router = useRouter();
  const saved = useSaved();
  const [listId, setListId] = useState<string>("all");
  const cityFilter = params.get("city");
  const shared = params.get("s");
  const sharedName = params.get("name") ?? "Shared list";
  const [renaming, setRenaming] = useState(false);

  const list = saved.lists.find((l) => l.id === listId);
  const entries = useMemo(() => resolve(saved.items.filter((i) => listId === "all" || i.lists.includes(listId))), [saved, listId]);
  const byCity = useMemo(() => {
    const m = new Map<string, Entry[]>();
    for (const e of entries) if (!cityFilter || e.city.id === cityFilter) m.set(e.city.id, [...(m.get(e.city.id) ?? []), e]);
    return [...m.values()];
  }, [entries, cityFilter]);
  const sharedEntries = useMemo(() => (shared ? resolve(decodeEntries(shared)) : []), [shared]);

  const shareCard = (title: string, es: Entry[], name: string): CardData => {
    const first = es[0]?.city ?? CITIES[0];
    const look = cityLook(first);
    const cities = [...new Set(es.map((e) => e.city.name))];
    return {
      eyebrow: `Wishlist · ${cities.length > 2 ? `${cities.length} cities` : cities.join(" & ")}`,
      title,
      subtitle: `${es.length} ${es.length === 1 ? "place" : "places"} to go`,
      color: look.color,
      signature: look.signature,
      rows: es.map((e) => ({ label: e.place.name, value: priceText(e.place) })),
      path: `/saved?name=${encodeURIComponent(name)}&s=${encodeURIComponent(encodeEntries(es.map((e) => ({ city: e.city.id, place: e.place.id }))))}`,
      text: `My Shehar wishlist "${name}":`,
      file: `shehar-wishlist`,
    };
  };

  return (
    <div className="mx-auto max-w-[1180px] px-[max(5vw,20px)] pt-8 pb-24">
      {shared && (
        <section className="mb-10 rounded-[26px] bg-[#fff1d6] p-5 ring-1 ring-[#f2cf8a] md:p-7">
          <p className="eyebrow !text-[#8a5a00]">Shared with you</p>
          <h2 className="font-display mt-2 text-[38px] leading-none">{sharedName}</h2>
          <p className="mt-2 text-[15px] text-[var(--ink2)]">{sharedEntries.length} places. Save the list to keep it on this phone.</p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            <button className="btn-primary" onClick={() => { const id = importList(sharedName, sharedEntries.map((e) => ({ city: e.city.id, place: e.place.id }))); setListId(id); router.replace("/saved"); }}>Save this list</button>
          </div>
          <Grid entries={sharedEntries} />
        </section>
      )}

      {/* Lists */}
      <div className="no-scrollbar -mx-[max(5vw,20px)] flex gap-2 overflow-x-auto px-[max(5vw,20px)] pb-1">
        {[{ id: "all", name: "All saved" }, ...saved.lists].map((l) => {
          const n = l.id === "all" ? saved.items.length : saved.items.filter((i) => i.lists.includes(l.id)).length;
          return (
            <button key={l.id} className="chip shrink-0" aria-pressed={listId === l.id} onClick={() => { setListId(l.id); setRenaming(false); }}>
              {l.name} <span className="num opacity-60">{n}</span>
            </button>
          );
        })}
      </div>

      {cityFilter && getCity(cityFilter) && (
        <p className="mt-4 text-[14.5px] text-[var(--ink2)]">Showing {getCity(cityFilter)!.name} only. <Link href="/saved" className="font-semibold text-[var(--accent)] hover:underline">Show every city</Link></p>
      )}

      {list && (
        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          {renaming ? (
            <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); renameList(list.id, new FormData(e.currentTarget).get("n") as string); setRenaming(false); }}>
              <input name="n" defaultValue={list.name} autoFocus aria-label="List name" className="min-h-11 rounded-xl border border-[var(--line2)] bg-[var(--card)] px-3 text-[15px] outline-none focus:border-[var(--ink)]" />
              <button className="btn-primary !min-h-11">Rename</button>
            </form>
          ) : (
            <>
              <h2 className="font-display mr-2 text-[34px] leading-none">{list.name}</h2>
              <button className="text-[14px] font-medium text-[var(--accent)] hover:underline" onClick={() => setRenaming(true)}>Rename</button>
              {list.id !== DEFAULT_LIST.id && <button className="text-[14px] font-medium text-[var(--mute)] hover:underline" onClick={() => { deleteList(list.id); setListId("all"); }}>Delete list</button>}
            </>
          )}
        </div>
      )}

      {entries.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-2.5">
          <ShareButton className="btn-primary" label="Share this list" card={() => shareCard(list?.name ?? "My wishlist", byCity.flat(), list?.name ?? "My wishlist")} />
        </div>
      )}

      {!entries.length ? (
        <Empty />
      ) : (
        <AnimatePresence initial={false}>
          {byCity.map((es) => {
            const c = es[0].city;
            const look = cityLook(c);
            const spend = es.reduce((n, e) => n + (e.place.cost ?? 0), 0);
            return (
              <motion.section key={c.id} layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-10">
                <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[var(--line)] pb-3">
                  <div className="flex items-center gap-3">
                    <span className="h-4 w-4 rounded-full" style={{ background: look.color }} />
                    <h3 className="font-display text-[32px] leading-none">{c.name}</h3>
                    <span className="num text-[14px] text-[var(--mute)]">{es.length} saved · about ₹{spend.toLocaleString("en-IN")} in tickets and food</span>
                  </div>
                  <Link href={`/${c.id}`} className="text-[14.5px] font-semibold text-[var(--accent)] hover:underline">Open the map →</Link>
                </div>
                <CityIdContext.Provider value={c.id}><Grid entries={es} hearts /></CityIdContext.Provider>
              </motion.section>
            );
          })}
        </AnimatePresence>
      )}
    </div>
  );
}

function Grid({ entries, hearts }: { entries: Entry[]; hearts?: boolean }) {
  return (
    <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {entries.map(({ city, place: p }) => {
        const k = KIND[groupOf(p)];
        return (
          <motion.li key={city.id + p.id} layout initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} className="relative">
            <Link href={`/${city.id}?place=${p.id}`} style={{ background: k.tint }} className="flex gap-3 rounded-[20px] p-2 ring-1 ring-[var(--line)] transition-shadow hover:shadow-[0_14px_30px_-18px_rgba(12,58,66,.5)]">
              <Thumb place={p} width={240} showDish={false} className="h-[92px] w-[92px] shrink-0 rounded-[14px]" />
              <span className="flex min-w-0 flex-1 flex-col py-1 pr-9">
                <span className="text-[11.5px] font-semibold" style={{ color: k.text }}>{p.kind === "sight" ? p.label ?? "Sight" : k.label}</span>
                <span className="line-clamp-2 text-[15px] leading-snug font-semibold">{p.name}</span>
                <span className="truncate text-[12.5px] text-[var(--mute)]">{p.area}</span>
                <span className="num mt-auto text-[14px] font-semibold">{priceText(p)}</span>
              </span>
            </Link>
            {hearts && <Heart city={city.id} place={p.id} name={p.name} size="sm" className="absolute top-2 right-2" />}
          </motion.li>
        );
      })}
    </ul>
  );
}

function Empty() {
  return (
    <div className="mt-12 grid place-items-center rounded-[28px] border-2 border-dashed border-[var(--line2)] px-6 py-16 text-center">
      <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 260, damping: 14 }}
        className="grid h-20 w-20 place-items-center rounded-full bg-[#ffe3ea]">
        <svg viewBox="0 0 24 24" className="h-10 w-10" aria-hidden><path d="M12 20.6s-7.6-4.6-9.4-9.6C1.4 7.6 3.6 4.4 7 4.4c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 3.4 0 5.6 3.2 4.4 6.6-1.8 5-9.4 9.6-9.4 9.6z" fill="#ff3d6e" /></svg>
      </motion.div>
      <h2 className="font-display mt-5 text-[34px] leading-none">Nothing saved yet</h2>
      <p className="mt-3 max-w-[40ch] text-[16px] leading-relaxed text-[var(--ink2)]">Tap the heart on any sight, stall or cafe. Saved places get a heart on the map too, so you can spot them at a glance.</p>
      <Link href="/#cities" className="btn-primary mt-6">Pick a city</Link>
    </div>
  );
}
