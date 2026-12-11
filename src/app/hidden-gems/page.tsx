import type { Metadata } from "next";
import Link from "next/link";
import GemsExplorer from "@/components/gems/GemsExplorer";
import GemsHero from "@/components/gems/GemsHero";
import { allGems } from "@/lib/gems";

export const metadata: Metadata = {
  title: "Hidden gems across India · Shehar",
  description: "Quiet beaches, forgotten stepwells, secret viewpoints and local favourites most visitors miss, in every city on Shehar. Each one on the map with its entry price.",
};

export default function HiddenGemsPage() {
  const gems = allGems();
  const cities = new Set(gems.map((g) => g.city.id)).size;
  const free = gems.filter((g) => g.place.cost === 0).length;
  // Three gems with their own photo for the hero collage, from different cities
  const collage = gems.filter((g) => g.place.wiki && g.place.kind === "sight").filter((g, i, a) => a.findIndex((x) => x.city.id === g.city.id) === i).slice(0, 3);
  return (
    <main className="min-h-dvh bg-[var(--paper)] text-[var(--ink)]">
      <GemsHero total={gems.length} cities={cities} free={free} collage={collage} />
      <section className="mx-auto max-w-[1280px] px-[max(5vw,20px)] pb-24">
        <GemsExplorer gems={gems} />
      </section>
      <section className="grain relative overflow-hidden bg-[var(--night)] text-white">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-end justify-between gap-8 px-[max(5vw,20px)] py-16 md:py-20">
          <div>
            <p className="eyebrow !text-[var(--brass-lt)]">Make a day of it</p>
            <h2 className="font-display mt-3 max-w-[18ch] text-[clamp(34px,4.6vw,60px)] leading-[0.98]">Mix a few gems into your trip plan</h2>
            <p className="mt-4 max-w-[48ch] text-[16.5px] leading-[1.6] text-white/80">Open a gem on the map and tap Plan a trip with this. The planner fits it around the big sights, with timings and food stops.</p>
          </div>
          <Link href="/plan" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--brass-lt)] px-6 text-[15px] font-semibold text-[var(--ink)] transition-colors hover:bg-white">Plan a trip <span aria-hidden>→</span></Link>
        </div>
      </section>
    </main>
  );
}
