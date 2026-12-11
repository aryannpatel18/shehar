import type { City } from "../types";

export const manali: City = {
  id: "manali",
  name: "Manali",
  state: "Himachal Pradesh",
  tagline: "Apple orchards, cedar forest and the road to Rohtang",
  center: [77.185, 32.248],
  zoom: 13,
  bearing: 0,
  accent: "#3d7ab5",
  hills: true,
  places: [
    { id: "hadimba", kind: "sight", priority: 5, wiki: "Hidimba Devi Temple", name: "Hadimba Devi Temple", area: "Dhungri", ll: [32.248, 77.181], price: "Free", cost: 0, verified: true, source: "india-guide.in, 2026", hours: "8 am to 6 pm", closed: [], minutes: 40, tags: ["spiritual", "heritage"], model: { kind: "temple", size: 40, color: "#6b4a33" }, description: "Four-tiered wooden pagoda temple from 1553 in a cedar grove." },
    { id: "old-manali", kind: "sight", label: "Village", priority: 4, name: "Old Manali", area: "Across Manalsu bridge", ll: [32.256, 77.183], price: "Free", cost: 0, verified: false, hours: "Open all day", closed: [], minutes: 90, tags: ["heritage"], description: "Village of stone-and-timber houses, orchards and cafes." },
    { id: "vashisht", kind: "sight", label: "Temple and hot springs", priority: 4, name: "Vashisht hot springs", area: "Vashisht", ll: [32.26684, 77.18753], price: "Free", cost: 0, verified: true, source: "india-guide.in, 2026", hours: "7 am to 10 pm", closed: [], minutes: 45, tags: ["spiritual", "nature", "heritage"], model: { kind: "temple", size: 55, color: "#7a5a3a", clear: 40 }, description: "Temple village with hot sulphur baths." },
    { id: "manu-temple", kind: "sight", priority: 3, name: "Manu Temple", area: "Old Manali", ll: [32.25705, 77.17605], price: "Free", cost: 0, verified: true, source: "india-guide.in, 2026", hours: "6 am to 5 pm", closed: [], minutes: 30, tags: ["spiritual", "heritage"], model: { kind: "temple", size: 55, color: "#8a6a4a", clear: 40 }, description: "Hilltop temple to the sage Manu." },
    { id: "mall-road-manali", kind: "sight", label: "Market", priority: 3, name: "Mall Road", area: "Manali town", ll: [32.241, 77.189], price: "Free", cost: 0, verified: false, hours: "Open all day", closed: [], minutes: 60, tags: ["heritage"], evening: true, description: "Main bazaar of shawls, Tibetan goods and street food." },
    { id: "jogini-falls", kind: "sight", label: "Waterfall", priority: 3, name: "Jogini Falls", area: "Vashisht", ll: [32.27508, 77.18815], price: "Free", cost: 0, verified: false, hours: "Daytime", closed: [], minutes: 120, tags: ["nature"], description: "Walk through orchards to a tall waterfall." },
    { id: "solang", kind: "sight", label: "Valley", priority: 4, wiki: "Solang Valley", name: "Solang Valley", area: "Solang", ll: [32.316, 77.158], price: "Free; activities extra", cost: 0, verified: true, source: "india-guide.in, 2026", hours: "9 am to 5 pm", closed: [], minutes: 240, tags: ["nature"], dayTrip: { label: "13 km N" }, description: "Meadow for paragliding in summer and skiing in winter." },
    { id: "rohtang", kind: "sight", label: "Mountain pass", priority: 4, wiki: "Rohtang Pass", name: "Rohtang Pass", area: "Rohtang", ll: [32.371, 77.247], price: "₹500 permit", cost: 500, verified: true, source: "india-guide.in, 2026", hours: "9 am to 5 pm, May to October", closed: [], minutes: 360, tags: ["nature"], dayTrip: { label: "51 km N" }, description: "High pass at 3,978 m with snow into summer. Permit needed." },
    { id: "manikaran", kind: "sight", label: "Gurudwara", priority: 3, wiki: "Manikaran", name: "Manikaran Sahib", area: "Parvati Valley", ll: [32.02701, 77.34491], price: "Free", cost: 0, verified: true, source: "india-guide.in, 2026", hours: "Open 24 hours", closed: [], minutes: 240, tags: ["spiritual"], dayTrip: { label: "80 km S" }, description: "Gurudwara and temple by boiling hot springs, with langar cooked in them." },
    { id: "johnsons", kind: "food", style: "cafe", priority: 4, name: "Johnson's Cafe", area: "Circuit House Road", ll: [32.24751, 77.1874], price: "Price not verified", cost: 800, verified: false, hours: "Lunch and dinner", closed: [], minutes: 60, meals: ["l"], tags: ["food"], description: "Garden restaurant known for its trout." },
    { id: "cafe-1947", kind: "food", style: "cafe", priority: 4, name: "Cafe 1947", area: "Old Manali", ll: [32.28298, 77.1805], price: "Price not verified", cost: 700, verified: false, hours: "Morning to night", closed: [], minutes: 60, meals: ["l", "s"], tags: ["food"], evening: true, description: "Riverside cafe with live music." },
    { id: "dylans", kind: "food", style: "cafe", priority: 4, name: "Dylan's Toasted & Roasted", area: "Old Manali", ll: [32.25277, 77.17829], price: "Price not verified", cost: 400, verified: false, hours: "Morning to evening", closed: [], minutes: 40, meals: ["b", "s"], tags: ["food"], description: "Coffee and cookies in a tiny wooden cafe." },
    { id: "siddu-stalls", kind: "food", style: "street", priority: 4, name: "Siddu stalls", area: "Mall Road", ll: [32.2415, 77.1892], price: "Price not verified", cost: 80, verified: false, hours: "Evenings", closed: [], minutes: 20, meals: ["s"], tags: ["food"], description: "Steamed Himachali siddu with ghee." },
  ],
};
