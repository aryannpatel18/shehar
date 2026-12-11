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
  { id: "goa", name: "Goa", state: "Goa", signature: "beach", landmark: "Beaches and old churches", color: "#e07a3f", live: true },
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
  { id: "munnar", name: "Munnar", state: "Kerala", signature: "temple", landmark: "Tea estates", color: "#3a9a5b", live: true },
  { id: "alappuzha", name: "Alappuzha", state: "Kerala", signature: "facade", landmark: "Houseboats", color: "#1f8a9e", live: true },
  { id: "ooty", name: "Ooty", state: "Tamil Nadu", signature: "station", landmark: "Nilgiri Railway", color: "#4f8a3c", live: true },
  { id: "puducherry", name: "Puducherry", state: "Puducherry", signature: "facade", landmark: "White Town", color: "#e3a018", live: true },
  { id: "darjeeling", name: "Darjeeling", state: "West Bengal", signature: "station", landmark: "Toy train", color: "#3f7f6a", live: true },
  { id: "gangtok", name: "Gangtok", state: "Sikkim", signature: "temple", landmark: "Enchey Monastery", color: "#d1495b", live: true },
  { id: "manali", name: "Manali", state: "Himachal Pradesh", signature: "temple", landmark: "Hadimba Temple", color: "#2e7d5b", live: true },
  { id: "leh", name: "Leh", state: "Ladakh", signature: "palace", landmark: "Leh Palace", color: "#c98a3a", live: true },
  { id: "srinagar", name: "Srinagar", state: "Jammu and Kashmir", signature: "facade", landmark: "Dal Lake", color: "#2b7bb9", live: true },
  { id: "khajuraho", name: "Khajuraho", state: "Madhya Pradesh", signature: "temple", landmark: "Kandariya Mahadev", color: "#c0603a", live: true },
  { id: "bodh-gaya", name: "Bodh Gaya", state: "Bihar", signature: "temple", landmark: "Mahabodhi Temple", color: "#d4a017", live: true },
  { id: "mount-abu", name: "Mount Abu", state: "Rajasthan", signature: "temple", landmark: "Dilwara Temples", color: "#8a5cb8", live: true },
];

/** Most-visited first; the home page's "Popular cities" rail shows these in this order. */
export const POPULAR = ["goa", "jaipur", "delhi", "mumbai", "agra", "udaipur", "varanasi", "manali", "kochi", "rishikesh", "amritsar", "hyderabad", "shimla", "kolkata"];

export type Region = "North" | "West" | "South" | "East" | "Mountains";
export const REGIONS: Region[] = ["North", "West", "South", "East", "Mountains"];

/** Region of each city, for the "All cities" filter. Cities not listed show under All only. */
export const REGION: Record<string, Region> = {
  delhi: "North", agra: "North", varanasi: "North", amritsar: "North", rishikesh: "North", khajuraho: "North",
  jaipur: "West", udaipur: "West", vadodara: "West", mumbai: "West", goa: "West", jaisalmer: "West", jodhpur: "West", pushkar: "West", "mount-abu": "West",
  hyderabad: "South", mysuru: "South", hampi: "South", kochi: "South", munnar: "South", alappuzha: "South", ooty: "South", puducherry: "South",
  kolkata: "East", "bodh-gaya": "East", darjeeling: "East", gangtok: "East",
  shimla: "Mountains", dharamshala: "Mountains", manali: "Mountains", leh: "Mountains", srinagar: "Mountains",
};
