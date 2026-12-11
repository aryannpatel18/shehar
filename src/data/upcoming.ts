import type { Silhouette } from "@/components/home/Landmarks";

/** Card art and colour for every city shown on the home page, live or coming next. */
export interface CityCard { id: string; name: string; state: string; signature: Silhouette; landmark: string; color: string; live: boolean }

export const CITY_CARDS: CityCard[] = [
  { id: "jaipur", name: "Jaipur", state: "Rajasthan", signature: "facade", landmark: "Hawa Mahal", color: "#e2717f", live: true },
  { id: "vadodara", name: "Vadodara", state: "Gujarat", signature: "palace", landmark: "Laxmi Vilas Palace", color: "#c8553d", live: true },
  { id: "mumbai", name: "Mumbai", state: "Maharashtra", signature: "gate", landmark: "Gateway of India", color: "#2f7fb5", live: true },
  { id: "agra", name: "Agra", state: "Uttar Pradesh", signature: "dome", landmark: "Taj Mahal", color: "#7a6fd0", live: false },
  { id: "delhi", name: "Delhi", state: "Delhi", signature: "minar", landmark: "Qutub Minar", color: "#b5651d", live: false },
  { id: "udaipur", name: "Udaipur", state: "Rajasthan", signature: "palace", landmark: "City Palace", color: "#2a9d8f", live: false },
  { id: "varanasi", name: "Varanasi", state: "Uttar Pradesh", signature: "temple", landmark: "Kashi Vishwanath", color: "#e07a1f", live: false },
  { id: "amritsar", name: "Amritsar", state: "Punjab", signature: "dome", landmark: "Golden Temple", color: "#c99a2e", live: false },
];
