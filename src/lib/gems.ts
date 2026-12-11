import { CITIES } from "@/data";
import { getGuide } from "@/data/guides";
import type { Place } from "@/data/types";
import { CITY_CARDS, POPULAR, REGION, type Region } from "@/data/upcoming";
import type { Silhouette } from "@/components/home/Landmarks";

/** A hidden gem with the city it belongs to, ready to hand to a client component. */
export interface Gem {
  /** "<city>/<place>", unique across the site. */
  key: string;
  city: { id: string; name: string; state: string; color: string; signature: Silhouette; region?: Region };
  place: Place;
  /** Also listed as a good photo spot in the city guide. */
  photo: boolean;
}

/**
 * Every hidden gem on the site: places a city guide lists under `gems`, plus places labelled "Hidden gem".
 * Ordered so cities take turns (popular cities first, each city's best gems first), which keeps any slice of the list varied.
 */
export function allGems(): Gem[] {
  const rank = (id: string) => (POPULAR.includes(id) ? POPULAR.indexOf(id) : POPULAR.length);
  const perCity = [...CITIES]
    .sort((a, b) => rank(a.id) - rank(b.id))
    .map((c) => {
      const guide = getGuide(c.id);
      const card = CITY_CARDS.find((x) => x.id === c.id);
      const ids = new Set([...(guide?.gems ?? []), ...c.places.filter((p) => p.label === "Hidden gem").map((p) => p.id)]);
      const city = { id: c.id, name: c.name, state: c.state, color: card?.color ?? c.accent, signature: card?.signature ?? "temple", region: REGION[c.id] };
      return [...ids]
        .map((id) => c.places.find((p) => p.id === id))
        .filter((p): p is Place => !!p)
        // Ones with a Wikipedia article usually have a good photo, so they lead
        .sort((a, b) => (b.priority ?? 3) - (a.priority ?? 3) || Number(!!b.wiki) - Number(!!a.wiki))
        .map((place): Gem => ({ key: `${c.id}/${place.id}`, city, place, photo: !!guide?.photo?.includes(place.id) }));
    });
  const out: Gem[] = [];
  for (let i = 0; perCity.some((l) => l[i]); i++) for (const l of perCity) if (l[i]) out.push(l[i]);
  return out;
}

/** A short pick for the home page: one gem from each of the first cities, favouring ones with a photo. */
export function featuredGems(n: number): Gem[] {
  const seen = new Set<string>();
  const out: Gem[] = [];
  const gems = allGems();
  for (const g of [...gems.filter((g) => g.place.wiki), ...gems]) {
    if (out.length >= n) break;
    if (seen.has(g.city.id)) continue;
    seen.add(g.city.id);
    out.push(g);
  }
  return out;
}
