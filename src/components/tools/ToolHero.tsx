import Link from "next/link";

/** The trip tools, in the order the nav shows them. */
export const TOOLS: { href: string; label: string }[] = [
  { href: "/saved", label: "Saved" },
  { href: "/near", label: "Near me" },
  { href: "/crawl", label: "Food crawl" },
  { href: "/getaways", label: "Getaways" },
  { href: "/compare", label: "Compare" },
  { href: "/offline", label: "Offline" },
  { href: "/plan", label: "Plan a trip" },
];

/** Colourful header for the tool pages (Saved, Near me and the rest), with the site nav. */
export default function ToolHero({ eyebrow, title, blurb, from, to, current, children }: {
  eyebrow: string; title: React.ReactNode; blurb?: React.ReactNode; from: string; to: string; current: string; children?: React.ReactNode;
}) {
  return (
    <header className="relative isolate overflow-hidden text-white">
      <div aria-hidden className="absolute inset-0 -z-10" style={{ background: `linear-gradient(150deg, ${from}, ${to})` }} />
      <div aria-hidden className="absolute -top-[30%] -right-[12%] -z-10 h-[90%] w-[60%] rounded-full bg-[radial-gradient(circle,rgba(255,224,150,.45),transparent_65%)] blur-2xl" />
      <div className="mx-auto max-w-[1180px] px-[max(5vw,20px)] pt-5 pb-[clamp(56px,7vw,80px)]">
        <nav className="flex items-center gap-4">
          <Link href="/" className="font-display shrink-0 text-[30px] leading-none">Shehar</Link>
          <div className="no-scrollbar -mr-[max(5vw,20px)] flex flex-1 justify-start gap-1 overflow-x-auto md:justify-end pr-[max(5vw,20px)] text-[14px]">
            {TOOLS.map((t) => (
              <Link key={t.href} href={t.href} aria-current={t.href === current ? "page" : undefined}
                className={`shrink-0 rounded-full px-3.5 py-2 font-medium whitespace-nowrap transition-colors ${t.href === current ? "bg-white text-[var(--ink)]" : "text-white/85 hover:bg-white/15 hover:text-white"}`}>{t.label}</Link>
            ))}
          </div>
        </nav>
        <p className="eyebrow mt-[clamp(28px,6vh,64px)] !text-white/80">{eyebrow}</p>
        <h1 className="font-display mt-3 max-w-[16ch] text-[clamp(44px,7vw,88px)] leading-[0.95] tracking-[-0.025em] text-balance">{title}</h1>
        {blurb && <p className="mt-4 max-w-[52ch] text-[16.5px] leading-[1.6] text-white/90 md:text-[18px]">{blurb}</p>}
        {children}
      </div>
    </header>
  );
}
