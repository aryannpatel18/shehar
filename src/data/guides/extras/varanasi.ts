import type { CityExtras } from "../types";

export const varanasi: CityExtras = {
  areas: [
    { id: "ghats", name: "The ghats and Vishwanath Gali", ll: [25.309, 83.011], best: "Sunrise and sunset", vibe: "The holy centre: steps down to the river, the golden temple and the cremation ghat.", places: ["dashashwamedh", "kashi-vishwanath", "manikarnika", "blue-lassi", "neelu-kachori", "ram-bhandar"] },
    { id: "godowlia", name: "Godowlia and Luxa", ll: [25.309, 83.005], best: "Evening", vibe: "The busy market crossing just above the ghats, famous for its chaat.", places: ["kashi-chaat", "deena-chaat"] },
    { id: "assi-bhu", name: "Assi and BHU", ll: [25.277, 82.998], best: "Early morning", vibe: "The calmer south end: the morning aarti and music at Assi, and the university's big temple.", places: ["assi-ghat", "bhu-temple", "ramnagar-fort"] },
  ],
  climate: {
    hi: [23, 27, 33, 39, 40, 38, 33, 32, 32, 32, 29, 24], lo: [9, 12, 17, 22, 26, 27, 26, 26, 25, 21, 14, 10], rain: [18, 20, 10, 5, 12, 100, 310, 300, 230, 40, 8, 4],
    best: [10, 11, 0, 1, 2], avoid: [4, 5, 6], note: "October to March is best. In the monsoon the river can flood the lower ghats and boats may stop.",
  },
  festivals: [
    { name: "Dev Deepawali", months: [10], when: "November, full moon of Kartik", blurb: "A million lamps line every ghat. The city's most spectacular night; book rooms early." },
    { name: "Maha Shivratri", months: [1, 2], when: "Feb or March", blurb: "Night-long worship and processions for Shiva, the city's god." },
    { name: "Holi", months: [2], when: "March", blurb: "Wild and colourful in the old lanes." },
    { name: "Ganga Mahotsav", months: [10], when: "November", blurb: "Five days of classical music on the ghats." },
  ],
  getting: {
    arrive: [
      { from: "Varanasi Airport (Babatpur)", distance: "About 25 km from the ghats", options: [{ how: "Prepaid or app cab", fare: "₹700 to ₹1,100", time: "45 to 70 min" }] },
      { from: "Varanasi Junction (Cantt) station", distance: "About 5 km from Godowlia", options: [{ how: "Auto or e-rickshaw", fare: "₹100 to ₹200", time: "20 to 40 min" }] },
    ],
    local: [
      { mode: "On foot along the ghats", fare: "Free", note: "Most sights are on the river, joined by the ghats and lanes." },
      { mode: "E-rickshaw", fare: "₹20 to ₹100", note: "Vehicles stop at Godowlia; walk the last part." },
      { mode: "Rowing boat", fare: "₹100 to ₹300 shared, ₹600 to ₹1,500 private", note: "Agree time and price before you get in." },
    ],
    tips: ["Phones and bags are not allowed inside Kashi Vishwanath: use the lockers.", "Do not photograph cremations at Manikarnika."],
  },
  costs: { stay: [600, 2200, 8000], food: [300, 800, 2200], transport: [200, 600, 1800] },
  gems: ["ramnagar-fort", "bhu-temple", "ram-bhandar", "neelu-kachori"],
  photo: ["dashashwamedh", "assi-ghat", "manikarnika", "sarnath"],
};
