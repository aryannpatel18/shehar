import type { CityExtras } from "../types";

export const agra: CityExtras = {
  areas: [
    { id: "taj-ganj", name: "Taj Ganj", ll: [27.17, 78.042], best: "Sunrise", vibe: "The lanes right by the Taj's gates, full of rooftop cafes with views of the domes.", places: ["taj-mahal"] },
    { id: "fort-kinari", name: "Agra Fort and Kinari Bazaar", ll: [27.183, 78.018], best: "Late morning", vibe: "The red fort, the old Jama Masjid and the crowded wholesale bazaars behind it.", places: ["agra-fort", "jama-masjid-agra", "ram-babu-paranthe"] },
    { id: "sadar", name: "Sadar Bazaar", ll: [27.16, 78.01], best: "Evening", vibe: "The cantonment market where Agra comes out to eat: chaat, rolls and sweet shops.", places: ["sadar-chaat-gali", "mama-franky", "panchhi-petha", "deviram"] },
    { id: "east-bank", name: "East bank of the Yamuna", ll: [27.187, 78.036], best: "Late afternoon", vibe: "Quieter gardens and tombs, with the best sunset view of the Taj.", places: ["itimad-ud-daulah", "mehtab-bagh"] },
  ],
  climate: {
    hi: [22, 26, 32, 38, 42, 41, 35, 33, 33, 33, 29, 24], lo: [7, 10, 15, 21, 26, 29, 27, 26, 24, 18, 12, 8], rain: [13, 12, 8, 6, 12, 60, 230, 230, 140, 25, 3, 5],
    best: [10, 11, 1, 2], avoid: [4, 5], note: "October to March is best. December and January mornings can be foggy, which hides the Taj at sunrise. May and June are extremely hot.",
  },
  festivals: [
    { name: "Taj Mahotsav", months: [1], when: "February, about ten days", blurb: "Crafts, food and folk performances at Shilpgram, near the Taj's east gate." },
    { name: "Full-moon night viewing", months: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], when: "Five nights around each full moon", blurb: "Small groups can see the Taj by moonlight. Tickets are sold a day ahead; not on Fridays." },
    { name: "Holi", months: [2], when: "March", blurb: "Colours in the streets of the old city." },
  ],
  getting: {
    arrive: [
      { from: "Agra Cantt railway station", distance: "About 6 km from the Taj", options: [{ how: "Prepaid auto", fare: "₹150 to ₹250", time: "20 to 30 min" }, { how: "App cab", fare: "₹200 to ₹350", time: "20 to 30 min" }] },
      { from: "From Delhi by road", distance: "About 230 km on the Yamuna Expressway", options: [{ how: "Private cab, day return", fare: "₹3,500 to ₹5,500", time: "3 to 4 h each way" }] },
    ],
    local: [
      { mode: "Auto or e-rickshaw", fare: "₹50 to ₹200", note: "Petrol vehicles stop about 500 m from the Taj; walk or take the electric shuttle." },
      { mode: "Cab for the day", fare: "₹1,500 to ₹2,500", note: "Good if you add Fatehpur Sikri." },
    ],
    tips: ["The Taj is closed on Fridays.", "Buy Taj tickets online to skip the ticket queue; the mausoleum entry is an extra ticket."],
  },
  costs: { stay: [600, 2200, 10000], food: [300, 900, 2500], transport: [200, 700, 2000] },
  gems: ["itimad-ud-daulah", "mehtab-bagh", "akbar-tomb", "ram-babu-paranthe"],
  photo: ["taj-mahal", "mehtab-bagh", "agra-fort", "fatehpur-sikri"],
};
