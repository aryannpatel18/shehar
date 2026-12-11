"use client";

import dynamic from "next/dynamic";
import type { ComponentProps } from "react";
import type FlyMapType from "./FlyMap";

// MapLibre only runs in the browser, and its code loads after the hero has drawn
const FlyMap = dynamic(() => import("./FlyMap"), {
  ssr: false,
  loading: () => <div className="h-[min(92svh,860px)] min-h-[560px] w-full bg-[#0c3a42]" />,
});

export default function FlyMapLazy(props: ComponentProps<typeof FlyMapType>) {
  return <FlyMap {...props} />;
}
