import type { City } from "../types";

export const darjeeling: City = {
  id: "darjeeling",
  name: "Darjeeling",
  state: "West Bengal",
  tagline: "Tea, toy trains and Kanchenjunga at sunrise",
  center: [88.263, 27.04],
  zoom: 14,
  bearing: 0,
  accent: "#3f7f6a",
  hills: true,
  places: [
    { id: "tiger-hill", kind: "sight", label: "Sunrise point", priority: 5, wiki: "Tiger Hill, Darjeeling", name: "Tiger Hill", area: "Ghum", ll: [26.99667, 88.29444], price: "Free", cost: 0, verified: true, source: "india-guide.in, 2026", hours: "Open 24 hours; go for sunrise", closed: [], minutes: 150, tags: ["nature"], dayTrip: { label: "11 km S" }, description: "Pre-dawn drive for sunrise on Kanchenjunga, with Everest on clear days." },
    { id: "batasia-loop", kind: "sight", label: "Railway loop", priority: 4, wiki: "Batasia Loop", name: "Batasia Loop", area: "Ghum", ll: [27.01689, 88.24655], price: "₹20", cost: 20, verified: true, source: "india-guide.in, 2026", hours: "5 am to 9 pm", closed: [], minutes: 30, tags: ["heritage"], model: { kind: "statue", size: 35, color: "#c9c2b0" }, view: { bearing: 0, pitch: 40 }, description: "Spiral where the toy train loops around a war memorial garden." },
    { id: "darjeeling-station", kind: "sight", label: "Heritage railway", priority: 5, wiki: "Darjeeling Himalayan Railway", name: "Darjeeling Himalayan Railway", area: "Darjeeling station", ll: [27.036, 88.263], price: "Joy ride fares not verified", cost: null, verified: false, hours: "Book ahead", closed: [], minutes: 120, tags: ["heritage"], model: { kind: "station", size: 40, color: "#3f6e9a" }, description: "UNESCO-listed toy train, with joy rides to Ghum and back." },
    { id: "hmi-zoo", kind: "sight", label: "Zoo and museum", priority: 4, wiki: "Padmaja Naidu Himalayan Zoological Park", name: "Himalayan Zoo and Mountaineering Institute", area: "Jawahar Parbat", ll: [27.0585, 88.2545], price: "₹100 Indians, ₹500 foreign visitors", cost: 100, verified: true, source: "india-guide.in, 2026", hours: "8:30 am to 4:30 pm", closed: [], minutes: 120, tags: ["nature", "museums"], model: { kind: "museum", size: 40, color: "#a89a82" }, description: "Red pandas and snow leopards, plus Tenzing Norgay's Everest museum." },
    { id: "happy-valley", kind: "sight", label: "Tea estate", priority: 4, wiki: "Happy Valley Tea Estate", name: "Happy Valley Tea Estate", area: "Lebong Cart Road", ll: [27.05134, 88.25865], price: "₹200", cost: 200, verified: true, source: "india-guide.in, 2026", hours: "8 am to 4 pm", closed: [], minutes: 60, tags: ["heritage", "nature"], description: "1854 tea garden with factory tours and tasting." },
    { id: "peace-pagoda-dj", kind: "sight", label: "Pagoda", priority: 3, name: "Japanese Peace Pagoda", area: "Jalapahar", ll: [27.02755, 88.25901], price: "Free", cost: 0, verified: true, source: "india-guide.in, 2026", hours: "4:30 am to 7 pm", closed: [], minutes: 40, tags: ["spiritual", "heritage"], model: { kind: "dome", size: 55, color: "#f4f1ea", clear: 50 }, view: { bearing: 0, pitch: 40 }, description: "White stupa with a view of the Kanchenjunga range." },
    { id: "ghoom-monastery", kind: "sight", priority: 3, wiki: "Ghoom Monastery", name: "Ghoom Monastery", area: "Ghum", ll: [27.009, 88.245], price: "Free", cost: 0, verified: true, source: "india-guide.in, 2026", hours: "9 am to 6 pm", closed: [], minutes: 30, tags: ["spiritual", "heritage"], model: { kind: "temple", size: 40, color: "#c9a24a" }, description: "1875 monastery with a 15-foot Maitreya Buddha." },
    { id: "chowrasta", kind: "sight", label: "Town square", priority: 4, name: "Chowrasta and the Mall", area: "Town centre", ll: [27.044, 88.266], price: "Free", cost: 0, verified: false, hours: "Open all day", closed: [], minutes: 60, tags: ["heritage"], evening: true, description: "Ridge-top square with benches, pony rides and mountain views." },
    { id: "glenarys", kind: "food", style: "cafe", priority: 5, name: "Glenary's", area: "Nehru Road", ll: [27.042, 88.2655], price: "Price not verified", cost: 500, verified: false, hours: "Morning to night", closed: [], minutes: 50, meals: ["b", "s"], tags: ["food"], description: "Colonial-era bakery and tea room with a valley view." },
    { id: "keventers", kind: "food", style: "cafe", priority: 5, name: "Keventer's", area: "Nehru Road", ll: [27.043, 88.265], price: "Price not verified", cost: 400, verified: false, hours: "Morning to evening", closed: [], minutes: 40, meals: ["b"], tags: ["food"], description: "Rooftop for ham, sausages and hot chocolate since 1911." },
    { id: "kunga", kind: "food", priority: 4, name: "Kunga", area: "Gandhi Road", ll: [27.041, 88.265], price: "Price not verified", cost: 300, verified: false, hours: "Lunch and dinner", closed: [], minutes: 40, meals: ["l"], tags: ["food"], description: "Tibetan family kitchen for momos and thukpa." },
    { id: "nathmulls", kind: "food", style: "cafe", priority: 4, name: "Nathmull's Tea Room", area: "Laden La Road", ll: [27.042, 88.266], price: "Price not verified", cost: 200, verified: false, hours: "Daytime", closed: [], minutes: 30, meals: ["s"], tags: ["food"], description: "Taste first-flush Darjeeling teas at the 1931 tea merchant." },
  ],
};
