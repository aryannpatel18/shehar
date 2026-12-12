"use client";

import dynamic from "next/dynamic";
import type { PlanCity } from "@/lib/planData";

// The planner reads the address bar and saved trips straight away, so it renders only in the browser
const TripPlanner = dynamic(() => import("./TripPlanner"), {
  ssr: false,
  loading: () => (
    <main className="min-h-dvh bg-[var(--paper)]">
      <div className="h-16 border-b border-[var(--line)]" />
      <div className="mx-auto max-w-[1000px] px-[max(5vw,18px)] pt-10">
        <p className="eyebrow">Trip planner</p>
        <h1 className="font-display mt-3 max-w-[16ch] text-[clamp(44px,7vw,88px)] leading-[0.95] tracking-[-0.025em]">Build your own India trip</h1>
      </div>
    </main>
  ),
});

export default function PlannerLazy({ cities }: { cities: PlanCity[] }) {
  return <TripPlanner cities={cities} />;
}
