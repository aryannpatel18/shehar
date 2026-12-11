import type { City } from "../types";

const HIKE = "pinkcitypost.com, rates from 1 Jan 2026";

export const jaipur: City = {
  id: "jaipur",
  name: "Jaipur",
  state: "Rajasthan",
  tagline: "Pink city forts, bazaars and kachori",
  center: [75.822, 26.935],
  zoom: 12.6,
  bearing: -8,
  hills: true,
  accent: "#e07a8b",
  places: [
    { id: "amber-fort", kind: "sight", wiki: "Amer Fort", name: "Amber Fort", area: "Amer, 11 km north", ll: [26.9855, 75.8513], price: "₹200 Indians, ₹1,000 foreign visitors", cost: 200, verified: true, source: HIKE, hours: "8 am to 5:30 pm, light show in the evening", closed: [], minutes: 150, priority: 5, tags: ["heritage"], model: { kind: "fort", size: 260, rotation: 10, color: "#e0b070" }, description: "Hilltop fort-palace of honey sandstone with the mirror-walled Sheesh Mahal above Maota lake." },
    { id: "hawa-mahal", kind: "sight", wiki: "Hawa Mahal", name: "Hawa Mahal", area: "Badi Chaupar", ll: [26.9239, 75.8267], price: "₹100 Indians, ₹600 foreign visitors", cost: 100, verified: true, source: HIKE, hours: "9 am to 5 pm", closed: [], minutes: 45, priority: 5, tags: ["heritage"], model: { kind: "facade", size: 90, rotation: 45, color: "#e58b7a" }, description: "The pink honeycomb facade of 953 small windows built so royal women could watch the street." },
    { id: "city-palace", kind: "sight", wiki: "City Palace, Jaipur", name: "City Palace", area: "Walled city", ll: [26.9258, 75.8237], price: "Ticket price not verified", cost: null, verified: false, hours: "Timings not verified", closed: [], minutes: 90, priority: 4, tags: ["heritage", "museums"], model: { kind: "palace", size: 130, color: "#e8c07a" }, description: "Royal courtyards, the four seasonal gates of Pritam Niwas Chowk and a textile museum." },
    { id: "jantar-mantar", kind: "sight", wiki: "Jantar Mantar, Jaipur", name: "Jantar Mantar", area: "Next to City Palace", ll: [26.9248, 75.8246], price: "₹100 Indians, ₹600 foreign visitors", cost: 100, verified: true, source: HIKE, hours: "9 am to 4:30 pm", closed: [], minutes: 45, priority: 4, tags: ["heritage", "museums"], model: { kind: "yantra", size: 50, color: "#e9d3a8" }, description: "UNESCO-listed 18th-century observatory with a sundial that is accurate to two seconds." },
    { id: "albert-hall", kind: "sight", wiki: "Albert Hall Museum", skipPhotos: ["Swinton", "Jacob"], name: "Albert Hall Museum", area: "Ram Niwas Bagh", ll: [26.9116, 75.8195], price: "₹100 Indians, ₹600 foreign visitors", cost: 100, verified: true, source: HIKE, hours: "Day and evening", closed: [], minutes: 60, priority: 3, tags: ["museums"], model: { kind: "museum", size: 70, color: "#e8c07a" }, description: "Indo-Saracenic museum that glows after dark. Home to an Egyptian mummy." },
    { id: "nahargarh", kind: "sight", wiki: "Nahargarh Fort", name: "Nahargarh Fort", area: "Aravalli ridge", ll: [26.9375, 75.8155], price: "₹100 Indians, ₹600 foreign visitors", cost: 100, verified: true, source: HIKE, hours: "Day, best for sunset", closed: [], minutes: 90, priority: 4, tags: ["heritage", "nature"], evening: true, model: { kind: "fort", size: 180, rotation: -20, color: "#d9a066" }, description: "Ridge-top fort with the best sunset view over the pink city." },
    { id: "jal-mahal", kind: "sight", wiki: "Jal Mahal", skipPhotos: ["Gaitor"], name: "Jal Mahal (viewpoint)", area: "Man Sagar lake", ll: [26.9535, 75.846], price: "Free from the promenade", cost: 0, verified: false, hours: "Open all day", closed: [], minutes: 20, priority: 3, tags: ["nature", "heritage"], model: { kind: "palace", size: 50, color: "#e2b47c" }, description: "The water palace floating in Man Sagar lake, seen from the roadside promenade." },
    { id: "birla-mandir", kind: "sight", wiki: "Birla Mandir, Jaipur", name: "Birla Mandir", area: "Tilak Nagar", ll: [26.8921, 75.8155], price: "Free", cost: 0, verified: false, hours: "Timings not verified", closed: [], minutes: 40, priority: 3, tags: ["spiritual"], model: { kind: "temple", size: 50, color: "#f4f1ea" }, description: "White marble Lakshmi Narayan temple, beautiful when lit at night." },
    { id: "rawat-kachori", kind: "food", name: "Rawat Mishthan Bhandar", area: "Sindhi Camp", ll: [26.9205, 75.8005], price: "Price not verified", cost: 50, verified: false, hours: "Morning to night", closed: [], minutes: 25, meals: ["b", "s"], tags: ["food"], description: "The pyaaz kachori everybody queues for." },
    { id: "lmb", kind: "food", name: "LMB (Laxmi Mishthan Bhandar)", area: "Johari Bazaar", ll: [26.9222, 75.8262], price: "Price not verified", cost: 300, verified: false, hours: "Timings not verified", closed: [], minutes: 60, meals: ["l"], tags: ["food"], description: "Old-school Rajasthani thali and ghewar since the 1950s." },
    { id: "masala-chowk", kind: "food", name: "Masala Chowk", area: "Ram Niwas Bagh", ll: [26.9122, 75.818], price: "Small entry fee; dishes priced per stall (not verified)", cost: 150, verified: false, hours: "Evenings", closed: [], minutes: 45, meals: ["l", "s"], tags: ["food"], description: "Open-air food court that gathers the city's famous street stalls in one place." },
    { id: "lassiwala", kind: "food", name: "Lassiwala", area: "MI Road", ll: [26.9165, 75.812], price: "Price not verified", cost: 60, verified: false, hours: "Mornings until sold out", closed: [], minutes: 15, meals: ["b", "s"], tags: ["food"], description: "Thick lassi in a clay kulhad. Look for the original at shop 312." },
  ],
};
