import Link from "next/link";
import type { Mood } from "@/lib/home";

/** Simple scenes drawn for each mood, in white over the tile's gradient. */
function Scene({ id }: { id: string }) {
  const w = "rgba(255,255,255,.9)", s = "rgba(255,255,255,.5)";
  switch (id) {
    case "beach":
      return (<>
        <circle cx="150" cy="58" r="22" fill={w} />
        <path d="M0 120 Q25 110 50 120 T100 120 T150 120 T200 120 V200 H0Z" fill={s} />
        <path d="M0 140 Q25 130 50 140 T100 140 T150 140 T200 140 V200 H0Z" fill={w} />
        <path d="M44 140 C46 110 52 90 64 74" stroke={w} strokeWidth="5" fill="none" strokeLinecap="round" />
        <path d="M64 74 C52 70 40 76 34 86 M64 74 C72 64 86 64 94 70 M64 74 C64 62 70 52 80 48 M64 74 C54 62 42 60 32 64" stroke={w} strokeWidth="5" fill="none" strokeLinecap="round" />
      </>);
    case "mountain":
      return (<>
        <path d="M-10 170 L60 60 L100 120 L140 40 L215 170Z" fill={s} />
        <path d="M60 60 L74 82 L64 78 L52 86Z M140 40 L158 70 L144 64 L128 72Z" fill={w} />
        <path d="M-10 200 L40 120 L80 160 L130 100 L210 200Z" fill={w} />
      </>);
    case "desert":
      return (<>
        <circle cx="140" cy="56" r="24" fill={w} />
        <path d="M-10 150 Q50 100 110 140 T210 130 V200 H-10Z" fill={s} />
        <path d="M-10 175 Q60 130 120 165 T210 160 V200 H-10Z" fill={w} />
        <path d="M54 132 q4 -14 12 -10 q6 -10 12 0 l6 -6 l4 6 h-6 v6 l-4 0 v12 h-3 v-10 h-12 v10 h-3 v-10 z" fill={w} />
      </>);
    case "heritage":
      return (<>
        <path d="M60 200 V110 H140 V200Z" fill={s} />
        <path d="M70 110 Q70 60 100 48 Q130 60 130 110Z" fill={w} />
        <path d="M97 48 V32 h6 V48Z" fill={w} />
        <path d="M30 200 V80 h12 V200Z M158 200 V80 h12 V200Z" fill={w} />
        <path d="M86 200 V160 Q100 140 114 160 V200Z" fill="rgba(0,0,0,.12)" />
      </>);
    case "spiritual":
      return (<>
        <path d="M100 40 C120 70 120 95 100 110 C80 95 80 70 100 40Z" fill={w} />
        <path d="M100 66 C108 80 108 92 100 100 C92 92 92 80 100 66Z" fill="rgba(0,0,0,.12)" />
        <path d="M50 120 H150 Q140 150 100 150 Q60 150 50 120Z" fill={w} />
        <path d="M0 175 H200 V200 H0Z M20 160 H180 V175 H20Z" fill={s} />
      </>);
    default:
      return (<>
        <circle cx="150" cy="50" r="18" fill={w} />
        <path d="M0 130 H200 V200 H0Z" fill={s} />
        <path d="M40 128 Q100 150 160 128 L150 116 H50Z" fill={w} />
        <path d="M70 116 V96 H130 V116Z" fill={w} />
        <path d="M76 96 Q100 80 124 96Z" fill={s} />
        <path d="M10 160 Q30 154 50 160 M120 172 Q140 166 160 172" stroke={w} strokeWidth="3" fill="none" strokeLinecap="round" />
      </>);
  }
}

/** "Pick a mood": beaches, mountains, desert and more, each leading to its cities. */
export default function Moods({ moods }: { moods: Mood[] }) {
  return (
    <section id="moods" className="mx-auto max-w-[1280px] scroll-mt-6 px-[max(5vw,20px)] pt-[clamp(64px,9vw,120px)]">
      <div className="border-b border-[var(--line)] pb-6">
        <p className="eyebrow">04 · Pick a mood</p>
        <h2 className="font-display mt-3 text-[clamp(38px,5vw,64px)] leading-[0.98] tracking-[-0.025em]">What kind of trip is it?</h2>
      </div>
      <ul className="no-scrollbar -mx-[max(5vw,20px)] mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-[max(5vw,20px)] px-[max(5vw,20px)] pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-3">
        {moods.map((m) => (
          <li key={m.id} className="group relative isolate w-[82vw] flex-none snap-start overflow-hidden rounded-[24px] p-6 sm:w-auto text-white shadow-[0_22px_44px_-30px_rgba(12,58,66,.7)]"
            style={{ background: `linear-gradient(150deg, ${m.from}, ${m.to})` }}>
            <svg viewBox="0 0 200 200" aria-hidden preserveAspectRatio="xMaxYMax meet"
              className="absolute -right-4 -bottom-2 -z-10 h-[78%] w-[62%] opacity-90 transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:-translate-y-2 group-hover:scale-105">
              <Scene id={m.id} />
            </svg>
            <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(0,0,0,.28),transparent_70%)]" />
            <p className="num text-[13px] font-semibold tracking-[.12em] uppercase text-white/90">{m.cities.length} cities</p>
            <h3 className="font-display mt-2 text-[34px] leading-[1] [text-shadow:0_1px_12px_rgba(0,0,0,.2)]">{m.title}</h3>
            <p className="mt-2 max-w-[24ch] text-[15px] leading-[1.5] text-white/95">{m.line}</p>
            <ul className="mt-5 flex max-w-[85%] flex-wrap gap-2">
              {m.cities.map((c) => (
                <li key={c.id}>
                  <Link href={`/${c.id}`} className="inline-flex min-h-9 items-center rounded-full bg-white/95 px-3.5 text-[14px] font-semibold text-[var(--ink)] shadow-sm transition-colors hover:bg-[var(--ink)] hover:text-white">{c.name}</Link>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}
