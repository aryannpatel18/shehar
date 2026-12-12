"use client";

import { useSyncExternalStore } from "react";

/**
 * Saved places and wishlists, kept in this browser (localStorage), no account needed.
 * Every saved place sits in one or more lists; the heart puts it in the first list ("Want to go").
 */

export interface SavedList { id: string; name: string }
export interface SavedItem { city: string; place: string; lists: string[]; at: number }
export interface SavedState { lists: SavedList[]; items: SavedItem[] }

const KEY = "shehar.saved.v1";
export const DEFAULT_LIST: SavedList = { id: "want", name: "Want to go" };
const EMPTY: SavedState = { lists: [DEFAULT_LIST], items: [] };

let state: SavedState = EMPTY;
let loaded = false;
const subs = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? "null") as SavedState | null;
    if (raw && Array.isArray(raw.items) && Array.isArray(raw.lists)) {
      state = { lists: raw.lists.some((l) => l.id === DEFAULT_LIST.id) ? raw.lists : [DEFAULT_LIST, ...raw.lists], items: raw.items };
    }
  } catch {
    // A broken entry starts a fresh list rather than breaking the page
  }
  // Keep tabs in step: saving in one tab updates the hearts in another
  window.addEventListener("storage", (e) => {
    if (e.key !== KEY) return;
    loaded = false;
    load();
    subs.forEach((f) => f());
  });
}

function set(next: SavedState) {
  state = next;
  try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* private mode or full: keep it in memory */ }
  subs.forEach((f) => f());
}

const subscribe = (f: () => void) => { load(); subs.add(f); return () => { subs.delete(f); }; };
const snapshot = () => { load(); return state; };

/** The saved places and lists. Empty on the server and on the first render. */
export const useSaved = () => useSyncExternalStore(subscribe, snapshot, () => EMPTY);

export const isSaved = (s: SavedState, city: string, place: string) => s.items.some((i) => i.city === city && i.place === place);

/** Heart: save to "Want to go", or remove from every list. */
export function toggleSaved(city: string, place: string) {
  load();
  if (isSaved(state, city, place)) set({ ...state, items: state.items.filter((i) => !(i.city === city && i.place === place)) });
  else set({ ...state, items: [{ city, place, lists: [DEFAULT_LIST.id], at: Date.now() }, ...state.items] });
}

/** Put a place in a list or take it out. Taking it out of its last list un-saves it. */
export function setInList(city: string, place: string, list: string, on: boolean) {
  load();
  const cur = state.items.find((i) => i.city === city && i.place === place);
  if (!cur) {
    if (on) set({ ...state, items: [{ city, place, lists: [list], at: Date.now() }, ...state.items] });
    return;
  }
  const lists = on ? [...new Set([...cur.lists, list])] : cur.lists.filter((l) => l !== list);
  set({ ...state, items: lists.length ? state.items.map((i) => (i === cur ? { ...i, lists } : i)) : state.items.filter((i) => i !== cur) });
}

export function createList(name: string): string {
  load();
  const id = `l${Date.now().toString(36)}`;
  set({ ...state, lists: [...state.lists, { id, name: name.trim().slice(0, 40) || "My list" }] });
  return id;
}

export function renameList(id: string, name: string) {
  load();
  set({ ...state, lists: state.lists.map((l) => (l.id === id ? { ...l, name: name.trim().slice(0, 40) || l.name } : l)) });
}

/** Delete a list. Places only in that list are un-saved; "Want to go" can't be deleted. */
export function deleteList(id: string) {
  load();
  if (id === DEFAULT_LIST.id) return;
  set({
    lists: state.lists.filter((l) => l.id !== id),
    items: state.items.map((i) => ({ ...i, lists: i.lists.filter((l) => l !== id) })).filter((i) => i.lists.length),
  });
}

/** Add places from a shared link into a new list. */
export function importList(name: string, entries: { city: string; place: string }[]): string {
  const id = createList(name);
  for (const e of entries) setInList(e.city, e.place, id, true);
  return id;
}

/** A shareable link body: "jaipur:amber-fort,hawa-mahal;agra:taj-mahal". */
export function encodeEntries(entries: { city: string; place: string }[]): string {
  const by = new Map<string, string[]>();
  for (const e of entries) by.set(e.city, [...(by.get(e.city) ?? []), e.place]);
  return [...by].map(([c, ps]) => `${c}:${ps.join(",")}`).join(";");
}

export function decodeEntries(s: string): { city: string; place: string }[] {
  return s.split(";").flatMap((part) => {
    const [c, ps] = part.split(":");
    return c && ps ? ps.split(",").filter(Boolean).map((place) => ({ city: c, place })) : [];
  });
}
