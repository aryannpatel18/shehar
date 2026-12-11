import type { City } from "../types";

export const bodhGaya: City = {
  id: "bodh-gaya",
  name: "Bodh Gaya",
  state: "Bihar",
  tagline: "Where the Buddha found enlightenment",
  center: [84.99, 24.695],
  zoom: 14.6,
  bearing: 0,
  accent: "#d9a441",
  places: [
    { id: "mahabodhi", kind: "sight", priority: 5, wiki: "Mahabodhi Temple", skipPhotos: ["Sunga", "railing", "reconstruction", "pillar"], name: "Mahabodhi Temple", area: "Bodh Gaya", ll: [24.6959, 84.9913], price: "Free", cost: 0, verified: true, source: "india-guide.in, 2026", hours: "5 am to 9 pm", closed: [], minutes: 90, tags: ["spiritual", "heritage"], model: { kind: "bodhi", size: 70, color: "#c9a46a", clear: 60 }, description: "The 55-metre temple beside the Bodhi Tree, with pilgrims from every Buddhist country." },
    { id: "bodhi-tree", kind: "sight", label: "Sacred tree", priority: 5, wiki: "Bodhi Tree", name: "Bodhi Tree", area: "Mahabodhi complex", ll: [24.6958, 84.9908], price: "Free", cost: 0, verified: true, source: "india-guide.in, 2026", hours: "Open 24 hours", closed: [], minutes: 30, tags: ["spiritual"], description: "Descendant of the fig tree the Buddha sat under." },
    { id: "great-buddha", kind: "sight", label: "Statue", priority: 4, name: "Great Buddha Statue", area: "Bodh Gaya", ll: [24.69039, 84.98194], price: "Free", cost: 0, verified: true, source: "india-guide.in, 2026", hours: "7 am to noon, 2 to 6 pm", closed: [], minutes: 30, tags: ["spiritual", "heritage"], model: { kind: "statue", size: 120, color: "#d6c3a0", clear: 60 }, description: "25-metre seated Buddha of sandstone and granite." },
    { id: "thai-monastery", kind: "sight", label: "Monastery", priority: 3, name: "Thai Monastery", area: "Bodh Gaya", ll: [24.694, 84.986], price: "Free", cost: 0, verified: true, source: "india-guide.in, 2026", hours: "9 am to 6 pm", closed: [], minutes: 30, tags: ["spiritual", "heritage"], model: { kind: "temple", size: 65, color: "#d9a441", clear: 50 }, description: "Gold-roofed temple in Thai style." },
    { id: "tibetan-monastery-bg", kind: "sight", label: "Monastery", priority: 2, name: "Tibetan Monastery", area: "Bodh Gaya", ll: [24.6965, 84.989], price: "Free", cost: 0, verified: true, source: "india-guide.in, 2026", hours: "9 am to 5 pm", closed: [], minutes: 25, tags: ["spiritual", "heritage"], model: { kind: "temple", size: 30, color: "#c46a3a" }, description: "Monastery with a large Dharma wheel." },
    { id: "bodhgaya-museum", kind: "sight", priority: 3, name: "Archaeological Museum", area: "Near Mahabodhi", ll: [24.69491, 84.98744], price: "₹25 Indians, ₹300 foreign visitors", cost: 25, verified: true, source: "india-guide.in, 2026", hours: "10 am to 5 pm", closed: [], minutes: 45, tags: ["museums"], model: { kind: "museum", size: 30, color: "#d9c9a6" }, description: "Original stone railings from the temple and early Buddhist sculpture." },
    { id: "muchalinda", kind: "sight", label: "Sacred pond", priority: 2, name: "Muchalinda Lake", area: "Mahabodhi complex", ll: [24.6955, 84.9918], price: "Free", cost: 0, verified: true, source: "india-guide.in, 2026", hours: "Open 24 hours", closed: [], minutes: 15, tags: ["spiritual"], description: "Pond with a statue of the serpent king who sheltered the Buddha." },
    { id: "be-happy-cafe", kind: "food", style: "cafe", priority: 3, name: "Be Happy Cafe", area: "Bodh Gaya", ll: [24.697, 84.988], price: "Price not verified", cost: 400, verified: false, hours: "Breakfast to evening", closed: [], minutes: 40, meals: ["b", "l"], tags: ["food"], description: "Cafe for baked goods and pizza." },
    { id: "fujiya-green", kind: "food", priority: 3, name: "Fujiya Green", area: "Near Kalachakra Maidan", ll: [24.69798, 84.98809], price: "Price not verified", cost: 400, verified: false, hours: "Lunch and dinner", closed: [], minutes: 45, meals: ["l"], tags: ["food"], description: "Tibetan and Indian food in a garden." },
    { id: "tibet-om-cafe", kind: "food", style: "cafe", priority: 3, name: "Tibet Om Cafe", area: "Bodh Gaya", ll: [24.69623, 84.99311], price: "Price not verified", cost: 300, verified: false, hours: "Breakfast to evening", closed: [], minutes: 40, meals: ["b"], tags: ["food"], description: "Seasonal Tibetan cafe for porridge, momos and noodle soup." },
  ],
};
