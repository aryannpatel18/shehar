import type { City } from "../types";

export const jodhpur: City = {
  id: "jodhpur",
  name: "Jodhpur",
  state: "Rajasthan",
  tagline: "The blue city below Mehrangarh",
  center: [73.024, 26.292],
  zoom: 13.6,
  bearing: 0,
  accent: "#2f6fb5",
  hills: true,
  places: [
    { id: "mehrangarh", kind: "sight", label: "Fort", priority: 5, wiki: "Mehrangarh", name: "Mehrangarh Fort", area: "On the rock above the old city", ll: [26.2978, 73.0185], price: "₹200 Indians, ₹600 foreign visitors", cost: 200, verified: true, source: "WanderOn, Dec 2026", hours: "9 am to 5 pm", closed: [], minutes: 180, tags: ["heritage", "museums"], model: { kind: "fort", size: 450, color: "#b77a4f" }, description: "One of India's mightiest forts, with palace museums and a view over the blue houses." },
    { id: "jaswant-thada", kind: "sight", label: "Cenotaph", priority: 4, wiki: "Jaswant Thada", name: "Jaswant Thada", area: "Below Mehrangarh", ll: [26.3011, 73.0233], price: "About ₹30 Indians, ₹50 foreign visitors", cost: 30, verified: true, source: "WanderOn, Dec 2026", hours: "9 am to 5 pm", closed: [], minutes: 45, tags: ["heritage"], model: { kind: "dome", size: 70, color: "#f3efe6" }, description: "White marble royal memorial so thin it glows in the sun." },
    { id: "umaid-bhawan", kind: "sight", label: "Palace", priority: 4, wiki: "Umaid Bhawan Palace", name: "Umaid Bhawan Palace museum", area: "Chittar Hill", ll: [26.2808, 73.0473], price: "₹60 Indians, ₹400 foreign visitors", cost: 60, verified: true, source: "WanderOn, Dec 2026", hours: "9 am to 5 pm", closed: [], minutes: 60, tags: ["heritage", "museums"], model: { kind: "palace", size: 250, color: "#e0b98a" }, description: "Art deco palace, part royal home and hotel, with a museum of clocks and vintage cars." },
    { id: "clock-tower-jodhpur", kind: "sight", label: "Market", priority: 4, name: "Clock Tower and Sardar Market", area: "Old City", ll: [26.2943, 73.0247], price: "Free", cost: 0, verified: true, source: "WanderOn, Dec 2026", hours: "7 am to 10 pm", closed: [], minutes: 60, tags: ["heritage", "food"], evening: true, model: { kind: "minar", size: 40, color: "#d9a877" }, description: "Bazaar of spices, textiles and lassi around the Ghanta Ghar." },
    { id: "rao-jodha-park", kind: "sight", label: "Desert park", priority: 3, wiki: "Rao Jodha Desert Rock Park", name: "Rao Jodha Desert Rock Park", area: "Below Mehrangarh", ll: [26.302, 73.014], price: "About ₹100", cost: 100, verified: true, source: "WanderOn, Dec 2026", hours: "7 am to 5:30 pm", closed: [], minutes: 75, tags: ["nature"], description: "Trails through native desert plants on volcanic rock below the fort walls." },
    { id: "toorji-ka-jhalra", kind: "sight", label: "Stepwell", priority: 4, wiki: "Toorji Ka Jhalra", name: "Toorji ka Jhalra", area: "Old City", ll: [26.295, 73.0225], price: "Free", cost: 0, verified: false, hours: "Open all day", closed: [], minutes: 25, tags: ["heritage"], model: { kind: "tank", size: 30, color: "#c98c5e" }, description: "Restored 1740s stepwell with cafes around its rim." },
    { id: "mandore", kind: "sight", label: "Gardens", priority: 3, wiki: "Mandore", name: "Mandore Gardens", area: "Mandore", ll: [26.351, 73.034], price: "Ticket price not verified", cost: null, verified: false, hours: "Timings not verified", closed: [], minutes: 75, tags: ["heritage", "nature"], model: { kind: "temple", size: 60, color: "#b98a5e" }, description: "Old capital with tall temple-like cenotaphs of Marwar rulers in a garden." },
    { id: "janta-sweet-home", kind: "food", style: "street", priority: 5, name: "Janta Sweet Home", area: "Nai Sarak", ll: [26.288, 73.028], price: "Price not verified", cost: 80, verified: false, hours: "Morning to night", closed: [], minutes: 20, meals: ["b", "s"], tags: ["food"], description: "Jodhpur's mirchi vada and pyaaz kachori." },
    { id: "mishrilal", kind: "food", style: "street", priority: 5, name: "Shri Mishrilal Hotel", area: "Clock Tower", ll: [26.2938, 73.0242], price: "Price not verified", cost: 80, verified: false, hours: "Daytime", closed: [], minutes: 15, meals: ["s"], tags: ["food"], description: "Makhaniya lassi, thick with butter and saffron." },
    { id: "omelette-shop", kind: "food", style: "street", priority: 4, name: "Omelette Shop", area: "Clock Tower gate", ll: [26.2945, 73.025], price: "Price not verified", cost: 80, verified: false, hours: "Morning to night", closed: [], minutes: 15, meals: ["b", "s"], tags: ["food"], description: "Famous stall that has served masala omelettes at the market gate for decades." },
    { id: "gypsy-jodhpur", kind: "food", priority: 3, name: "Gypsy", area: "Sardarpura", ll: [26.2738, 73.011], price: "Price not verified", cost: 400, verified: false, hours: "Lunch and dinner", closed: [], minutes: 50, meals: ["l"], tags: ["food"], description: "Unlimited Rajasthani thali." },
    { id: "indique", kind: "food", style: "cafe", priority: 3, name: "Indique", area: "Pal Haveli rooftop", ll: [26.296, 73.0238], price: "Price not verified", cost: 700, verified: false, hours: "Evenings", closed: [], minutes: 60, meals: ["l"], tags: ["food"], evening: true, description: "Rooftop dining facing the floodlit fort." },
    { id: "stepwell-cafe", kind: "food", style: "cafe", priority: 3, name: "Stepwell Cafe", area: "Toorji ka Jhalra", ll: [26.2952, 73.0226], price: "Price not verified", cost: 400, verified: false, hours: "Morning to evening", closed: [], minutes: 40, meals: ["b", "s"], tags: ["food"], description: "Cafe on the stepwell's edge for coffee and breakfast." },
  ],
};
