import type { Silhouette } from "@/components/home/Landmarks";

/** Card art and colour for every city shown on the home page, live or coming next. */
export interface CityCard { id: string; name: string; state: string; signature: Silhouette; landmark: string; color: string; live: boolean }

export const CITY_CARDS: CityCard[] = [
  { id: "jaipur", name: "Jaipur", state: "Rajasthan", signature: "facade", landmark: "Hawa Mahal", color: "#9c5a52", live: true },
  { id: "vadodara", name: "Vadodara", state: "Gujarat", signature: "palace", landmark: "Laxmi Vilas Palace", color: "#7e3f2c", live: true },
  { id: "mumbai", name: "Mumbai", state: "Maharashtra", signature: "gate", landmark: "Gateway of India", color: "#2c4756", live: true },
  { id: "agra", name: "Agra", state: "Uttar Pradesh", signature: "dome", landmark: "Taj Mahal", color: "#5a5570", live: true },
  { id: "delhi", name: "Delhi", state: "Delhi", signature: "minar", landmark: "Qutub Minar", color: "#6e4a2c", live: true },
  { id: "udaipur", name: "Udaipur", state: "Rajasthan", signature: "palace", landmark: "City Palace", color: "#2d5654", live: true },
  { id: "varanasi", name: "Varanasi", state: "Uttar Pradesh", signature: "temple", landmark: "Kashi Vishwanath", color: "#8a5a2b", live: true },
  { id: "amritsar", name: "Amritsar", state: "Punjab", signature: "dome", landmark: "Golden Temple", color: "#7c6630", live: true },
  { id: "goa", name: "Goa", state: "Goa", signature: "facade", landmark: "Basilica of Bom Jesus", color: "#8a4b2a", live: true },
  { id: "shimla", name: "Shimla", state: "Himachal Pradesh", signature: "facade", landmark: "Christ Church", color: "#3f5e4e", live: true },
  { id: "dharamshala", name: "Dharamshala", state: "Himachal Pradesh", signature: "temple", landmark: "Tsuglagkhang", color: "#7a3a2c", live: true },
  { id: "kolkata", name: "Kolkata", state: "West Bengal", signature: "dome", landmark: "Victoria Memorial", color: "#6b5a2e", live: true },
  { id: "hyderabad", name: "Hyderabad", state: "Telangana", signature: "minar", landmark: "Charminar", color: "#5a3f73", live: true },
  { id: "rishikesh", name: "Rishikesh", state: "Uttarakhand", signature: "temple", landmark: "Tera Manzil", color: "#2c6660", live: true },
];
