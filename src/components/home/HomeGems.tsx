import Link from "next/link";
import GemCard, { Spark } from "@/components/gems/GemCard";
import { allGems, featuredGems } from "@/lib/gems";

/** Home page block: a swipeable row of hidden gems from different cities, leading to /hidden-gems. */
export default function HomeGems() {
  const total = allGems().length;
  const all = allGems();
  const gems = featuredGems(10);
  const free = all.filter((g) => g.place.cost === 0).length;
  const photo = all.filter((g) => g.photo).length;
  const cities = new Set(all.map((g) => g.city.id)).size;
  return (
    <section id="gems" className="grain relative isolate scroll-mt-6 overflow-hidden text-white">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(160deg,#0a3a44_0%,#0f4f5a_45%,#3d2a6e_85%,#5b2c66_100%)]" />
      <div aria-hidden className="absolute -top-[20vw] -left-[10vw] -z-10 h-[50vw] w-[50vw] max-w-[640px] max-h-[640px] rounded-full bg-[radial-gradient(circle,rgba(246,196,83,.25),transparent_65%)] blur-2xl" />
      <div className="mx-auto max-w-[1280px] px-[max(5vw,20px)] pt-[clamp(64px,9vw,120px)] pb-[clamp(56px,8vw,104px)]">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-white/15 pb-6">
          <div>
            <p className="eyebrow flex items-center gap-2 !text-[var(--brass-lt)]"><Spark />02 · Hidden gems · our favourite part</p>
            <h2 className="font-display mt-3 max-w-[16ch] text-[clamp(42px,6vw,80px)] leading-[0.98] tracking-[-0.025em]">The places most visitors <em className="text-[var(--brass-lt)]">walk past</em></h2>
            <p className="mt-3 max-w-[46ch] text-[16.5px] leading-[1.6] text-white/80">Quiet beaches, forgotten stepwells, secret viewpoints and the stalls locals queue at. {total} of them, in every city.</p>
          </div>
          <Link href="/hidden-gems" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--brass-lt)] px-6 text-[15px] font-semibold text-[var(--ink)] transition-colors hover:bg-white">See all {total} gems <span aria-hidden>→</span></Link>
        </div>
        <dl className="mt-6 grid grid-cols-3 gap-3 sm:max-w-[640px]">
          {[[total, "hidden gems"], [free, "free to visit"], [photo, "photo spots"]].map(([n, l]) => (
            <div key={l} className="rounded-[18px] bg-white/10 px-4 py-3 ring-1 ring-white/15 backdrop-blur">
              <dd className="font-display num text-[clamp(30px,4vw,44px)] leading-none text-[var(--brass-lt)]">{n}</dd>
              <dt className="mt-1 text-[13.5px] text-white/85">{l}</dt>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-[14px] text-white/70">Spread across all {cities} cities. Each one is pinned on the map with what it costs.</p>
        <ul className="no-scrollbar -mx-[max(5vw,20px)] mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-[max(5vw,20px)] px-[max(5vw,20px)] pt-2 pb-6 text-[var(--ink)]">
          {gems.map((g) => (
            <li key={g.key} className="w-[min(80vw,320px)] flex-none snap-start"><GemCard gem={g} size="rail" /></li>
          ))}
          <li className="w-[min(80vw,320px)] flex-none snap-start">
            <Link href="/hidden-gems" className="group flex h-full min-h-[380px] flex-col justify-between rounded-[22px] border border-dashed border-white/35 p-7 text-white transition-colors hover:border-[var(--brass-lt)] hover:bg-white/5">
              <Spark className="h-8 w-8 text-[var(--brass-lt)]" />
              <span>
                <span className="font-display block text-[34px] leading-[1.02]">{total - gems.length} more gems</span>
                <span className="mt-2 block text-[15px] text-white/80">Filter by region, city, free entry or photo spots.</span>
                <span className="mt-5 inline-flex items-center gap-2 font-semibold text-[var(--brass-lt)]">Browse all <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span></span>
              </span>
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
