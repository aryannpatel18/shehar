import type { Place } from "@/data/types";

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/** The dishes a food spot is known for, with prices and where the prices came from. */
export default function TopItems({ place }: { place: Place }) {
  if (!place.menu?.length) return null;
  const src = place.menuSource;
  const priced = place.menu.some((m) => m.price != null);
  return (
    <section className="mt-6" aria-label={`What to order at ${place.name}`}>
      <p className="eyebrow">{priced ? "What to order" : "Known for"}</p>
      <ul className="mt-2 border-t border-[var(--line)]">
        {place.menu.map((m) => (
          <li key={m.name} className="flex items-baseline gap-3 border-b border-[var(--line)] py-2.5 text-[15px]">
            <span className="min-w-0 flex-1">
              {m.name}
              {m.note && <span className="block text-[13px] text-[var(--mute)]">{m.note}</span>}
            </span>
            {priced && <span className="shrink-0 tabular-nums">{m.price != null ? inr(m.price) : <span className="text-[var(--mute)]">ask at shop</span>}</span>}
          </li>
        ))}
      </ul>
      <p className="mt-1.5 text-xs text-[var(--mute)]">
        {src ? (
          <>{priced ? "Prices" : "Dishes"} from {src.url ? <a className="underline" target="_blank" rel="noopener" href={src.url}>{src.name}</a> : src.name}, checked {src.checked}.{priced && " Prices change often, so treat them as a guide."}</>
        ) : "Dish prices not checked yet."}
      </p>
    </section>
  );
}
