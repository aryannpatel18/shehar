import Link from "next/link";

const TOOLS = [
  { href: "/near", title: "Near me now", blurb: "The closest stalls, cafes and sights, and what's open.", bg: "#dff1ff", fg: "#0b5a8f" },
  { href: "/crawl", title: "Food crawl", blurb: "A walkable street food route that fits your budget.", bg: "#ffe4d6", fg: "#a3361b" },
  { href: "/getaways", title: "Weekend trips", blurb: "Hills, beaches and forts within 300 km of any city.", bg: "#def5e6", fg: "#1f6b3a" },
  { href: "/compare", title: "Compare cities", blurb: "Cost, weather and vibe, side by side.", bg: "#ebe7ff", fg: "#3a2fb8" },
  { href: "/saved", title: "Wishlists", blurb: "Heart places, make lists, send them on WhatsApp.", bg: "#ffe3ea", fg: "#a3123b" },
  { href: "/offline", title: "Offline packs", blurb: "Save a city so the map works without signal.", bg: "#fff1cc", fg: "#7a4b00" },
];

/** Home page row of the trip tools. */
export default function ToolsBand() {
  return (
    <section id="tools" className="mx-auto max-w-[1280px] scroll-mt-6 px-[max(5vw,20px)] pt-[clamp(64px,9vw,120px)]">
      <div className="border-b border-[var(--line)] pb-6">
        <p className="eyebrow">Trip tools</p>
        <h2 className="font-display mt-3 max-w-[18ch] text-[clamp(38px,5vw,64px)] leading-[0.98] tracking-[-0.025em]">Handy when you&apos;re on the road</h2>
      </div>
      <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {TOOLS.map((t) => (
          <li key={t.href}>
            <Link href={t.href} style={{ background: t.bg }} className="group flex h-full flex-col rounded-[24px] p-6 ring-1 ring-black/5 transition-transform duration-300 hover:-translate-y-1">
              <span className="font-display text-[32px] leading-none" style={{ color: t.fg }}>{t.title}</span>
              <span className="mt-2 text-[15.5px] leading-snug text-[var(--ink2)]">{t.blurb}</span>
              <span className="mt-5 text-[14px] font-semibold transition-transform group-hover:translate-x-1" style={{ color: t.fg }}>Open →</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
