"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useId, useRef, useState } from "react";

export interface Option<T extends string> { value: T; label: string; hint?: string }

/** A labelled menu button: shows the current choice, opens a list of options. Keyboard: arrows, Enter, Escape. */
export default function Dropdown<T extends string>({ label, value, options, onChange, align = "left" }: { label: string; value: T; options: Option<T>[]; onChange: (v: T) => void; align?: "left" | "right" }) {
  const [open, setOpen] = useState(false);
  const [at, setAt] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const id = useId();
  const current = options.find((o) => o.value === value) ?? options[0];

  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);

  const choose = (v: T) => { onChange(v); setOpen(false); };
  const key = (e: React.KeyboardEvent) => {
    if (!open && (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ")) { e.preventDefault(); setAt(options.indexOf(current)); setOpen(true); return; }
    if (!open) return;
    if (e.key === "Escape") { setOpen(false); }
    else if (e.key === "ArrowDown") { e.preventDefault(); setAt((i) => (i + 1) % options.length); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setAt((i) => (i - 1 + options.length) % options.length); }
    else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choose(options[at].value); }
  };

  return (
    <div ref={box} className="relative min-w-0">
      <button type="button" aria-haspopup="listbox" aria-expanded={open} aria-controls={id} onClick={() => { setAt(options.indexOf(current)); setOpen((o) => !o); }} onKeyDown={key}
        className={`flex h-11 w-full min-w-0 items-center gap-2 rounded-xl border bg-[var(--card)] pr-3 pl-3.5 text-left transition-colors ${open ? "border-[var(--ink)]" : "border-[var(--line2)] hover:border-[var(--ink2)]"}`}>
        <span className="flex min-w-0 flex-1 flex-col leading-tight">
          <span className="text-[10.5px] font-semibold tracking-[.12em] text-[var(--mute)] uppercase">{label}</span>
          <span className="truncate text-[14px] font-medium text-[var(--ink)]">{current.label}</span>
        </span>
        <svg viewBox="0 0 20 20" aria-hidden className={`h-4 w-4 shrink-0 text-[var(--mute)] transition-transform ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m5 8 5 5 5-5" /></svg>
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul id={id} role="listbox" aria-label={label} initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.16 }}
            className={`absolute top-[calc(100%+6px)] z-40 min-w-full overflow-hidden rounded-2xl bg-[var(--card)] py-1.5 shadow-[0_24px_50px_-18px_rgba(12,58,66,.5)] ring-1 ring-[var(--line)] ${align === "right" ? "right-0" : "left-0"}`}>
            {options.map((o, i) => (
              <li key={o.value} role="option" aria-selected={o.value === value} onPointerEnter={() => setAt(i)} onClick={() => choose(o.value)}
                className={`flex cursor-pointer items-center justify-between gap-6 px-4 py-2.5 text-[14px] whitespace-nowrap ${i === at ? "bg-[var(--paper2)]" : ""}`}>
                <span className={o.value === value ? "font-semibold" : ""}>{o.label}</span>
                <span className="flex items-center gap-2 text-[12.5px] text-[var(--mute)]">{o.hint}{o.value === value && <span className="text-[var(--accent)]">✓</span>}</span>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
