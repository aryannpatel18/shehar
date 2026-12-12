import type { Silhouette } from "@/components/home/Landmarks";
import type { City, Place } from "@/data/types";
import { CITY_CARDS } from "@/data/upcoming";
import { priceText } from "@/components/explore/kinds";
import type { CardData } from "@/components/share/ShareCard";

/** A city's card colour and landmark silhouette. */
export function cityLook(city: City): { color: string; signature: Silhouette; landmark: string } {
  const c = CITY_CARDS.find((x) => x.id === city.id);
  return { color: c?.color ?? city.accent, signature: c?.signature ?? "temple", landmark: c?.landmark ?? "" };
}

/** Share card for one place. */
export function placeCard(city: City, p: Place): CardData {
  const look = cityLook(city);
  const kind = p.kind === "sight" ? p.label ?? "Sight" : p.style === "cafe" ? "Cafe" : "Street food";
  const rows: CardData["rows"] = [
    { label: p.kind === "sight" ? "Ticket" : "Spend per person", value: priceText(p) },
    { label: "Hours", value: p.hours.length > 26 ? p.hours.slice(0, 25) + "…" : p.hours },
    ...(p.menu ?? []).slice(0, 3).map((m) => ({ label: `Try: ${m.name}`, value: m.price == null ? undefined : `₹${m.price}` })),
  ];
  return {
    eyebrow: `${kind} · ${city.name}`,
    title: p.name,
    subtitle: p.area,
    blurb: p.description,
    color: look.color,
    signature: look.signature,
    rows,
    path: `/${city.id}?place=${p.id}`,
    text: `${p.name}, ${city.name} on Shehar:`,
    file: `shehar-${city.id}-${p.id}`,
  };
}
