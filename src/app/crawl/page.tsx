import type { Metadata } from "next";
import { Suspense } from "react";
import CrawlView from "@/components/crawl/CrawlView";
import ToolHero from "@/components/tools/ToolHero";

export const metadata: Metadata = {
  title: "Street food crawl builder · Shehar",
  description: "Pick a city, a time and a budget. Get a walkable street food route with what to order at each stall and what it costs.",
};

export default function CrawlPage() {
  return (
    <main className="min-h-dvh bg-[var(--paper)] text-[var(--ink)]">
      <ToolHero current="/crawl" eyebrow="Street food crawl" from="#e8553f" to="#b0306a"
        title={<>Eat your way <em className="text-[#ffe08a]">across town</em></>}
        blurb="Set a budget and how many stops you can manage. We pick stalls that are open, close together and famous for something, and tell you what to order." />
      <Suspense><CrawlView /></Suspense>
    </main>
  );
}
