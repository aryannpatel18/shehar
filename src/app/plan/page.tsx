import type { Metadata } from "next";
import Link from "next/link";
import PlanStart from "@/components/plan/PlanStart";
import { CITIES } from "@/data";
import { CITY_CARDS } from "@/data/upcoming";

export const metadata: Metadata = {
  title: "Plan a trip · Shehar",
  description: "Pick a city, the days you have and what you love. Shehar builds a day-by-day plan with timings, food stops and ticket prices.",
};

export default function PlanPage() {
  const cards = CITY_CARDS.filter((c) => c.live && CITIES.some((x) => x.id === c.id)).map((c) => {
    const city = CITIES.find((x) => x.id === c.id)!;
    return { ...c, sights: city.places.filter((p) => p.kind === "sight").length, food: city.places.filter((p) => p.kind === "food").length };
  });
  return (
    <main className="min-h-dvh bg-[#fbf8f2] text-[var(--ink)]">
      <div className="mx-auto max-w-[1100px] px-[max(5vw,16px)] pt-6 pb-24">
        <nav className="flex items-center justify-between">
          <Link href="/" className="font-display text-[30px] leading-none">Shehar</Link>
          <Link href="/#cities" className="rounded-full px-4 py-2 text-[15px] font-semibold hover:bg-black/5">Cities</Link>
        </nav>
        <h1 className="font-display mt-10 max-w-[14ch] text-[clamp(42px,6vw,76px)] leading-[0.98] tracking-[-0.02em]">Plan a trip, hour by hour</h1>
        <p className="mt-4 max-w-[52ch] text-lg text-[var(--mute)]">Pick a city, the days you have and what you love. You get a day-by-day plan that groups nearby places, respects opening hours, and puts food where you&apos;ll be hungry.</p>
        <PlanStart cities={cards} />
      </div>
    </main>
  );
}
