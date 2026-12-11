import type { Silhouette } from "@/components/home/Landmarks";

/** Card art and colour for every city shown on the home page, live or coming next. */
export interface CityCard { id: string; name: string; state: string; signature: Silhouette; landmark: string; color: string; live: boolean }

export const CITY_CARDS: CityCard[] = [
  { id: "jaipur", name: "Jaipur", state: "Rajasthan", signature: "facade", landmark: "Hawa Mahal", color: "#9c5a52", live: true },
  { id: "vadodara", name: "Vadodara", state: "Gujarat", signature: "palace", landmark: "Laxmi Vilas Palace", color: "#7e3f2c", live: true },
  { id: "mumbai", name: "Mumbai", state: "Maharashtra", signature: "gate", landmark: "Gateway of India", color: "#2c4756", live: true },
  { id: "agra", name: "Agra", state: "Uttar Pradesh", signature: "dome", landmark: "Taj Mahal", color: "#5a5570", live: false },
  { id: "delhi", name: "Delhi", state: "Delhi", signature: "minar", landmark: "Qutub Minar", color: "#6e4a2c", live: false },
  { id: "udaipur", name: "Udaipur", state: "Rajasthan", signature: "palace", landmark: "City Palace", color: "#2d5654", live: false },
  { id: "varanasi", name: "Varanasi", state: "Uttar Pradesh", signature: "temple", landmark: "Kashi Vishwanath", color: "#8a5a2b", live: false },
  { id: "amritsar", name: "Amritsar", state: "Punjab", signature: "dome", landmark: "Golden Temple", color: "#7c6630", live: false },
];
