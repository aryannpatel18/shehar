import type { CityExtras } from "../types";

export const mumbai: CityExtras = {
  areas: [
    { id: "colaba-fort", name: "Colaba, Fort and Kala Ghoda", ll: [18.928, 72.833], best: "Mornings for walking, evenings for food", vibe: "Grand Victorian buildings, art galleries, old Irani cafes and the Gateway on the harbour.", places: ["gateway-of-india", "csmvs", "csmt", "britannia", "yazdani", "cafe-military", "bademiya", "aram-cst"] },
    { id: "marine-drive", name: "Marine Drive and Girgaon", ll: [18.95, 72.821], best: "Sunset", vibe: "The sweep of the bay, the beach at Chowpatty and a cluster of the best old Parsi cafes.", places: ["marine-drive", "chowpatty-bhel", "sassanian", "kyani", "b-merwan", "sardar-pav-bhaji"] },
    { id: "malabar-hill", name: "Malabar Hill and Gamdevi", ll: [18.955, 72.803], best: "Morning", vibe: "Quiet and green above the sea: an ancient temple tank and Gandhi's Bombay home.", places: ["banganga", "mani-bhavan"] },
    { id: "bandra-juhu", name: "Bandra and Juhu", ll: [19.07, 72.83], best: "Evening", vibe: "Suburban Mumbai at its liveliest: street food, sea-facing promenades and the beach.", places: ["elco", "juhu-beach"] },
  ],
  climate: {
    hi: [31, 32, 33, 33, 34, 32, 30, 30, 31, 34, 34, 32], lo: [17, 18, 21, 24, 27, 26, 25, 25, 24, 23, 21, 19], rain: [1, 0, 0, 1, 15, 520, 840, 560, 340, 90, 15, 5],
    best: [11, 0, 1, 2], avoid: [5, 6, 7], note: "Warm all year. November to February is driest and least humid. June to September brings very heavy monsoon rain.",
  },
  festivals: [
    { name: "Ganesh Chaturthi", months: [7, 8], when: "Aug or Sept, ten days", blurb: "Mumbai's biggest festival: giant Ganesh idols and huge processions to the sea on the last day." },
    { name: "Kala Ghoda Arts Festival", months: [1], when: "February, nine days", blurb: "Free art, music and talks across the Kala Ghoda streets." },
    { name: "Diwali", months: [9, 10], when: "Oct or Nov", blurb: "Lights and fireworks across the city; Marine Drive is packed." },
    { name: "Christmas in Bandra", months: [11], when: "December", blurb: "The old Catholic villages of Bandra light up with stars and cribs." },
  ],
  getting: {
    arrive: [
      { from: "Mumbai Airport (CSMIA)", distance: "About 25 km from Colaba", options: [{ how: "Metro Line 3 (Aqua Line)", fare: "₹50 to ₹70", time: "About 50 min" }, { how: "App cab", fare: "₹600 to ₹1,000", time: "50 to 90 min, traffic dependent" }, { how: "Prepaid black-and-yellow taxi", fare: "₹700 to ₹1,000", time: "50 to 90 min" }] },
      { from: "CSMT or Mumbai Central station", distance: "In south Mumbai", options: [{ how: "Black-and-yellow taxi by meter", fare: "₹50 to ₹200", time: "10 to 20 min" }] },
    ],
    local: [
      { mode: "Local train (second class)", fare: "₹5 to ₹20", note: "Fastest way north-south. Avoid 8 to 11 am and 5 to 9 pm." },
      { mode: "Metro", fare: "₹10 to ₹70" },
      { mode: "Black-and-yellow taxi", fare: "Meter from about ₹30", note: "Autos are not allowed in south Mumbai, so taxis are the norm there." },
      { mode: "Auto rickshaw (suburbs)", fare: "Meter from about ₹26" },
    ],
    tips: ["Autos only run north of Bandra and Sion. In Colaba, Fort and Marine Drive, take taxis or walk.", "The Elephanta ferry leaves from the Gateway of India."],
  },
  costs: { stay: [1200, 4500, 15000], food: [400, 1400, 4000], transport: [150, 800, 2500] },
  gems: ["banganga", "kanheri", "b-merwan", "yazdani", "mani-bhavan"],
  photo: ["gateway-of-india", "csmt", "marine-drive", "haji-ali", "dhobi-ghat", "banganga"],
};
