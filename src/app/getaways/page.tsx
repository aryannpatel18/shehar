import type { Metadata } from "next";
import { Suspense } from "react";
import GetawaysView, { type FromCity } from "@/components/getaways/GetawaysView";
import ToolHero from "@/components/tools/ToolHero";
import { CITIES } from "@/data";
import { CITY_CARDS } from "@/data/upcoming";
import { getawaysFrom } from "@/lib/getaways";

export const metadata: Metadata = {
  title: "Weekend getaways within 300 km · Shehar",
  description: "Hill stations, beaches, forts, wildlife parks and temple towns within a weekend's drive of every city on Shehar.",
};

export default function GetawaysPage() {
  const cities: FromCity[] = [...CITIES].sort((a, b) => a.name.localeCompare(b.name)).map((c) => {
    const k = CITY_CARDS.find((x) => x.id === c.id);
    return { id: c.id, name: c.name, state: c.state, color: k?.color ?? c.accent, signature: k?.signature ?? "temple", ll: [c.center[1], c.center[0]] };
  });
  const trips = Object.fromEntries(CITIES.map((c) => [c.id, getawaysFrom(c.id)]));
  return (
    <main className="min-h-dvh bg-[var(--paper)] text-[var(--ink)]">
      <ToolHero current="/getaways" eyebrow="Weekend getaways" from="#2e8b57" to="#1f6fa0"
        title={<>Two days, <em className="text-[#ffe08a]">one road trip</em></>}
        blurb="Hill stations, beaches, forts, tiger parks and temple towns within about 300 km of your city, nearest first." />
      <Suspense><GetawaysView cities={cities} trips={trips} /></Suspense>
    </main>
  );
}
