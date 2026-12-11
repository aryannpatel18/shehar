import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Explorer from "@/components/Explorer";
import { CITIES, getCity } from "@/data";

// The city page reads ?place= and ?tab= on the client, so navigations to it are not expected to be instant
export const instant = false;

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

export default function CityPage({ params }: PageProps<"/[city]">) {
  // Params are read inside Suspense so the page shell can prerender (Cache Components)
  return (
    <Suspense>
      <CityExplorer params={params} />
    </Suspense>
  );
}

async function CityExplorer({ params }: { params: PageProps<"/[city]">["params"] }) {
  const { city } = await params;
  if (!getCity(city)) notFound();
  return <Explorer cityId={city} />;
}
