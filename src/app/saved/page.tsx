import type { Metadata } from "next";
import { Suspense } from "react";
import SavedView from "@/components/saved/SavedView";
import ToolHero from "@/components/tools/ToolHero";

export const metadata: Metadata = {
  title: "Saved places and wishlists · Shehar",
  description: "Your saved sights, street food and cafes across Indian cities, in lists you can share on WhatsApp.",
};

export default function SavedPage() {
  return (
    <main className="min-h-dvh bg-[var(--paper)] text-[var(--ink)]">
      <ToolHero current="/saved" eyebrow="Saved places" from="#d6336c" to="#7a2f8f"
        title={<>Your <em className="text-[#ffd27a]">wishlists</em></>}
        blurb="Every place you hearted, grouped by city. Make lists for each trip and send them to the people you travel with." />
      <Suspense><SavedView /></Suspense>
    </main>
  );
}
