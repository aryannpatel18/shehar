"use client";

import { motion, useReducedMotion } from "framer-motion";
import { createContext } from "react";
import { isSaved, toggleSaved, useSaved } from "@/lib/saved";

const PATH = "M12 20.6s-7.6-4.6-9.4-9.6C1.4 7.6 3.6 4.4 7 4.4c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 3.4 0 5.6 3.2 4.4 6.6-1.8 5-9.4 9.6-9.4 9.6z";

export function HeartIcon({ on, className = "h-[18px] w-[18px]" }: { on: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path d={PATH} fill={on ? "#ff3d6e" : "none"} stroke={on ? "#ff3d6e" : "currentColor"} strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

/** Round heart button that saves a place to "Want to go". Sits on cards and the place page. */
export default function Heart({ city, place, name, size = "md", className = "" }: { city: string; place: string; name: string; size?: "sm" | "md" | "lg"; className?: string }) {
  const saved = useSaved();
  const on = isSaved(saved, city, place);
  const reduce = useReducedMotion();
  const box = size === "sm" ? "h-8 w-8" : size === "lg" ? "h-12 w-12" : "h-9 w-9";
  return (
    <button type="button" aria-pressed={on} aria-label={on ? `Remove ${name} from saved` : `Save ${name}`} title={on ? "Saved" : "Save"}
      onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleSaved(city, place); }}
      className={`grid ${box} shrink-0 place-items-center rounded-full bg-white/95 text-[var(--ink)] shadow-[0_4px_14px_-4px_rgba(0,0,0,.35)] ring-1 ring-black/5 transition-transform active:scale-90 ${className}`}>
      <motion.span key={String(on)} initial={reduce || !on ? false : { scale: 0.4 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 520, damping: 14 }} className="grid place-items-center">
        <HeartIcon on={on} className={size === "lg" ? "h-[22px] w-[22px]" : "h-[18px] w-[18px]"} />
      </motion.span>
    </button>
  );
}

/** The city whose places are on screen, so place cards know where their heart saves to. */
export const CityIdContext = createContext<string | null>(null);
