import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Explorer from "@/components/Explorer";
import { CITIES, getCity } from "@/data";

export function generateStaticParams() {
  return CITIES.map((c) => ({ city: c.id }));
}

export async function generateMetadata({ params }: PageProps<"/[city]">): Promise<Metadata> {
  const { city } = await params;
  const c = getCity(city);
  if (!c) return {};
  return {
    title: `${c.name} street food, sights and trip planner · Shehar`,
    description: `Explore ${c.name} on a 3D map: famous street food with prices, ${c.places.filter((p) => p.kind === "sight").length} sights with ticket prices, and a day-by-day trip planner.`,
  };
}

export default async function CityPage({ params }: PageProps<"/[city]">) {
  const { city } = await params;
  if (!getCity(city)) notFound();
  return (
    <Suspense>
      <Explorer cityId={city} />
    </Suspense>
  );
}
