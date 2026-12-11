import type { Place } from "@/data/types";

export type Group = "food" | "cafe" | "sight";
export const groupOf = (p: Place): Group => (p.kind === "sight" ? "sight" : p.style === "cafe" ? "cafe" : "food");

/** Card colours per kind: tile background, deeper shade, and the tag text colour that passes AA on white. */
export const KIND: Record<Group, { label: string; bg: string; deep: string; text: string }> = {
  food: { label: "Street food", bg: "#f06a4a", deep: "#c23a1e", text: "#b4321a" },
  cafe: { label: "Cafe", bg: "#2bb0a8", deep: "#0f7b78", text: "#0c6e6b" },
  sight: { label: "Sight", bg: "#f2b33d", deep: "#c98208", text: "#8a5a00" },
};

export const priceText = (p: Place) => (p.cost == null ? "Price unknown" : p.cost === 0 ? "Free" : `₹${p.cost.toLocaleString("en-IN")}`);
