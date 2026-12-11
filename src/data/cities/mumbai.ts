import type { City } from "../types";

export const mumbai: City = {
  id: "mumbai",
  name: "Mumbai",
  state: "Maharashtra",
  tagline: "Sea faces, Victorian Gothic and vada pav",
  center: [72.826, 18.945],
  zoom: 12.8,
  bearing: 15,
  accent: "#2f7fb5",
  places: [
    { id: "gateway-of-india", kind: "sight", wiki: "Gateway of India", skipPhotos: ["protest", "statue", "rally", "Emperor", "Skyline"], name: "Gateway of India", area: "Apollo Bunder", ll: [18.922, 72.8347], price: "Free", cost: 0, verified: false, hours: "Open all day", closed: [], minutes: 30, priority: 5, tags: ["heritage"], model: { kind: "gate", size: 26, rotation: 45, color: "#d8c3a0" }, description: "The 1924 basalt arch on the harbour, where ferries leave for Elephanta." },
    { id: "csmt", kind: "sight", wiki: "Chhatrapati Shivaji Terminus", skipPhotos: ["cotton", "board"], name: "Chhatrapati Shivaji Maharaj Terminus", area: "Fort", ll: [18.94, 72.8353], price: "Free to see; heritage tour fee not verified", cost: 0, verified: false, hours: "Station open all day", closed: [], minutes: 30, priority: 4, tags: ["heritage"], model: { kind: "station", size: 140, color: "#c9a27a" }, description: "UNESCO-listed Victorian Gothic railway station, still one of the busiest in India." },
    { id: "marine-drive", kind: "sight", wiki: "Marine Drive, Mumbai", name: "Marine Drive", area: "Netaji Subhash Road", ll: [18.944, 72.8235], price: "Free", cost: 0, verified: false, hours: "Open all day, best after dark", closed: [], minutes: 45, priority: 5, tags: ["nature"], evening: true, description: "The sweeping seafront called the Queen's Necklace for its lights at night." },
    { id: "csmvs", kind: "sight", wiki: "Chhatrapati Shivaji Maharaj Vastu Sangrahalaya", skipPhotos: ["concert", "portrait", "painting", "Vidushi"], name: "CSMVS Museum", area: "Kala Ghoda", ll: [18.9269, 72.8326], price: "Ticket price not verified", cost: null, verified: false, hours: "Timings not verified", closed: [1], minutes: 90, priority: 4, tags: ["museums"], model: { kind: "museum", size: 90, color: "#cdb79a" }, description: "The former Prince of Wales Museum with sculpture, miniature paintings and natural history." },
    { id: "haji-ali", kind: "sight", wiki: "Haji Ali Dargah", name: "Haji Ali Dargah", area: "Worli bay", ll: [18.9827, 72.8089], price: "Free", cost: 0, verified: false, hours: "Low tide is easiest", closed: [], minutes: 45, priority: 4, tags: ["spiritual"], model: { kind: "dome", size: 50, color: "#f4f1ea" }, description: "Shrine on an islet reached by a causeway that disappears at high tide." },
    { id: "banganga", kind: "sight", wiki: "Banganga Tank", name: "Banganga Tank", area: "Malabar Hill", ll: [18.9465, 72.7955], price: "Free", cost: 0, verified: false, hours: "Open all day", closed: [], minutes: 30, priority: 3, tags: ["spiritual", "heritage"], model: { kind: "tank", size: 60, color: "#bfae95" }, description: "An ancient temple tank hidden between apartment towers." },
    { id: "elephanta", kind: "sight", wiki: "Elephanta Caves", name: "Elephanta Caves", area: "Island, about 10 km by ferry", ll: [18.9633, 72.9315], price: "About ₹40 Indians, ₹600 foreign visitors plus ferry (not verified)", cost: 300, verified: false, hours: "9:30 am to 5:30 pm", closed: [1], minutes: 300, priority: 4, tags: ["heritage"], dayTrip: { label: "Ferry, 1 hr" }, description: "Rock-cut Shiva cave temples on an island in the harbour, with the great three-headed Trimurti." },
    { id: "bademiya", kind: "food", name: "Bademiya", area: "Colaba", ll: [18.9232, 72.8322], price: "Price not verified", cost: 300, verified: false, hours: "Evenings to late", closed: [], minutes: 45, meals: ["l"], tags: ["food"], description: "Late-night kebab and roll street kitchen behind the Taj." },
    { id: "kyani", kind: "food", name: "Kyani & Co.", area: "Dhobi Talao", ll: [18.944, 72.829], price: "Price not verified", cost: 150, verified: false, hours: "Mornings to evening", closed: [], minutes: 30, meals: ["b"], tags: ["food"], description: "Irani cafe from 1904: bun maska, chai and kheema pav." },
    { id: "chowpatty-bhel", kind: "food", name: "Girgaon Chowpatty bhel", area: "Chowpatty beach", ll: [18.9545, 72.815], price: "Price not verified", cost: 80, verified: false, hours: "Evenings", closed: [], minutes: 30, meals: ["s"], tags: ["food"], description: "Bhel puri and pav bhaji stalls on the beach at sunset." },
    { id: "sardar-pav-bhaji", kind: "food", name: "Sardar Pav Bhaji", area: "Tardeo", ll: [18.97, 72.814], price: "Price not verified", cost: 200, verified: false, hours: "Lunch to late", closed: [], minutes: 40, meals: ["l"], tags: ["food"], description: "Pav bhaji swimming in butter. Expect a queue." },
    { id: "ashok-vada-pav", kind: "food", name: "Ashok Vada Pav", area: "Dadar", ll: [19.0215, 72.837], price: "Price not verified", cost: 30, verified: false, hours: "Daytime", closed: [], minutes: 20, meals: ["b", "s"], tags: ["food"], description: "The vada pav often credited with the chura pav trick." },
  ],
};
