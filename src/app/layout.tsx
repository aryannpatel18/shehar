import type { Metadata } from "next";
import { Instrument_Serif, Inter_Tight } from "next/font/google";
import "./globals.css";
import ServiceWorker from "@/components/offline/ServiceWorker";

const display = Instrument_Serif({ variable: "--font-display", subsets: ["latin"], weight: "400", style: ["normal", "italic"] });
const text = Inter_Tight({ variable: "--font-text", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Shehar · street food, sights and trip plans on a 3D city map",
  description: "Explore Indian cities on a 3D map: famous street food with prices, forts, palaces and temples with ticket prices, and a day-by-day trip planner.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable} h-full antialiased`}>
      <head>
        <link rel="preconnect" href="https://tiles.openfreemap.org" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://s3.amazonaws.com" />
      </head>
      <body className="min-h-full bg-[var(--paper)]">{children}<ServiceWorker /></body>
    </html>
  );
}
