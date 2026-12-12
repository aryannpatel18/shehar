"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState, useSyncExternalStore } from "react";

const sub = (f: () => void) => { window.addEventListener("online", f); window.addEventListener("offline", f); return () => { window.removeEventListener("online", f); window.removeEventListener("offline", f); }; };
/** false while the browser has no connection. */
export const useOnline = () => useSyncExternalStore(sub, () => navigator.onLine, () => true);

/** Registers the service worker (for offline city packs) and shows a note while you're offline. */
export default function ServiceWorker() {
  const online = useOnline();
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    const url = process.env.NODE_ENV === "production" ? "/sw.js" : "/sw.js?dev=1";
    navigator.serviceWorker.register(url, { scope: "/" }).catch(() => {});
  }, []);
  // A fresh note each time the connection drops
  return <OfflineNote key={String(online)} online={online} />;
}

function OfflineNote({ online }: { online: boolean }) {
  const [dismissed, setDismissed] = useState(false);
  return (
    <AnimatePresence>
      {!online && !dismissed && (
        <motion.div role="status" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }}
          className="fixed bottom-4 left-1/2 z-[90] flex w-[min(92vw,460px)] -translate-x-1/2 items-center gap-3 rounded-2xl bg-[#14171c] px-4 py-3 text-[14px] text-white shadow-2xl">
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#f6c453]" />
          <span className="flex-1">You&apos;re offline. Cities you saved for offline still work. <Link href="/offline" className="font-semibold text-[#f6c453] underline">See them</Link></span>
          <button onClick={() => setDismissed(true)} aria-label="Hide" className="text-[18px] leading-none text-white/70">×</button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
