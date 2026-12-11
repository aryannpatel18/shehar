import type { City } from "../types";

export const munnar: City = {
  id: "munnar",
  name: "Munnar",
  state: "Kerala",
  tagline: "Tea-carpeted hills of the Western Ghats",
  center: [77.035, 10.09],
  zoom: 13.2,
  bearing: 0,
  accent: "#3a9a5b",
  hills: true,
  places: [
    { id: "eravikulam", kind: "sight", label: "National park", priority: 5, wiki: "Eravikulam National Park", name: "Eravikulam National Park", area: "Rajamalai", ll: [10.14539, 77.03663], price: "₹120 Indians, ₹600 foreign visitors", cost: 120, verified: true, source: "india-guide.in, 2026", hours: "8 am to 5 pm", closed: [], minutes: 180, tags: ["nature"], description: "Grassland peaks where the rare Nilgiri tahr grazes beside the road." },
    { id: "tea-museum", kind: "sight", label: "Tea museum", priority: 4, name: "Tata Tea Museum", area: "Nallathanni estate", ll: [10.09418, 77.05072], price: "₹75 Indians, ₹600 foreign visitors", cost: 75, verified: true, source: "india-guide.in, 2026", hours: "9 am to 5 pm", closed: [], minutes: 60, tags: ["museums", "heritage"], model: { kind: "museum", size: 80, color: "#7a9a5a", clear: 60 }, description: "Old rolling machines and a working tea line, with tasting at the end." },
    { id: "mattupetty", kind: "sight", label: "Dam and lake", priority: 4, wiki: "Mattupetty Dam", name: "Mattupetty Dam", area: "Mattupetty", ll: [10.106, 77.124], price: "₹20 Indians, ₹500 foreign visitors", cost: 20, verified: true, source: "india-guide.in, 2026", hours: "9:30 am to 5 pm", closed: [], minutes: 60, tags: ["nature"], description: "Reservoir among tea estates with speedboats and pedal boats." },
    { id: "echo-point", kind: "sight", label: "Viewpoint", priority: 3, name: "Echo Point", area: "Kundala road", ll: [10.12079, 77.15182], price: "₹30", cost: 30, verified: true, source: "india-guide.in, 2026", hours: "6 am to 7 pm", closed: [], minutes: 30, tags: ["nature"], description: "Lakeside spot where shouts echo back off the hills." },
    { id: "pothamedu", kind: "sight", label: "Viewpoint", priority: 3, name: "Pothamedu viewpoint", area: "South of town", ll: [10.03628, 77.07601], price: "Free", cost: 0, verified: true, source: "india-guide.in, 2026", hours: "Open all hours", closed: [], minutes: 30, tags: ["nature"], evening: true, description: "Wide view over tea, coffee and cardamom slopes." },
    { id: "lakkam-falls", kind: "sight", label: "Waterfall", priority: 3, name: "Lakkam Waterfalls", area: "Marayoor road", ll: [10.18877, 77.11151], price: "₹20 Indians, ₹100 foreign visitors", cost: 20, verified: true, source: "india-guide.in, 2026", hours: "8 am to 5 pm", closed: [], minutes: 60, tags: ["nature"], dayTrip: { label: "25 km N" }, description: "Forest waterfall with a pool you can wade into." },
    { id: "top-station", kind: "sight", label: "Viewpoint", priority: 3, name: "Top Station", area: "Kerala–Tamil Nadu border", ll: [10.11709, 77.24395], price: "Free", cost: 0, verified: false, hours: "Best early morning", closed: [], minutes: 120, tags: ["nature"], dayTrip: { label: "32 km E" }, description: "Highest point on the Munnar road, looking down into Tamil Nadu." },
    { id: "rapsy", kind: "food", priority: 4, name: "Rapsy Restaurant", area: "Munnar bazaar", ll: [10.088, 77.061], price: "Price not verified", cost: 200, verified: false, hours: "Breakfast to dinner", closed: [], minutes: 40, meals: ["b", "l"], tags: ["food"], description: "Bazaar canteen for Kerala parotta and beef fry." },
    { id: "saravana-munnar", kind: "food", priority: 3, name: "Saravana Bhavan", area: "Munnar town", ll: [10.089, 77.06], price: "Price not verified", cost: 200, verified: false, hours: "Breakfast to dinner", closed: [], minutes: 40, meals: ["b", "l"], tags: ["food"], description: "South Indian meals and dosas." },
    { id: "kolukkumalai", kind: "sight", label: "Tea estate", priority: 4, name: "Kolukkumalai", area: "Near Suryanelli", ll: [10.0727, 77.2228], price: "Ticket price not verified", cost: null, verified: false, hours: "Jeep tours before sunrise", closed: [], minutes: 240, tags: ["nature"], dayTrip: { label: "35 km E" }, description: "Said to be the world's highest tea estate; sunrise above the clouds." },
    { id: "attukal", kind: "sight", label: "Waterfall", priority: 3, name: "Attukal Waterfalls", area: "Pallivasal road", ll: [10.05344, 77.05885], price: "Free", cost: 0, verified: true, source: "Public place, no entry ticket", hours: "Daylight hours", closed: [], minutes: 45, tags: ["nature"], description: "Falls tumbling through tea gardens, strongest after the monsoon." },
    { id: "kundala", kind: "sight", label: "Lake", priority: 3, name: "Kundala Lake", area: "Kundala", ll: [10.14355, 77.19863], price: "Ticket price not verified", cost: null, verified: false, hours: "Timings not verified", closed: [], minutes: 60, tags: ["nature"], description: "Dam lake with shikara-style boats and cherry trees." },
    { id: "blossom-park", kind: "sight", label: "Park", priority: 2, name: "Blossom Hydel Park", area: "Old Munnar", ll: [10.06972, 77.06645], price: "Ticket price not verified", cost: null, verified: false, hours: "Timings not verified", closed: [], minutes: 45, tags: ["nature"], description: "Riverside garden for a short walk close to town." },
    { id: "sree-nivasa", kind: "food", priority: 3, name: "Hotel Sri Nivas", area: "Munnar town", ll: [10.08868, 77.05937], price: "Price not verified", cost: 200, verified: false, hours: "Breakfast to dinner", closed: [], minutes: 40, meals: ["b", "l", "s"], tags: ["food"], description: "Busy vegetarian hotel for Kerala meals and dosas." },
  ],
};
