import type { City } from "../types";

export const khajuraho: City = {
  id: "khajuraho",
  name: "Khajuraho",
  state: "Madhya Pradesh",
  tagline: "Thousand-year-old carved temples",
  center: [79.921, 24.85],
  zoom: 14.4,
  bearing: 0,
  accent: "#c7703a",
  places: [
    { id: "western-group", kind: "sight", label: "Temple group", priority: 5, wiki: "Khajuraho Group of Monuments", skipPhotos: ["Plan_of"], name: "Western Group of Temples", area: "Khajuraho", ll: [24.852, 79.921], price: "₹40 Indians, ₹600 foreign visitors", cost: 40, verified: true, source: "india-guide.in, 2026", hours: "8 am to 6 pm", closed: [], minutes: 150, tags: ["heritage", "spiritual"], model: { kind: "temple", size: 140, color: "#d4ad7a" }, description: "UNESCO garden of Chandela temples covered in sculpture." },
    { id: "kandariya", kind: "sight", priority: 5, wiki: "Kandariya Mahadeva Temple", skipPhotos: ["Plan_of"], name: "Kandariya Mahadeva Temple", area: "Western Group", ll: [24.853, 79.9195], price: "In the Western Group ticket", cost: 0, verified: true, source: "india-guide.in, 2026", hours: "8 am to 6 pm", closed: [], minutes: 40, tags: ["spiritual"], model: { kind: "temple", size: 60, color: "#d9b27e" }, description: "The largest temple, with 800 sculptures and a peak like Mount Kailash." },
    { id: "lakshmana", kind: "sight", priority: 4, wiki: "Lakshmana Temple, Khajuraho", name: "Lakshmana Temple", area: "Western Group", ll: [24.8515, 79.922], price: "In the Western Group ticket", cost: 0, verified: true, source: "india-guide.in, 2026", hours: "8 am to 6 pm", closed: [], minutes: 30, tags: ["spiritual"], model: { kind: "temple", size: 50, color: "#d6ad78" }, description: "Best preserved of the group, with friezes of armies and dancers." },
    { id: "eastern-group", kind: "sight", label: "Temple group", priority: 3, name: "Eastern Group of Temples", area: "Old village", ll: [24.84496, 79.9367], price: "₹30 Indians, ₹500 foreign visitors", cost: 30, verified: true, source: "india-guide.in, 2026", hours: "8 am to 6 pm", closed: [], minutes: 60, tags: ["heritage", "spiritual"], model: { kind: "temple", size: 80, color: "#cfa877", clear: 50 }, description: "Jain and Hindu temples near the old village." },
    { id: "southern-group", kind: "sight", label: "Temple group", priority: 3, name: "Southern Group of Temples", area: "South of the village", ll: [24.8251, 79.9311], price: "₹25 Indians, ₹400 foreign visitors", cost: 25, verified: true, source: "india-guide.in, 2026", hours: "8 am to 6 pm", closed: [], minutes: 45, tags: ["heritage", "spiritual"], model: { kind: "temple", size: 70, color: "#cba674", clear: 50 }, description: "Duladeo and Chaturbhuj temples in open fields." },
    { id: "matangeshwar", kind: "sight", priority: 3, name: "Matangeshwar Temple", area: "Next to the Western Group", ll: [24.85198, 79.92164], price: "Free", cost: 0, verified: false, hours: "Timings not verified", closed: [], minutes: 20, tags: ["spiritual"], model: { kind: "temple", size: 55, color: "#d8b585", clear: 40 }, description: "The one temple still in daily worship, with a 2.5 m lingam." },
    { id: "panna", kind: "sight", label: "National park", priority: 3, wiki: "Panna National Park", name: "Panna National Park", area: "Madla", ll: [24.727, 80.016], price: "Ticket price not verified", cost: null, verified: false, hours: "Safaris morning and afternoon", closed: [], minutes: 300, tags: ["nature"], dayTrip: { label: "25 km S" }, description: "Tiger reserve along the Ken river gorge." },
    { id: "raja-cafe", kind: "food", style: "cafe", priority: 4, name: "Raja Cafe", area: "Opposite the Western Group", ll: [24.8525, 79.9235], price: "Price not verified", cost: 400, verified: false, hours: "Breakfast to dinner", closed: [], minutes: 45, meals: ["b", "l"], tags: ["food"], description: "Long-running terrace cafe looking at the temples." },
  ],
};
