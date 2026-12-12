"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { createList, isSaved, setInList, useSaved } from "@/lib/saved";
import { HeartIcon } from "./Heart";

/** "Save" button on a place page: heart it, and pick which wishlists it goes in. */
export default function SaveMenu({ city, place }: { city: string; place: string }) {
  const saved = useSaved();
  const on = isSaved(saved, city, place);
  const item = saved.items.find((i) => i.city === city && i.place === place);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);

  return (
    <div ref={box} className="relative">
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}
        className={`inline-flex min-h-12 items-center gap-2 rounded-full px-5 text-[15px] font-semibold transition-colors ${on ? "bg-[#ffe3ea] text-[#b3123f] ring-1 ring-[#ffb3c6]" : "border border-[var(--line2)] hover:border-[var(--ink)] hover:bg-[var(--card)]"}`}>
        <HeartIcon on={on} />{on ? "Saved" : "Save"}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: 6, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 6 }} transition={{ duration: 0.16 }}
            className="absolute bottom-[calc(100%+8px)] left-0 z-30 w-[280px] rounded-2xl bg-[var(--card)] p-2 shadow-[0_24px_50px_-18px_rgba(12,58,66,.5)] ring-1 ring-[var(--line)]">
            <p className="eyebrow px-3 pt-2 pb-1">Save to</p>
            <ul>
              {saved.lists.map((l) => {
                const checked = !!item?.lists.includes(l.id);
                return (
                  <li key={l.id}>
                    <label className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl px-3 text-[15px] hover:bg-[var(--paper)]">
                      <input type="checkbox" checked={checked} onChange={(e) => setInList(city, place, l.id, e.target.checked)} className="h-[18px] w-[18px] accent-[#e0245e]" />
                      <span className="flex-1 truncate">{l.name}</span>
                      <span className="num text-[12.5px] text-[var(--mute)]">{saved.items.filter((i) => i.lists.includes(l.id)).length}</span>
                    </label>
                  </li>
                );
              })}
            </ul>
            <form className="mt-1 flex gap-2 border-t border-[var(--line)] p-2" onSubmit={(e) => { e.preventDefault(); if (!name.trim()) return; const id = createList(name); setInList(city, place, id, true); setName(""); }}>
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="New list, e.g. Goa with friends" aria-label="New list name"
                className="min-h-10 min-w-0 flex-1 rounded-xl border border-[var(--line2)] bg-[var(--paper)] px-3 text-[14px] outline-none focus:border-[var(--ink)]" />
              <button className="rounded-xl bg-[var(--ink)] px-3 text-[14px] font-semibold text-white">Add</button>
            </form>
            <Link href="/saved" className="block rounded-xl px-3 py-2.5 text-[14px] font-medium text-[var(--accent)] hover:bg-[var(--paper)]">See all saved places →</Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
