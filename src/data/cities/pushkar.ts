import type { City } from "../types";

export const pushkar: City = {
  id: "pushkar",
  name: "Pushkar",
  state: "Rajasthan",
  tagline: "Holy lake town of ghats, temples and the camel fair",
  center: [74.553, 26.488],
  zoom: 15,
  bearing: 0,
  accent: "#d9534f",
  hills: true,
  places: [
    { id: "brahma-temple", kind: "sight", priority: 5, wiki: "Brahma Temple, Pushkar", name: "Brahma Temple", area: "Pushkar", ll: [26.48743, 74.54894], price: "Free", cost: 0, verified: true, source: "india-guide.in, 2026", hours: "6:30 am to 1:30 pm, 3 to 9 pm", closed: [], minutes: 30, tags: ["spiritual", "heritage"], model: { kind: "temple", size: 40, color: "#d96a5b" }, description: "One of very few temples to Brahma anywhere, with a red spire." },
    { id: "pushkar-lake", kind: "sight", label: "Lake and ghats", priority: 5, wiki: "Pushkar Lake", name: "Pushkar Lake and ghats", area: "Around the lake", ll: [26.488, 74.556], price: "Free", cost: 0, verified: true, source: "india-guide.in, 2026", hours: "Open all day; aarti at sunset", closed: [], minutes: 60, tags: ["spiritual", "heritage", "nature"], evening: true, description: "Fifty-two ghats around a holy lake. Watch the sunset aarti." },
    { id: "savitri-temple", kind: "sight", priority: 4, name: "Savitri Temple", area: "Ratnagiri hill", ll: [26.47492, 74.53981], price: "Free; ropeway extra", cost: 0, verified: true, source: "india-guide.in, 2026", hours: "5 am to noon, 4 to 9 pm", closed: [], minutes: 90, tags: ["spiritual", "heritage", "nature"], evening: true, model: { kind: "temple", size: 30, color: "#efe0c4" }, description: "Hilltop temple reached by steps or ropeway, with views across the lake and desert." },
    { id: "man-mahal", kind: "sight", label: "Palace", priority: 2, name: "Man Mahal", area: "Lakeside", ll: [26.4895, 74.5555], price: "₹20 Indians, ₹300 foreign visitors", cost: 20, verified: true, source: "india-guide.in, 2026", hours: "9 am to 6 pm", closed: [], minutes: 30, tags: ["heritage"], model: { kind: "palace", size: 40, color: "#e8d6b4" }, description: "Raja Man Singh's lakeside palace, now a heritage hotel." },
    { id: "rangji-temple", kind: "sight", priority: 3, name: "Rangji Temple", area: "Pushkar", ll: [26.49035, 74.55536], price: "Free", cost: 0, verified: true, source: "india-guide.in, 2026", hours: "9 am to noon, 4 to 9 pm", closed: [], minutes: 25, tags: ["spiritual", "heritage"], model: { kind: "temple", size: 40, color: "#f0dcc0" }, description: "South Indian style gopuram temple in a Rajasthani town." },
    { id: "fair-ground", kind: "sight", label: "Fair ground", priority: 2, wiki: "Pushkar Fair", name: "Camel fair ground", area: "West of town", ll: [26.48996, 74.54745], price: "Free", cost: 0, verified: false, hours: "Busiest during the November fair", closed: [], minutes: 60, tags: ["heritage"], description: "Dune ground that fills with camels, traders and pilgrims every Kartik month." },
    { id: "sudama-malpua", kind: "food", style: "street", priority: 5, name: "Malpua at Sarafa Bazaar", area: "Main Bazaar", ll: [26.489, 74.5565], price: "Price not verified", cost: 40, verified: false, hours: "Daytime", closed: [], minutes: 15, meals: ["s"], tags: ["food"], description: "Pushkar's rabdi malpua fried in ghee." },
    { id: "falafel-bazaar", kind: "food", style: "street", priority: 4, name: "Falafel stalls", area: "Main Bazaar", ll: [26.4885, 74.5545], price: "Price not verified", cost: 120, verified: false, hours: "Daytime to night", closed: [], minutes: 20, meals: ["l", "s"], tags: ["food"], description: "Pita and falafel stalls that grew up around Israeli travellers." },
    { id: "sunset-cafe", kind: "food", style: "cafe", priority: 4, name: "Sunset Cafe", area: "Sunset Ghat", ll: [26.4868, 74.556], price: "Price not verified", cost: 400, verified: false, hours: "Morning to night", closed: [], minutes: 50, meals: ["l", "s"], tags: ["food"], evening: true, description: "Lakeside cafe where drummers gather at sunset." },
    { id: "honey-spice", kind: "food", style: "cafe", priority: 3, name: "Honey & Spice", area: "Laxmi Market", ll: [26.48972, 74.55469], price: "Price not verified", cost: 400, verified: false, hours: "Breakfast to evening", closed: [], minutes: 40, meals: ["b", "l"], tags: ["food"], description: "Small organic cafe for soups, salads and good coffee." },
  ],
};
