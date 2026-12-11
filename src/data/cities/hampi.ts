import type { City } from "../types";

export const hampi: City = {
  id: "hampi",
  name: "Hampi",
  state: "Karnataka",
  tagline: "Ruined Vijayanagara capital among boulder hills",
  center: [76.465, 15.33],
  zoom: 13.6,
  bearing: 0,
  accent: "#b56a3a",
  hills: true,
  places: [
    { id: "virupaksha", kind: "sight", priority: 5, wiki: "Virupaksha Temple, Hampi", name: "Virupaksha Temple", area: "Hampi Bazaar", ll: [15.335, 76.46], price: "Free", cost: 0, verified: true, source: "india-guide.in, 2026", hours: "6 am to 6 pm", closed: [], minutes: 60, tags: ["spiritual", "heritage"], model: { kind: "temple", size: 90, color: "#d8c39b" }, description: "Living temple with a 50-metre gopuram and Lakshmi the temple elephant." },
    { id: "vittala", kind: "sight", label: "Temple and stone chariot", priority: 5, wiki: "Vittala Temple", name: "Vijaya Vittala Temple", area: "Northeast of Hampi", ll: [15.342, 76.474], price: "₹40 Indians, ₹600 foreign visitors", cost: 40, verified: true, source: "india-guide.in, 2026", hours: "8:30 am to 5:30 pm", closed: [], minutes: 120, tags: ["heritage"], model: { kind: "temple", size: 120, color: "#b9a586" }, description: "The stone chariot and musical pillars that ring when tapped." },
    { id: "lotus-mahal", kind: "sight", label: "Pavilion", priority: 4, wiki: "Lotus Mahal", name: "Lotus Mahal", area: "Zenana Enclosure", ll: [15.3203, 76.471], price: "₹30 Indians, ₹500 foreign visitors", cost: 30, verified: true, source: "india-guide.in, 2026", hours: "8 am to 6 pm", closed: [], minutes: 45, tags: ["heritage"], model: { kind: "palace", size: 40, color: "#d9c4a0" }, description: "Two-storey pavilion of lotus-shaped arches in the royal women's quarter." },
    { id: "elephant-stables", kind: "sight", label: "Royal stables", priority: 4, name: "Elephant Stables", area: "Royal Centre", ll: [15.3215, 76.4735], price: "₹30 Indians, ₹500 foreign visitors", cost: 30, verified: true, source: "india-guide.in, 2026", hours: "8:30 am to 5:30 pm", closed: [], minutes: 30, tags: ["heritage"], model: { kind: "dome", size: 70, color: "#c8b08a" }, description: "Eleven domed chambers for the royal elephants." },
    { id: "hemakuta", kind: "sight", label: "Hill temples", priority: 4, name: "Hemakuta Hill", area: "Above Hampi Bazaar", ll: [15.334, 76.459], price: "Free", cost: 0, verified: true, source: "india-guide.in, 2026", hours: "Open all hours", closed: [], minutes: 60, tags: ["heritage", "nature"], evening: true, description: "Early temples on bare granite, the best sunset spot in Hampi." },
    { id: "matanga", kind: "sight", label: "Hilltop", priority: 3, wiki: "Matanga Hill", name: "Matanga Hill", area: "East of Hampi Bazaar", ll: [15.336, 76.47], price: "Free", cost: 0, verified: true, source: "india-guide.in, 2026", hours: "Open all hours; climb at sunrise", closed: [], minutes: 120, tags: ["nature"], description: "Steep climb to a hilltop temple for sunrise over the ruins." },
    { id: "hazara-rama", kind: "sight", priority: 3, wiki: "Hazara Rama Temple", name: "Hazara Rama Temple", area: "Royal Centre", ll: [15.325, 76.469], price: "Ticket price not verified", cost: null, verified: false, hours: "Timings not verified", closed: [], minutes: 40, tags: ["heritage"], model: { kind: "temple", size: 50, color: "#bfa983" }, description: "Royal chapel whose walls are carved with the whole Ramayana." },
    { id: "stepped-tank", kind: "sight", label: "Stepped tank", priority: 3, name: "Stepped Tank", area: "Royal Enclosure", ll: [15.318, 76.466], price: "Ticket price not verified", cost: null, verified: false, hours: "Timings not verified", closed: [], minutes: 30, tags: ["heritage"], model: { kind: "tank", size: 40, color: "#7f8a6e" }, description: "Perfectly geometric green-stone tank in the royal enclosure." },
    { id: "mango-tree", kind: "food", priority: 4, name: "Mango Tree", area: "Hampi", ll: [15.3345, 76.462], price: "Price not verified", cost: 400, verified: false, hours: "Breakfast to dinner", closed: [], minutes: 60, meals: ["l"], tags: ["food"], description: "Long-running Hampi restaurant for thalis and banana pancakes." },
    { id: "gopi-rooftop", kind: "food", style: "cafe", priority: 3, name: "Gopi Guest House rooftop", area: "Hampi Bazaar", ll: [15.335, 76.4615], price: "Price not verified", cost: 300, verified: false, hours: "Breakfast to dinner", closed: [], minutes: 45, meals: ["b", "l"], tags: ["food"], description: "Rooftop cafe looking at the Virupaksha gopuram." },
    { id: "laughing-buddha", kind: "food", style: "cafe", priority: 3, name: "Laughing Buddha", area: "Virupapur Gaddi, across the river", ll: [15.342, 76.46], price: "Price not verified", cost: 400, verified: false, hours: "Breakfast to night", closed: [], minutes: 60, meals: ["l", "s"], tags: ["food"], evening: true, description: "Cushioned riverside cafe across the coracle crossing, great at sunset." },
  ],
};
