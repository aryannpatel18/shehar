import type { City } from "../types";

export const gangtok: City = {
  id: "gangtok",
  name: "Gangtok",
  state: "Sikkim",
  tagline: "Monasteries, MG Marg and Himalayan lakes",
  center: [88.608, 27.33],
  zoom: 13.4,
  bearing: 0,
  accent: "#d1495b",
  hills: true,
  places: [
    { id: "mg-marg", kind: "sight", label: "Pedestrian mall", priority: 5, name: "MG Marg", area: "Town centre", ll: [27.32538, 88.61189], price: "Free", cost: 0, verified: true, source: "india-guide.in, 2026", hours: "Open all day", closed: [], minutes: 60, tags: ["heritage"], evening: true, description: "Car-free, litter-free main street of cafes and shops." },
    { id: "enchey", kind: "sight", priority: 4, wiki: "Enchey Monastery", name: "Enchey Monastery", area: "Above town", ll: [27.33594, 88.61917], price: "Free", cost: 0, verified: true, source: "india-guide.in, 2026", hours: "9 am to 6 pm", closed: [], minutes: 40, tags: ["spiritual", "heritage"], model: { kind: "temple", size: 50, color: "#c9a24a" }, description: "200-year-old monastery among prayer flags and pines." },
    { id: "tibetology", kind: "sight", priority: 4, wiki: "Namgyal Institute of Tibetology", skipPhotos: ["Buddha_statue_in_Gangtok_Museum"], name: "Namgyal Institute of Tibetology", area: "Deorali", ll: [27.316, 88.605], price: "₹20 Indians, ₹300 foreign visitors", cost: 20, verified: true, source: "india-guide.in, 2026", hours: "10 am to 4 pm", closed: [], minutes: 60, tags: ["museums", "spiritual", "heritage"], model: { kind: "museum", size: 70, color: "#d9b98a", clear: 55 }, description: "Museum of thangkas, manuscripts and ritual objects." },
    { id: "flower-exhibition", kind: "sight", label: "Flower centre", priority: 2, name: "Flower Exhibition Centre", area: "Ridge Park", ll: [27.33167, 88.61628], price: "₹50", cost: 50, verified: true, source: "india-guide.in, 2026", hours: "9 am to 6 pm", closed: [], minutes: 30, tags: ["nature"], description: "Greenhouse of orchids and seasonal Himalayan flowers." },
    { id: "do-drul", kind: "sight", priority: 3, wiki: "Do-drul Chorten", name: "Do-drul Chorten", area: "Deorali", ll: [27.31284, 88.60484], price: "Free", cost: 0, verified: false, hours: "Timings not verified", closed: [], minutes: 30, tags: ["spiritual", "heritage"], model: { kind: "dome", size: 40, color: "#f2ece0" }, description: "Stupa ringed by 108 prayer wheels." },
    { id: "rumtek", kind: "sight", priority: 4, wiki: "Rumtek Monastery", name: "Rumtek Monastery", area: "Rumtek", ll: [27.288, 88.561], price: "₹50 Indians, ₹500 foreign visitors", cost: 50, verified: true, source: "india-guide.in, 2026", hours: "8 am to 6 pm", closed: [], minutes: 120, tags: ["spiritual", "heritage"], dayTrip: { label: "24 km W" }, model: { kind: "temple", size: 70, color: "#d4a64a" }, description: "Seat of the Karmapa lineage, a gold-roofed monastery on a hill." },
    { id: "tsomgo", kind: "sight", label: "Mountain lake", priority: 5, wiki: "Tsomgo Lake", name: "Tsomgo Lake", area: "East Sikkim", ll: [27.375, 88.763], price: "₹40 Indians, ₹600 foreign visitors; permit needed", cost: 40, verified: true, source: "india-guide.in, 2026", hours: "Daylight hours", closed: [], minutes: 300, tags: ["nature"], dayTrip: { label: "38 km E" }, description: "Glacial lake at 3,750 m, frozen in winter. Permits through a tour operator." },
    { id: "roll-house", kind: "food", style: "street", priority: 4, name: "Roll House", area: "MG Marg", ll: [27.3285, 88.6125], price: "Price not verified", cost: 150, verified: false, hours: "Lunch to evening", closed: [], minutes: 20, meals: ["s"], tags: ["food"], description: "Tiny counter famous for egg and chicken rolls." },
    { id: "taste-of-tibet", kind: "food", priority: 4, name: "Taste of Tibet", area: "MG Marg", ll: [27.3295, 88.6127], price: "Price not verified", cost: 400, verified: false, hours: "Lunch and dinner", closed: [], minutes: 45, meals: ["l"], tags: ["food"], description: "Momos, thukpa and shaphaley on the main street." },
    { id: "bakers-cafe", kind: "food", style: "cafe", priority: 3, name: "Baker's Cafe", area: "MG Marg", ll: [27.3288, 88.6123], price: "Price not verified", cost: 400, verified: false, hours: "Morning to evening", closed: [], minutes: 40, meals: ["b", "s"], tags: ["food"], description: "Bakery cafe for pastries and coffee." },
  ],
};
