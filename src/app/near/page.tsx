import type { Metadata } from "next";
import { Suspense } from "react";
import NearView from "@/components/near/NearView";
import ToolHero from "@/components/tools/ToolHero";

export const metadata: Metadata = {
  title: "Near me now · street food, cafes and sights close by · Shehar",
  description: "The closest street food, cafes, sights and hidden gems to where you are, with walking times and what's open now.",
};

export default function NearPage() {
  return (
    <main className="min-h-dvh bg-[var(--paper)] text-[var(--ink)]">
      <ToolHero current="/near" eyebrow="Near me now" from="#0b6fb8" to="#13a39a"
        title={<>What&apos;s <em className="text-[#ffe08a]">close by</em>, right now</>}
        blurb="Hungry, or killing an hour? See the nearest stalls, cafes, sights and hidden gems, how far they are on foot, and whether they're open." />
      <Suspense><NearView /></Suspense>
    </main>
  );
}
