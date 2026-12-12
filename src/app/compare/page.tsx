import type { Metadata } from "next";
import { Suspense } from "react";
import CompareView from "@/components/compare/CompareView";
import ToolHero from "@/components/tools/ToolHero";
import { compareCities } from "@/lib/compare";

export const metadata: Metadata = {
  title: "Compare two cities · cost, weather and vibe · Shehar",
  description: "Put two Indian cities side by side: what a day costs, the weather in any month, festivals, food and the feel of the place.",
};

export default function ComparePage() {
  const cities = compareCities();
  return (
    <main className="min-h-dvh bg-[var(--paper)] text-[var(--ink)]">
      <ToolHero current="/compare" eyebrow="Compare two cities" from="#3a2fb8" to="#0f6e78"
        title={<>This city <em className="text-[#ffd27a]">or that one?</em></>}
        blurb="Cost per day, the weather in the month you can travel, festivals, food and the feel of each place, side by side." />
      <Suspense><CompareView cities={cities} /></Suspense>
    </main>
  );
}
