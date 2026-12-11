import Link from "next/link";
import { CITIES } from "@/data";
import Search from "@/components/ui/Search";

export default function Home() {
  return (
    <main className="min-h-dvh bg-[var(--table)] text-white">
      <section className="mx-auto max-w-[1240px] px-[max(5vw,16px)] pt-10 pb-8">
        <p className="font-display text-[28px]">Shehar</p>
        <h1 className="font-display mt-8 max-w-[14ch] text-[clamp(40px,7vw,76px)] leading-[1.02] tracking-tight text-balance">Walk into a city before you get there</h1>
        <p className="mt-4 max-w-[52ch] text-lg text-white/85">A 3D map of the street food people queue for and the forts, palaces and temples worth the ticket, with real prices and a planner that turns it into days.</p>
        <div className="mt-6 text-[var(--ink)]"><Search /></div>
      </section>
      <section className="mx-auto grid max-w-[1240px] grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-5 px-[max(5vw,16px)] pb-16">
        {CITIES.map((c) => {
          const food = c.places.filter((p) => p.kind === "food").length, sights = c.places.filter((p) => p.kind === "sight").length;
          return (
            <Link key={c.id} href={`/${c.id}`} className="city-card group block overflow-hidden rounded-3xl bg-[var(--card)] text-[var(--ink)] shadow-xl">
              <div className="relative h-40 overflow-hidden" style={{ background: c.accent }}>
                <Skyline seed={c.id.length} />
              </div>
              <div className="p-5">
                <h2 className="font-display text-[30px] leading-none">{c.name}</h2>
                <p className="mt-1 text-sm text-[var(--mute)]">{c.state}</p>
                <p className="mt-2">{c.tagline}.</p>
                <p className="mt-3 text-sm font-bold">{food} food spots · {sights} sights <span className="inline-block transition-transform group-hover:translate-x-1">→</span></p>
              </div>
            </Link>
          );
        })}
      </section>
      <footer className="mx-auto max-w-[1240px] px-[max(5vw,16px)] pb-10 text-sm text-white/70">Map data © OpenStreetMap contributors, tiles by OpenFreeMap. Prices change; each place says where its price came from.</footer>
    </main>
  );
}

/** A small paper-cut skyline for each city card. */
function Skyline({ seed }: { seed: number }) {
  const blocks = skylineBlocks(seed);
  return (
    <svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full">
      {blocks.map((b, i) => <rect key={i} className="sky-rise" style={{ animationDelay: `${i * 40}ms` }} x={b.x} y={160 - b.h} width={b.w} height={b.h} fill="#fff" opacity={0.18 + (i % 3) * 0.1} />)}
      <path d="M150 160v-60h100v60z M170 100a30 30 0 0 1 60 0z M195 70h10v-14h-10z" fill="#fff" opacity=".9" />
    </svg>
  );
}

function skylineBlocks(seed: number) {
  let s = seed * 9301 + 49297;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  return Array.from({ length: 14 }, (_, i) => ({ x: i * 30 - 10 + rnd() * 10, w: 22 + rnd() * 18, h: 30 + rnd() * 70 }));
}
