import type { City } from "../types";

export const srinagar: City = {
  id: "srinagar",
  name: "Srinagar",
  state: "Jammu and Kashmir",
  tagline: "Dal Lake shikaras and Mughal gardens",
  center: [74.85, 34.1],
  zoom: 12.6,
  bearing: 0,
  accent: "#2f8fb3",
  hills: true,
  places: [
    { id: "dal-lake", kind: "sight", label: "Lake", priority: 5, wiki: "Dal Lake", skipPhotos: ["Nelumbo"], name: "Dal Lake", area: "Boulevard Road", ll: [34.09, 74.86], price: "Free; shikara rides extra", cost: 0, verified: true, source: "india-guide.in, 2026", hours: "Open 24/7", closed: [], minutes: 120, tags: ["nature", "heritage"], evening: true, description: "Houseboats, floating gardens and shikaras on the city's great lake." },
    { id: "shalimar", kind: "sight", label: "Mughal garden", priority: 5, wiki: "Shalimar Bagh, Srinagar", name: "Shalimar Bagh", area: "Shalimar", ll: [34.14952, 74.87292], price: "₹20 Indians, ₹300 foreign visitors", cost: 20, verified: true, source: "india-guide.in, 2026", hours: "10 am to 5 pm", closed: [], minutes: 75, tags: ["heritage", "nature"], description: "Jahangir's terraced garden of fountains and chinar trees." },
    { id: "nishat", kind: "sight", label: "Mughal garden", priority: 5, wiki: "Nishat Bagh", name: "Nishat Bagh", area: "Nishat", ll: [34.125, 74.88], price: "₹20 Indians, ₹300 foreign visitors", cost: 20, verified: true, source: "india-guide.in, 2026", hours: "10 am to 5 pm", closed: [], minutes: 75, tags: ["heritage", "nature"], description: "Twelve terraces dropping to the lake, the largest Mughal garden." },
    { id: "chashme-shahi", kind: "sight", label: "Mughal garden", priority: 3, wiki: "Chashme Shahi", name: "Chashme Shahi", area: "Zabarwan hills", ll: [34.087, 74.886], price: "₹10 Indians, ₹150 foreign visitors", cost: 10, verified: true, source: "india-guide.in, 2026", hours: "10 am to 5 pm", closed: [], minutes: 45, tags: ["heritage", "nature"], description: "Small Mughal garden around a spring." },
    { id: "pari-mahal", kind: "sight", label: "Palace ruins", priority: 4, wiki: "Pari Mahal", name: "Pari Mahal", area: "Zabarwan hills", ll: [34.08119, 74.87715], price: "₹20 Indians, ₹300 foreign visitors", cost: 20, verified: true, source: "india-guide.in, 2026", hours: "10 am to 5 pm", closed: [], minutes: 45, tags: ["heritage"], evening: true, model: { kind: "palace", size: 90, color: "#b8a47c", clear: 70 }, view: { bearing: 0, pitch: 40 }, description: "Terraced ruins of a Mughal school of astronomy above the lake." },
    { id: "hazratbal", kind: "sight", label: "Shrine", priority: 4, wiki: "Hazratbal Shrine", skipPhotos: ["Manzoor", "Moi-e-Muqaddas"], name: "Hazratbal Shrine", area: "Hazratbal", ll: [34.129, 74.842], price: "Free", cost: 0, verified: true, source: "india-guide.in, 2026", hours: "Open daily", closed: [], minutes: 30, tags: ["spiritual", "heritage"], model: { kind: "dome", size: 70, color: "#f4f1ea" }, description: "White marble shrine on the lakeshore." },
    { id: "shankaracharya", kind: "sight", priority: 4, wiki: "Shankaracharya Temple", skipPhotos: ["Plan_by", "Annotated_illustration"], name: "Shankaracharya Temple", area: "Takht-e-Suleiman hill", ll: [34.07893, 74.84362], price: "Free", cost: 0, verified: true, source: "india-guide.in, 2026", hours: "8 am to 5 pm", closed: [], minutes: 90, tags: ["spiritual"], model: { kind: "temple", size: 55, color: "#8a7d6a", clear: 40 }, description: "Stone temple on the hilltop above the city." },
    { id: "jamia-masjid-srinagar", kind: "sight", label: "Mosque", priority: 3, wiki: "Jama Masjid, Srinagar", skipPhotos: ["siege_by_Dogra", "Plaque_of"], name: "Jamia Masjid", area: "Nowhatta, Old City", ll: [34.099, 74.81], price: "Free", cost: 0, verified: false, hours: "Timings not verified", closed: [], minutes: 40, tags: ["spiritual", "heritage"], model: { kind: "dome", size: 90, color: "#9a6a4a" }, description: "Brick mosque with 378 deodar pillars around a garden court." },
    { id: "gulmarg", kind: "sight", label: "Hill resort", priority: 4, wiki: "Gulmarg", name: "Gulmarg", area: "Gulmarg", ll: [34.048, 74.38], price: "Gondola fares not verified", cost: null, verified: false, hours: "Daytime", closed: [], minutes: 360, tags: ["nature"], dayTrip: { label: "50 km W" }, description: "Meadow resort with one of the world's highest cable cars." },
    { id: "ahdoos", kind: "food", priority: 4, name: "Ahdoos", area: "Residency Road", ll: [34.073, 74.817], price: "Price not verified", cost: 900, verified: false, hours: "Lunch and dinner", closed: [], minutes: 60, meals: ["l"], tags: ["food"], description: "Old hotel restaurant for Kashmiri wazwan: rista, gushtaba and rogan josh." },
    { id: "krishna-dhaba", kind: "food", priority: 4, name: "Krishna Vaishno Dhaba", area: "Durganag", ll: [34.074, 74.832], price: "Price not verified", cost: 300, verified: false, hours: "Lunch and dinner", closed: [], minutes: 40, meals: ["l"], tags: ["food"], description: "Veg dhaba with a long queue for rajma and thalis." },
    { id: "chai-jaai", kind: "food", style: "cafe", priority: 4, name: "Chai Jaai", area: "Boulevard Road", ll: [34.07197, 74.82163], price: "Price not verified", cost: 500, verified: false, hours: "Morning to evening", closed: [], minutes: 45, meals: ["b", "s"], tags: ["food"], description: "Teahouse for kahwa and Kashmiri breads." },
  ],
};
