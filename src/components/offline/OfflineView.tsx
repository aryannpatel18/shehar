"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CITIES } from "@/data";
import { CITY_CARDS } from "@/data/upcoming";
import { storageUse, usePacks } from "@/lib/offline";
import { LandmarkShape } from "../home/Landmarks";
import OfflineButton from "./OfflineButton";
import { useOnline } from "./ServiceWorker";

/** All cities with their offline status: download, update or remove each one. */
export default function OfflineView() {
  const packs = usePacks();
  const online = useOnline();
  const [use, setUse] = useState<{ used: number; quota: number } | null>(null);
  useEffect(() => { storageUse().then(setUse); }, [packs]);
  const saved = CITIES.filter((c) => packs[c.id]);
  const rest = [...CITIES].filter((c) => !packs[c.id]).sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="mx-auto max-w-[1180px] px-[max(5vw,20px)] pb-24">
      <div className="relative z-10 -mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 rounded-[26px] bg-[var(--card)] p-5 shadow-[0_24px_60px_-30px_rgba(12,58,66,.6)] ring-1 ring-[var(--line)] md:p-6">
        <Stat label="Cities saved" value={String(saved.length)} />
        <div>
          <Stat label="Space used in total" value={use ? `${Math.round(use.used / 1e6)} MB` : "–"} />
          <p className="mt-1 max-w-[24ch] text-[12px] leading-snug text-[var(--mute)]">Includes the app and map files every city shares, plus places you&apos;ve browsed.</p>
        </div>
        <p className="max-w-[52ch] flex-1 text-[14.5px] leading-relaxed text-[var(--ink2)]">
          {online ? "Save a city before you travel. Its 3D map, places, prices, hours and lead photos will open without signal. Saved hearts and lists always work offline." : "You're offline right now. The cities below marked Ready will open."}
        </p>
      </div>

      {saved.length > 0 && (
        <section className="mt-10">
          <h2 className="font-display text-[34px] leading-none">Ready offline</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {saved.map((c) => <Row key={c.id} id={c.id} info={`Saved ${new Date(packs[c.id].at).toLocaleDateString("en-IN", { day: "numeric", month: "short" })} · ${packs[c.id].mb} MB of its own`} ready />)}
          </ul>
        </section>
      )}
      <section className="mt-10">
        <h2 className="font-display text-[34px] leading-none">{saved.length ? "More cities" : "Pick a city to save"}</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((c) => <Row key={c.id} id={c.id} info={`${c.places.length} places${c.hills ? " · 3D hills" : ""}`} />)}
        </ul>
      </section>
    </div>
  );
}

function Row({ id, info, ready }: { id: string; info: string; ready?: boolean }) {
  const c = CITIES.find((x) => x.id === id)!;
  const card = CITY_CARDS.find((x) => x.id === id);
  const color = card?.color ?? c.accent;
  return (
    <li className={`flex items-center gap-3 rounded-[20px] p-2.5 ring-1 ${ready ? "bg-[#f1fbf4] ring-[#bfe5cb]" : "bg-[var(--card)] ring-[var(--line)]"}`}>
      <Link href={`/${c.id}`} className="grid h-[64px] w-[64px] shrink-0 place-items-end overflow-hidden rounded-[14px]" style={{ background: color }} aria-label={`Open ${c.name}`}>
        <svg viewBox="0 0 200 200" className="h-[54px] w-[64px]" aria-hidden><LandmarkShape kind={card?.signature ?? "temple"} fill="rgba(255,255,255,.92)" shade="rgba(255,255,255,.6)" /></svg>
      </Link>
      <div className="min-w-0 flex-1">
        <Link href={`/${c.id}`} className="block truncate text-[16px] font-semibold hover:underline">{c.name}</Link>
        <p className="num truncate text-[12.5px] text-[var(--mute)]">{info}</p>
        <div className="mt-1.5"><OfflineButton city={c} variant="full" /></div>
      </div>
    </li>
  );
}

const Stat = ({ label, value }: { label: string; value: string }) => (
  <div><p className="eyebrow">{label}</p><p className="font-display num mt-1 text-[40px] leading-none">{value}</p></div>
);
