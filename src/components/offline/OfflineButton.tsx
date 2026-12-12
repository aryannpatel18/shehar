"use client";

import { useState } from "react";
import type { City } from "@/data/types";
import { downloadPack, offlineSupported, removePack, usePacks } from "@/lib/offline";

/** Save a city for offline use, with a progress ring. `chip` fits the city shortcut row; `full` is for the packs page. */
export default function OfflineButton({ city, variant = "chip" }: { city: City; variant?: "chip" | "full" }) {
  const packs = usePacks();
  const ready = !!packs[city.id];
  const [progress, setProgress] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const start = async () => {
    if (!offlineSupported()) { setError("This browser can't save maps offline."); return; }
    setError(null); setProgress(0);
    try { await downloadPack(city, setProgress); }
    catch (e) { setError(e instanceof Error && e.message.startsWith("Reload") ? e.message : "Download stopped. Check your connection and try again."); }
    finally { setProgress(null); }
  };

  const ring = progress != null && (
    <svg viewBox="0 0 20 20" className="h-4 w-4 -rotate-90" aria-hidden>
      <circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" strokeOpacity=".25" strokeWidth="3" />
      <circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray={`${progress * 50.3} 50.3`} strokeLinecap="round" />
    </svg>
  );
  const icon = <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{ready ? <path d="M5 12.5l4.5 4.5L19 7.5" /> : <path d="M12 4v11M7 10.5l5 5 5-5M5 20h14" />}</svg>;
  const label = progress != null ? `Saving ${Math.round(progress * 100)}%` : ready ? "Offline ready" : "Save offline";

  if (variant === "chip") {
    return (
      <span className="relative shrink-0">
        <button onClick={ready || progress != null ? undefined : start} title={error ?? (ready ? "This city works without signal" : "Download this city's map, places and photos")}
          className={`flex min-h-10 items-center gap-2 rounded-full px-3.5 text-[14px] font-semibold whitespace-nowrap ring-1 ring-black/5 transition-transform active:scale-95 ${ready ? "bg-[#14171c] text-[#f6c453]" : "bg-[#fff1cc] text-[#7a4b00]"}`}>
          {ring || icon}{error ? "Try again" : label}
        </button>
      </span>
    );
  }
  return (
    <div className="flex flex-wrap items-center gap-2">
      {ready && progress == null ? (
        <>
          <button onClick={start} className="btn-ghost !min-h-10 !px-4 !text-[14px]">Update</button>
          <button onClick={() => removePack(city)} className="!min-h-10 px-2 text-[14px] font-medium text-[var(--mute)] hover:text-[var(--accent)]">Remove</button>
        </>
      ) : (
        <button onClick={progress == null ? start : undefined} className="btn-primary !min-h-10 !px-4 !text-[14px]">{ring || icon}{label}</button>
      )}
      {error && <p className="w-full text-[13px] text-[#a3361b]">{error}</p>}
    </div>
  );
}
