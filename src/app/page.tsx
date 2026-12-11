import Link from "next/link";
import Hero from "@/components/home/Hero";
import CityRail from "@/components/home/CityRail";
import { CITIES, getCity } from "@/data";
import { CITY_CARDS } from "@/data/upcoming";
import { buildPlan, formatTime } from "@/lib/planner";

export default function Home() {
  const counts = Object.fromEntries(CITIES.map((c) => [c.id, { food: c.places.filter((p) => p.kind === "food").length, sights: c.places.filter((p) => p.kind === "sight").length }]));
  const vadodara = getCity("vadodara")!;
  const jaipur = getCity("jaipur")!;
  const sevUsal = vadodara.places.find((p) => p.id === "mahakali-sev-usal")!;
  const amber = jaipur.places.find((p) => p.id === "amber-fort")!;
  // A real planner run: one Saturday in Jaipur, heritage and food
  const day = buildPlan(jaipur, { days: 1, startWeekday: 6, interests: ["heritage", "food"], pace: "relaxed" }).days[0];

  return (
    <main className="bg-[#fbf8f2] text-[var(--ink)]">
      <Hero />

      <section id="cities" className="mx-auto max-w-[1240px] px-[max(5vw,16px)] pt-[clamp(56px,8vw,104px)] pb-[clamp(40px,6vw,72px)]">
        <CityRail cards={CITY_CARDS} counts={counts} />
      </section>

      <section className="mx-auto max-w-[1240px] px-[max(5vw,16px)] pb-[clamp(56px,8vw,104px)]">
        <h2 className="font-display max-w-[18ch] text-[clamp(34px,4.4vw,52px)] leading-[1.02] tracking-[-0.02em]">What you get in each city</h2>
        <div className="mt-8 grid items-start gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.2fr)]">
          <article className="flex flex-col rounded-[28px] bg-white p-6 shadow-[0_20px_40px_-28px_rgba(11,58,64,.5)]">
            <span className="self-start rounded-full bg-[var(--food)] px-3 py-1 text-[13px] font-semibold text-white">Street food</span>
            <h3 className="font-display mt-4 text-[30px] leading-none">{sevUsal.name}</h3>
            <p className="mt-1 text-sm text-[var(--mute)]">{sevUsal.area}, Vadodara</p>
            <p className="mt-4 mb-6 text-[15px]">{sevUsal.description}</p>
            <PriceRow label="A plate" value="₹30–50" source={sevUsal.source} />
          </article>
          <article className="flex flex-col rounded-[28px] bg-white p-6 shadow-[0_20px_40px_-28px_rgba(11,58,64,.5)]">
            <span className="self-start rounded-full bg-[var(--sight)] px-3 py-1 text-[13px] font-semibold text-[#3a2600]">Fort</span>
            <h3 className="font-display mt-4 text-[30px] leading-none">{amber.name}</h3>
            <p className="mt-1 text-sm text-[var(--mute)]">{amber.area}, Jaipur</p>
            <p className="mt-4 mb-6 text-[15px]">{amber.description}</p>
            <PriceRow label="Ticket, Indian adult" value={`₹${amber.cost}`} source={amber.source} />
          </article>
          <article className="flex flex-col rounded-[28px] bg-[#0b3a40] p-6 text-white shadow-[0_20px_40px_-28px_rgba(11,58,64,.7)]">
            <span className="self-start rounded-full bg-white/15 px-3 py-1 text-[13px] font-semibold">Trip planner</span>
            <h3 className="font-display mt-4 text-[30px] leading-none">A Saturday in Jaipur</h3>
            <ol className="mt-5 space-y-2.5">
              {day.stops.map((s, i) => (
                <li key={i} className="grid grid-cols-[72px_minmax(0,1fr)] gap-3 text-[15px]">
                  <time className="font-semibold whitespace-nowrap text-[var(--sight)]">{formatTime(s.start)}</time>
                  <span>{s.place.name}</span>
                </li>
              ))}
            </ol>
            <Link href="/jaipur" className="mt-6 inline-flex min-h-11 self-start items-center rounded-full bg-white px-5 font-semibold text-[#0b3a40] hover:bg-[var(--sight)]">Plan your own →</Link>
          </article>
        </div>
      </section>

      <footer className="bg-[#0b3a40] text-white/75">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-end justify-between gap-6 px-[max(5vw,16px)] py-10">
          <div>
            <p className="font-display text-[30px] leading-none text-white">Shehar</p>
            <p className="mt-2 max-w-[48ch] text-sm">Prices change. Each place says where its price came from, and ones we could not confirm are marked as unverified.</p>
          </div>
          <p className="text-sm">Map data © OpenStreetMap contributors · Tiles by OpenFreeMap</p>
        </div>
      </footer>
    </main>
  );
}

function PriceRow({ label, value, source }: { label: string; value: string; source?: string }) {
  return (
    <div className="mt-6 border-t border-[var(--line)] pt-4">
      <p className="flex items-baseline justify-between gap-3"><span className="text-sm text-[var(--mute)]">{label}</span><b className="text-xl whitespace-nowrap">{value}</b></p>
      <p className="mt-1 truncate text-[13px] text-[var(--mute)]" title={source}>{source ? `Source: ${source}` : "\u00a0"}</p>
    </div>
  );
}
