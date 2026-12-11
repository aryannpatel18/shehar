"use client";

import { motion } from "framer-motion";
import type { City, Place } from "@/data/types";
import { WEEKDAYS } from "@/lib/planner";
import Gallery from "./Gallery";

export default function PlaceDetail({ city, place, onBack, onPlan }: { city: City; place: Place; onBack: () => void; onPlan: () => void }) {
  const food = place.kind === "food";
  return (
    <motion.div key={place.id} initial={{ x: 40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -40, opacity: 0 }} transition={{ type: "spring", stiffness: 260, damping: 26 }}>
      <button onClick={onBack} className="min-h-11 font-bold text-[var(--mute)] hover:text-[var(--ink)]">← All places</button>
      <div>
        <span className="rounded-lg px-2 py-0.5 text-[13px] font-bold" style={{ background: food ? "var(--food)" : "var(--sight)", color: food ? "#fff" : "#3a2600" }}>
          {food ? (place.style === "cafe" ? "Cafe" : "Street food") : place.label ?? (place.model ? labelFor(place.model.kind) : "Sight")}
        </span>
      </div>
      <h2 className="font-display mt-2 text-[32px] leading-[1.05] tracking-tight">{place.name}</h2>
      <p className="text-[var(--mute)]">{place.area}, {city.name}</p>
      {place.wiki && <Gallery title={place.wiki} name={place.name} skip={place.skipPhotos} />}
      <p className="mt-3">{place.description}</p>
      <dl className="mt-4 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2 text-[15px]">
        <dt className="text-[var(--mute)]">Price</dt>
        <dd>
          {place.price}
          <br />
          <span className={`mt-1 inline-flex rounded-md px-2 text-[13px] ${place.verified ? "bg-emerald-600/15 text-emerald-800" : "bg-amber-400/30 text-amber-900"}`}>
            {place.verified ? `Found in published listings${place.source ? ` (${place.source})` : ""}` : "Not verified yet"}
          </span>
        </dd>
        <dt className="text-[var(--mute)]">Hours</dt>
        <dd>{place.hours}</dd>
        {place.closed.length > 0 && (<><dt className="text-[var(--mute)]">Closed</dt><dd>{place.closed.map((d) => WEEKDAYS[d]).join(", ")}</dd></>)}
        <dt className="text-[var(--mute)]">Time</dt>
        <dd>About {place.minutes >= 120 ? `${Math.round(place.minutes / 60)} hours` : `${place.minutes} minutes`}</dd>
      </dl>
      <div className="mt-5 flex flex-wrap gap-2.5">
        <button onClick={onPlan} className="btn-primary">Plan a trip with this</button>
        <a className="btn-ghost" target="_blank" rel="noopener" href={directionsUrl(place, city)}>Directions ↗</a>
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
  return ({ fort: "Fort", palace: "Palace", temple: "Temple", dome: "Tomb", tomb: "Tomb", minar: "Minaret", lotus: "Temple", shrine: "Shrine", geodesic: "Temple", gate: "Gateway", museum: "Museum", station: "Landmark building", facade: "Palace", yantra: "Observatory", statue: "Monument", tank: "Temple tank" } as Record<string, string>)[kind] ?? "Sight";
}
