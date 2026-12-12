import Link from "next/link";
import Hero from "@/components/home/Hero";
import CityRail from "@/components/home/CityRail";
import AllCities from "@/components/home/AllCities";
import HomeGems from "@/components/home/HomeGems";
import { allGems } from "@/lib/gems";
import FlyMapLazy from "@/components/home/FlyMapLazy";
import MonthPicks from "@/components/home/MonthPicks";
import Moods from "@/components/home/Moods";
import TrailStrip from "@/components/home/TrailStrip";
import DishCarousel from "@/components/home/DishCarousel";
import NightTeaser from "@/components/home/NightTeaser";
import CostCompare from "@/components/home/CostCompare";
import ToolsBand from "@/components/home/ToolsBand";
import { homeCities, homeDishes, homeTrails, landmarkModels, moods, nightCities } from "@/lib/home";
import { getGuide } from "@/data/guides";
import { CITIES, getCity } from "@/data";
import { CITY_CARDS, POPULAR } from "@/data/upcoming";
import { buildPlan, formatTime } from "@/lib/planner";

export default function Home() {
  const counts = Object.fromEntries(CITIES.map((c) => [c.id, { food: c.places.filter((p) => p.kind === "food").length, sights: c.places.filter((p) => p.kind === "sight").length }]));
  // Popular cities first, then every other live city
  const rank = (id: string) => (POPULAR.includes(id) ? POPULAR.indexOf(id) : POPULAR.length);
  const popular = CITY_CARDS.filter((c) => c.live).sort((a, b) => rank(a.id) - rank(b.id)).slice(0, POPULAR.length);
  const vadodara = getCity("vadodara")!;
  const jaipur = getCity("jaipur")!;
  const sevUsal = vadodara.places.find((p) => p.id === "mahakali-sev-usal")!;
  const amber = jaipur.places.find((p) => p.id === "amber-fort")!;
  // A real planner run: one Saturday in Jaipur, heritage and food
  const day = buildPlan(jaipur, { days: 1, startWeekday: 6, interests: ["heritage", "food"], pace: "relaxed" }).days[0];

  const cities = homeCities();
  const trailCount = CITIES.reduce((n, c) => n + (getGuide(c.id)?.trails.length ?? 0), 0);

  return (
    <main className="bg-[var(--paper)] text-[var(--ink)]">
      <Hero gems={allGems().length} />
      <FlyMapLazy cities={cities} models={landmarkModels()} />
      <HomeGems />
      <MonthPicks cities={cities} />
      <Moods moods={moods()} />

      <section id="cities" className="mx-auto max-w-[1280px] scroll-mt-6 px-[max(5vw,20px)] pt-[clamp(72px,10vw,136px)] pb-[clamp(56px,8vw,96px)]">
        <CityRail cards={popular} counts={counts} total={CITIES.length} />
        <AllCities cards={CITY_CARDS} counts={counts} />
      </section>

      <TrailStrip trails={homeTrails(14)} total={trailCount} />
      <div className="h-[clamp(64px,9vw,120px)]" />
      <DishCarousel dishes={homeDishes(24)} />
      <NightTeaser cities={nightCities(10)} />
      <CostCompare cities={cities} />
      <ToolsBand />

      <section id="guide" className="mx-auto max-w-[1280px] scroll-mt-6 px-[max(5vw,20px)] pt-[clamp(72px,10vw,136px)] pb-[clamp(72px,10vw,136px)]">
        <div className="border-b border-[var(--line)] pb-6">
          <p className="eyebrow">10 · In every city</p>
          <h2 className="font-display mt-3 max-w-[16ch] text-[clamp(38px,5vw,64px)] leading-[0.98] tracking-[-0.025em]">Plate prices, ticket prices and a day plan</h2>
        </div>
        <div className="mt-10 grid items-start gap-x-10 gap-y-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.15fr)]">
          <article className="flex flex-col">
            <p className="eyebrow !text-[var(--accent)]">Street food · Vadodara</p>
            <h3 className="font-display mt-4 text-[36px] leading-[1.02]">{sevUsal.name}</h3>
            <p className="mt-2 text-sm text-[var(--mute)]">{sevUsal.area}</p>
            <p className="mt-5 mb-8 text-[16px] leading-[1.65] text-[var(--ink2)]">{sevUsal.description}</p>
            <PriceRow label="A plate" value="₹30–50" source={sevUsal.source} />
          </article>
          <article className="flex flex-col md:border-l md:border-[var(--line)] md:pl-10">
            <p className="eyebrow !text-[var(--accent)]">Fort · Jaipur</p>
            <h3 className="font-display mt-4 text-[36px] leading-[1.02]">{amber.name}</h3>
            <p className="mt-2 text-sm text-[var(--mute)]">{amber.area}</p>
            <p className="mt-5 mb-8 text-[16px] leading-[1.65] text-[var(--ink2)]">{amber.description}</p>
            <PriceRow label="Ticket, Indian adult" value={`₹${amber.cost}`} source={amber.source} />
          </article>
          <article className="grain relative flex flex-col overflow-hidden rounded-[20px] bg-[var(--night)] p-7 text-[var(--paper)] md:p-8">
            <p className="eyebrow !text-[var(--brass-lt)]">Trip planner</p>
            <h3 className="font-display mt-4 text-[36px] leading-[1.02]">A Saturday in Jaipur</h3>
            <ol className="mt-6 border-l border-[var(--paper)]/15">
              {day.stops.map((s, i) => (
                <li key={i} className="relative grid grid-cols-[76px_minmax(0,1fr)] gap-3 py-[7px] pl-5 text-[15px]">
                  <span className="absolute top-[14px] -left-[3.5px] h-[6px] w-[6px] rounded-full bg-[var(--brass-lt)]" />
                  <time className="num whitespace-nowrap text-[var(--paper)]/55">{formatTime(s.start)}</time>
                  <span>{s.place.name}</span>
                </li>
              ))}
            </ol>
            <Link href="/plan" className="mt-8 inline-flex min-h-12 items-center gap-2 self-start rounded-full bg-[var(--paper)] px-6 text-[15px] font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--brass-lt)]">Plan your own <span aria-hidden>→</span></Link>
          </article>
        </div>
      </section>

      <footer className="grain relative bg-[var(--night)] text-[var(--paper)]/65">
        <div className="mx-auto max-w-[1280px] px-[max(5vw,20px)] pt-16 pb-10">
          <div className="flex flex-wrap items-end justify-between gap-10 border-b border-[var(--paper)]/12 pb-12">
            <p className="font-display text-[clamp(56px,9vw,128px)] leading-[0.85] tracking-[-0.03em] text-[var(--paper)]">Shehar</p>
            <nav className="flex flex-wrap gap-x-8 gap-y-3 text-[15px]">
              {CITIES.map((c) => <Link key={c.id} href={`/${c.id}`} className="text-[var(--paper)]/80 transition-colors hover:text-[var(--paper)]">{c.name}</Link>)}
            </nav>
          </div>
          <div className="flex flex-wrap items-start justify-between gap-6 pt-8 text-[13.5px]">
            <p className="max-w-[52ch]">Prices change. Each place says where its price came from, and ones we could not confirm are marked as unverified.</p>
            <p>Map data © OpenStreetMap contributors · Tiles by OpenFreeMap</p>
          </div>
        </div>
      </footer>
    </main>
  );
}

function PriceRow({ label, value, source }: { label: string; value: string; source?: string }) {
  return (
    <div className="border-t border-[var(--line)] pt-5">
      <p className="flex items-baseline justify-between gap-3"><span className="eyebrow">{label}</span><span className="font-display num text-[34px] leading-none whitespace-nowrap">{value}</span></p>
      <p className="mt-2 truncate text-[13px] text-[var(--mute)]" title={source}>{source ? `Source: ${source}` : "\u00a0"}</p>
    </div>
  );
}
