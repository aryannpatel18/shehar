import type { City } from "../types";

export const alappuzha: City = {
  id: "alappuzha",
  name: "Alappuzha",
  state: "Kerala",
  tagline: "Houseboats on the Kerala backwaters",
  center: [76.324, 9.497],
  zoom: 13,
  bearing: 0,
  accent: "#1f8a9e",
  places: [
    { id: "houseboats", kind: "sight", label: "Houseboats", priority: 5, wiki: "Kettuvallam", name: "Houseboat jetty", area: "Finishing Point, Punnamada", ll: [9.5, 76.34], price: "Houseboat prices not verified", cost: null, verified: false, hours: "Boarding late morning", closed: [], minutes: 240, tags: ["nature", "heritage"], description: "Board a kettuvallam rice-barge houseboat for a day or a night on the backwaters." },
    { id: "punnamada", kind: "sight", label: "Backwater lake", priority: 4, wiki: "Punnamada Lake", skipPhotos: ["Kumarkom", "Kumarakom", "Location_of_Vembanad"], name: "Punnamada Lake", area: "Punnamada", ll: [9.507, 76.348], price: "Free; ₹50 Indians, ₹500 foreign visitors on race day", cost: 0, verified: true, source: "india-guide.in, 2026", hours: "Daylight; boat race in August or September", closed: [], minutes: 60, tags: ["nature", "heritage"], description: "The lake of the Nehru Trophy snake-boat race." },
    { id: "alappuzha-beach", kind: "sight", label: "Beach", priority: 4, wiki: "Alappuzha Beach", skipPhotos: ["INFACT"], name: "Alappuzha Beach", area: "Beach Road", ll: [9.493, 76.319], price: "Free", cost: 0, verified: true, source: "india-guide.in, 2026", hours: "Open all day", closed: [], minutes: 45, tags: ["nature"], evening: true, description: "Long beach with the ruins of a 150-year-old pier." },
    { id: "alappuzha-lighthouse", kind: "sight", label: "Lighthouse", priority: 3, wiki: "Alappuzha Lighthouse", skipPhotos: ["light_house_board", "Petroleum_vepour"], name: "Alappuzha Lighthouse", area: "Beach Road", ll: [9.49392, 76.32093], price: "₹20 Indians, ₹200 foreign visitors", cost: 20, verified: true, source: "india-guide.in, 2026", hours: "9 to 11:45 am, 2 to 5:30 pm", closed: [], minutes: 30, tags: ["heritage"], model: { kind: "minar", size: 60, color: "#c43b2f", clear: 40 }, description: "Climb the 1862 lighthouse for a view over coconut palms and sea." },
    { id: "mullakkal", kind: "sight", priority: 3, name: "Mullakkal Rajarajeswari Temple", area: "Mullakkal", ll: [9.497, 76.34327], price: "Free", cost: 0, verified: true, source: "india-guide.in, 2026", hours: "4 am to noon, 5 to 9 pm", closed: [], minutes: 30, tags: ["spiritual"], model: { kind: "temple", size: 40, color: "#c9a26e" }, description: "Town temple at the centre of the December festival." },
    { id: "rkm-museum", kind: "sight", priority: 2, name: "Revi Karunakaran Memorial Museum", area: "Kommady", ll: [9.49868, 76.32865], price: "₹50 Indians, ₹500 foreign visitors", cost: 50, verified: true, source: "india-guide.in, 2026", hours: "9 am to 6 pm", closed: [], minutes: 60, tags: ["museums"], model: { kind: "museum", size: 40, color: "#e7ddc8" }, description: "Private collection of ivory, crystal and Swarovski in a Kerala-style mansion." },
    { id: "krishnapuram", kind: "sight", label: "Palace", priority: 2, wiki: "Krishnapuram Palace", skipPhotos: ["SanskritBible", "Anchal_Post", "Kayamkulam_Sword", "Nairs_with"], name: "Krishnapuram Palace", area: "Kayamkulam", ll: [9.15022, 76.50879], price: "₹30 Indians, ₹300 foreign visitors", cost: 30, verified: true, source: "india-guide.in, 2026", hours: "9 am to 5 pm", closed: [], minutes: 90, tags: ["heritage", "museums"], dayTrip: { label: "45 km S" }, description: "Travancore palace with Kerala's largest single mural." },
    { id: "marari", kind: "sight", label: "Beach", priority: 3, wiki: "Mararikulam", name: "Marari Beach", area: "Mararikulam", ll: [9.602, 76.298], price: "Free", cost: 0, verified: false, hours: "Open all day", closed: [], minutes: 120, tags: ["nature"], dayTrip: { label: "13 km N" }, description: "Quiet fishing-village beach lined with palms." },
    { id: "kream-korner", kind: "food", style: "cafe", priority: 3, name: "Kream Korner", area: "Mullakkal Road", ll: [9.49646, 76.34244], price: "Price not verified", cost: 300, verified: false, hours: "Morning to night", closed: [], minutes: 40, meals: ["l", "s"], tags: ["food"], description: "Art cafe for Kerala meals, shakes and ice cream." },
    { id: "harbour-alleppey", kind: "food", priority: 3, name: "Harbour Restaurant", area: "Beach Road", ll: [9.493, 76.3215], price: "Price not verified", cost: 600, verified: false, hours: "Lunch and dinner", closed: [], minutes: 50, meals: ["l"], tags: ["food"], description: "Seafood and Kerala fish curry by the beach." },
  ],
};
