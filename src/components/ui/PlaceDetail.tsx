"use client";

import { motion } from "framer-motion";
import type { City, Place } from "@/data/types";
import { WEEKDAYS } from "@/lib/planner";
import FoodPhotos from "./FoodPhotos";
import Gallery from "./Gallery";
import Thumb from "../explore/Thumb";
import TopItems from "./TopItems";
import Heart from "../saved/Heart";
import SaveMenu from "../saved/SaveMenu";
import { ShareButton } from "../share/ShareCard";
import { placeCard } from "@/lib/look";

export default function PlaceDetail({ city, place, onBack, onPlan, tags = [] }: { city: City; place: Place; onBack: () => void; onPlan: () => void; tags?: string[] }) {
  const food = place.kind === "food";
  return (
    <motion.div key={place.id} initial={{ x: 40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -40, opacity: 0 }} transition={{ type: "spring", stiffness: 260, damping: 26 }}>
      <button onClick={onBack} className="eyebrow min-h-11 transition-colors hover:!text-[var(--ink)]">← All places</button>
      <p className="eyebrow mt-2" style={{ color: food ? "var(--accent)" : "var(--brass)" }}>
        {food ? (place.style === "cafe" ? "Cafe" : "Street food") : place.label ?? (place.model ? labelFor(place.model.kind) : "Sight")}
      </p>
      <div className="mt-2 flex items-start justify-between gap-3">
        <h2 className="font-display text-[40px] leading-[1] tracking-[-0.025em]">{place.name}</h2>
        <Heart city={city.id} place={place.id} name={place.name} size="lg" />
      </div>
      <p className="mt-2 text-[var(--mute)]">{place.area}, {city.name}</p>
      {tags.length > 0 && (
        <p className="mt-3 flex flex-wrap gap-2">
          {tags.map((t) => <span key={t} className={`rounded-full px-3 py-1 text-[12.5px] font-semibold ${t === "Hidden gem" ? "bg-[#e7e5ff] text-[#3a2fb8]" : "bg-[#ffe0ea] text-[#a61e4d]"}`}>{t === "Hidden gem" ? "◆ " : "◉ "}{t}</span>)}
        </p>
      )}
      {place.wiki ? <Gallery title={place.wiki} name={place.name} skip={place.skipPhotos} /> : food ? <FoodPhotos place={place} /> : <Thumb place={place} width={800} className="mt-5 aspect-[2/1] rounded-[16px]" />}
      <p className="mt-5 text-[16px] leading-[1.65] text-[var(--ink2)]">{place.description}</p>
      {food && <TopItems place={place} />}
      <dl className="mt-6 grid grid-cols-[88px_minmax(0,1fr)] border-t border-[var(--line)] text-[15px] [&>dd]:border-b [&>dd]:border-[var(--line)] [&>dd]:py-3 [&>dt]:border-b [&>dt]:border-[var(--line)] [&>dt]:py-3 [&>dt]:pt-[15px]">
        <dt className="eyebrow">Price</dt>
        <dd>
          {place.price}
          <br />
          <span className={`mt-1.5 inline-flex items-center gap-1.5 text-[13px] ${place.verified ? "text-[#3d6b4f]" : "text-[#8a6420]"}`}><span className="h-1.5 w-1.5 rounded-full bg-current" />
            {place.verified ? `Found in published listings${place.source ? ` (${place.source})` : ""}` : "Not verified yet"}
          </span>
        </dd>
        <dt className="eyebrow">Hours</dt>
        <dd>{place.hours}</dd>
        {place.closed.length > 0 && (<><dt className="eyebrow">Closed</dt><dd>{place.closed.map((d) => WEEKDAYS[d]).join(", ")}</dd></>)}
        <dt className="eyebrow">Time</dt>
        <dd>About {place.minutes >= 120 ? `${Math.round(place.minutes / 60)} hours` : `${place.minutes} minutes`}</dd>
      </dl>
      <div className="mt-7 flex flex-wrap gap-2.5">
        <button onClick={onPlan} className="btn-primary">Plan a trip with this</button>
        <SaveMenu city={city.id} place={place.id} />
        <a className="btn-ghost" target="_blank" rel="noopener" href={directionsUrl(place, city)}>Directions ↗</a>
        <ShareButton card={() => placeCard(city, place)} />
      </div>
    </motion.div>
  );
}

/** Google Maps directions to the place by name (so Maps resolves the real landmark or shop), not raw coordinates. */
function directionsUrl(place: Place, city: City) {
  const q = place.mapsQuery ?? `${place.name}, ${place.area}, ${city.name}`;
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}`;
}

function labelFor(kind: string) {
  return ({ fort: "Fort", palace: "Palace", temple: "Temple", dome: "Tomb", tomb: "Tomb", charminar: "Monument", tiers: "Temple", durbar: "Palace", dzong: "Palace", bodhi: "Temple", minar: "Minaret", lotus: "Temple", shrine: "Shrine", geodesic: "Temple", gate: "Gateway", museum: "Museum", station: "Landmark building", facade: "Palace", yantra: "Observatory", statue: "Monument", tank: "Temple tank" } as Record<string, string>)[kind] ?? "Sight";
}
