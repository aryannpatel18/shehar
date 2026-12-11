import type { City } from "../types";

export const ooty: City = {
  id: "ooty",
  name: "Ooty",
  state: "Tamil Nadu",
  tagline: "Nilgiri hill station of gardens and the toy train",
  center: [76.702, 11.41],
  zoom: 13.5,
  bearing: 0,
  accent: "#4f8a3c",
  hills: true,
  places: [
    { id: "ooty-botanical", kind: "sight", label: "Garden", priority: 5, name: "Government Botanical Garden", area: "Near Charing Cross", ll: [11.4183, 76.7108], price: "₹30 Indians, ₹550 foreign visitors", cost: 30, verified: true, source: "india-guide.in, 2026", hours: "9 am to 6 pm", closed: [], minutes: 90, tags: ["nature"], description: "Terraced 1848 garden with a fossil tree trunk and the May flower show." },
    { id: "ooty-lake", kind: "sight", label: "Lake", priority: 4, wiki: "Ooty Lake", skipPhotos: ["Rose_bud_", "Needle_Rock", "Pykara_waterfalls", "Toda_Hut", "Flower_show_ooty"], name: "Ooty Lake", area: "West of town", ll: [11.40584, 76.68788], price: "₹15 Indians, ₹500 foreign visitors", cost: 15, verified: true, source: "india-guide.in, 2026", hours: "9 am to 6 pm", closed: [], minutes: 60, tags: ["nature"], description: "Boating lake lined with eucalyptus, built in 1824." },
    { id: "doddabetta", kind: "sight", label: "Peak", priority: 4, wiki: "Doddabetta", skipPhotos: ["Rose_bud_", "Needle_Rock", "Pykara_waterfalls", "Toda_Hut", "Flower_show_ooty"], name: "Doddabetta Peak", area: "Doddabetta", ll: [11.402, 76.736], price: "₹20 Indians, ₹500 foreign visitors", cost: 20, verified: true, source: "india-guide.in, 2026", hours: "9 am to 6 pm", closed: [], minutes: 60, tags: ["nature"], description: "Highest point of the Nilgiris, with a telescope house at the top." },
    { id: "tea-factory-ooty", kind: "sight", label: "Tea factory", priority: 3, name: "Tea Factory and Museum", area: "Doddabetta road", ll: [11.4, 76.727], price: "₹10 Indians, ₹500 foreign visitors", cost: 10, verified: true, source: "india-guide.in, 2026", hours: "9 am to 6:30 pm", closed: [], minutes: 45, tags: ["museums"], model: { kind: "museum", size: 70, color: "#8a9b6a", clear: 55 }, description: "See Nilgiri tea withered, rolled and dried, then taste it." },
    { id: "st-stephens-ooty", kind: "sight", label: "Church", priority: 3, wiki: "St. Stephen's Church, Ooty", name: "St. Stephen's Church", area: "Club Road", ll: [11.41467, 76.70228], price: "Free", cost: 0, verified: true, source: "india-guide.in, 2026", hours: "10 am to 1 pm, 3 to 5 pm", closed: [], minutes: 25, tags: ["heritage", "spiritual"], model: { kind: "facade", size: 70, color: "#e7dcc6", clear: 60 }, description: "1829 church with timber said to come from Tipu Sultan's palace." },
    { id: "rose-garden-ooty", kind: "sight", label: "Garden", priority: 4, wiki: "Government Rose Garden, Ooty", skipPhotos: ["Rose_bud_", "Needle_Rock", "Pykara_waterfalls", "Toda_Hut", "Flower_show_ooty"], name: "Government Rose Garden", area: "Vijayanagaram", ll: [11.40632, 76.70898], price: "₹30 Indians, ₹500 foreign visitors", cost: 30, verified: true, source: "india-guide.in, 2026", hours: "8:30 am to 6 pm", closed: [], minutes: 60, tags: ["nature"], description: "Terraces with thousands of rose varieties." },
    { id: "ooty-station", kind: "sight", label: "Heritage railway", priority: 4, wiki: "Nilgiri Mountain Railway", skipPhotos: ["Rose_bud_", "Needle_Rock", "Pykara_waterfalls", "Toda_Hut", "Flower_show_ooty"], name: "Nilgiri Mountain Railway", area: "Ooty station", ll: [11.40537, 76.69616], price: "Toy train fares not verified", cost: null, verified: false, hours: "Book ahead", closed: [], minutes: 30, tags: ["heritage"], model: { kind: "station", size: 50, color: "#b9654a" }, description: "UNESCO-listed rack railway down to Mettupalayam through tunnels and tea." },
    { id: "pykara", kind: "sight", label: "Lake and falls", priority: 3, name: "Pykara Lake and Falls", area: "Pykara", ll: [11.4729, 76.60415], price: "Ticket price not verified", cost: null, verified: false, hours: "Timings not verified", closed: [], minutes: 150, tags: ["nature"], dayTrip: { label: "20 km W" }, description: "Boating lake and falls among pine forest." },
    { id: "nahars-cafe", kind: "food", style: "cafe", priority: 3, name: "Nahar's Sidewalk Cafe", area: "Charing Cross", ll: [11.4115, 76.70789], price: "Price not verified", cost: 400, verified: false, hours: "Morning to night", closed: [], minutes: 40, meals: ["b", "s"], tags: ["food"], description: "Pizza, shakes and chaat at the town's main junction." },
    { id: "king-star", kind: "food", style: "street", priority: 4, name: "King Star Confectionery", area: "Commercial Road", ll: [11.41336, 76.70833], price: "Price not verified", cost: 100, verified: false, hours: "Daytime", closed: [], minutes: 15, meals: ["s"], tags: ["food"], description: "Homemade chocolate shop since 1942." },
    { id: "shinkows", kind: "food", priority: 3, name: "Shinkows", area: "Commissioner's Road", ll: [11.412, 76.705], price: "Price not verified", cost: 500, verified: false, hours: "Lunch and dinner", closed: [], minutes: 50, meals: ["l"], tags: ["food"], description: "Family-run Chinese restaurant since 1954." },
  ],
};
