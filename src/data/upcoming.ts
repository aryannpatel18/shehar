import type { Silhouette } from "@/components/home/Landmarks";

/** Card art and colour for every city shown on the home page, live or coming next. */
export interface CityCard { id: string; name: string; state: string; signature: Silhouette; landmark: string; color: string; live: boolean }

export const CITY_CARDS: CityCard[] = [
  { id: "jaipur", name: "Jaipur", state: "Rajasthan", signature: "facade", landmark: "Hawa Mahal", color: "#e2717f", live: true },
  { id: "vadodara", name: "Vadodara", state: "Gujarat", signature: "palace", landmark: "Laxmi Vilas Palace", color: "#c8553d", live: true },
  { id: "mumbai", name: "Mumbai", state: "Maharashtra", signature: "gate", landmark: "Gateway of India", color: "#2f7fb5", live: true },
  { id: "agra", name: "Agra", state: "Uttar Pradesh", signature: "dome", landmark: "Taj Mahal", color: "#7a6fd0", live: true },
  { id: "delhi", name: "Delhi", state: "Delhi", signature: "minar", landmark: "Qutub Minar", color: "#b5651d", live: true },
  { id: "udaipur", name: "Udaipur", state: "Rajasthan", signature: "palace", landmark: "City Palace", color: "#2a9d8f", live: true },
  { id: "varanasi", name: "Varanasi", state: "Uttar Pradesh", signature: "temple", landmark: "Kashi Vishwanath", color: "#e07a1f", live: true },
  { id: "amritsar", name: "Amritsar", state: "Punjab", signature: "dome", landmark: "Golden Temple", color: "#c99a2e", live: true },
  { id: "goa", name: "Goa", state: "Goa", signature: "facade", landmark: "Basilica of Bom Jesus", color: "#e07a3f", live: true },
  { id: "shimla", name: "Shimla", state: "Himachal Pradesh", signature: "facade", landmark: "Christ Church", color: "#3f8f6a", live: true },
  { id: "dharamshala", name: "Dharamshala", state: "Himachal Pradesh", signature: "temple", landmark: "Tsuglagkhang", color: "#c2452f", live: true },
  { id: "kolkata", name: "Kolkata", state: "West Bengal", signature: "dome", landmark: "Victoria Memorial", color: "#d4a72c", live: true },
  { id: "hyderabad", name: "Hyderabad", state: "Telangana", signature: "minar", landmark: "Charminar", color: "#8e5cc2", live: true },
  { id: "rishikesh", name: "Rishikesh", state: "Uttarakhand", signature: "temple", landmark: "Tera Manzil", color: "#26a69a", live: true },
  { id: "jaisalmer", name: "Jaisalmer", state: "Rajasthan", signature: "fort", landmark: "Jaisalmer Fort", color: "#d99a3e", live: true },
  { id: "jodhpur", name: "Jodhpur", state: "Rajasthan", signature: "fort", landmark: "Mehrangarh", color: "#2f6fb5", live: true },
  { id: "pushkar", name: "Pushkar", state: "Rajasthan", signature: "temple", landmark: "Brahma Temple", color: "#d9534f", live: true },
  { id: "mysuru", name: "Mysuru", state: "Karnataka", signature: "palace", landmark: "Mysore Palace", color: "#c9a227", live: true },
  { id: "hampi", name: "Hampi", state: "Karnataka", signature: "temple", landmark: "Vittala Temple", color: "#b56a3a", live: true },
  { id: "kochi", name: "Kochi", state: "Kerala", signature: "facade", landmark: "Chinese fishing nets", color: "#2a8c6a", live: true },
];
