import type { Metadata } from "next";
import OfflineView from "@/components/offline/OfflineView";
import ToolHero from "@/components/tools/ToolHero";

export const metadata: Metadata = {
  title: "Offline city packs · Shehar",
  description: "Save a city's 3D map, places, prices and photos so it works without signal.",
};

export default function OfflinePage() {
  return (
    <main className="min-h-dvh bg-[var(--paper)] text-[var(--ink)]">
      <ToolHero current="/offline" eyebrow="Offline city packs" from="#14171c" to="#0f4f5a"
        title={<>No signal? <em className="text-[#f6c453]">No problem.</em></>}
        blurb="Forts on hilltops, ghats, mountain roads: the places worth seeing often have the worst network. Save a city before you go." />
      <OfflineView />
    </main>
  );
}
