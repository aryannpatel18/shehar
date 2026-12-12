import type { Metadata } from "next";
import PlannerLazy from "@/components/plan/PlannerLazy";
import { planCities } from "@/lib/planData";

export const metadata: Metadata = {
  title: "Trip planner · Shehar",
  description: "Plan a trip across India: pick cities, days, budget, travel style and interests, and get an hour-by-hour plan with food stops, transfers between cities and a cost estimate. Drag to change it, then save or share.",
};

export default function PlanPage() {
  return <PlannerLazy cities={planCities()} />;
}
