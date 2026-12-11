import type { CityExtras } from "../types";

export const jaipur: CityExtras = {
  areas: [
    { id: "walled-city", name: "The Pink City (walled city)", ll: [26.925, 75.824], best: "Mornings, before the heat and traffic", vibe: "Pink arcaded bazaars, the Hawa Mahal and the City Palace, all within a short walk.", places: ["hawa-mahal", "city-palace", "jantar-mantar", "govind-dev-ji", "lmb", "wind-view-cafe"] },
    { id: "c-scheme", name: "MI Road and C Scheme", ll: [26.912, 75.808], best: "Afternoon and evening", vibe: "The modern centre: famous lassi and chai stops, chaat, and the city's best cafes.", places: ["lassiwala", "gulab-ji-chai", "tapri-central", "anokhi-cafe", "curious-life", "shree-nath-pav-bhaji", "kalkatta-chaat", "albert-hall", "masala-chowk"] },
    { id: "amer", name: "Amer", ll: [26.986, 75.851], best: "Early morning", vibe: "The old capital under its hilltop forts, with a stepwell and quiet lanes behind the palace.", places: ["amber-fort", "jaigarh", "panna-meena", "stag-cafe"] },
  ],
  climate: {
    hi: [22, 25, 31, 37, 40, 39, 34, 32, 33, 33, 28, 23], lo: [8, 11, 16, 22, 26, 28, 26, 25, 23, 19, 13, 9], rain: [7, 8, 4, 4, 15, 60, 200, 190, 80, 15, 4, 3],
    best: [10, 11, 0, 1, 2], avoid: [4, 5], note: "October to March is ideal. Winter nights are cold. May and June are scorching.",
  },
  festivals: [
    { name: "Jaipur Literature Festival", months: [0], when: "Late January, five days", blurb: "One of the world's biggest free literary festivals." },
    { name: "Makar Sankranti kite festival", months: [0], when: "14 January", blurb: "The whole walled city flies kites from its rooftops." },
    { name: "Gangaur", months: [2, 3], when: "March or April", blurb: "Women's festival with a royal procession from the City Palace." },
    { name: "Teej", months: [6, 7], when: "July or August", blurb: "Monsoon festival with swings, processions and plenty of ghevar." },
    { name: "Diwali", months: [9, 10], when: "Oct or Nov", blurb: "The bazaars compete for the best lights. Johari Bazaar is a sight." },
  ],
  getting: {
    arrive: [
      { from: "Jaipur Airport (Sanganer)", distance: "About 13 km from the walled city", options: [{ how: "App cab", fare: "₹350 to ₹550", time: "30 to 45 min" }, { how: "Prepaid taxi", fare: "₹500 to ₹700", time: "30 to 45 min" }] },
      { from: "Jaipur Junction railway station", distance: "About 4 km from Hawa Mahal", options: [{ how: "Auto or e-rickshaw", fare: "₹100 to ₹150", time: "15 to 25 min" }, { how: "Metro to Badi Chaupar", fare: "₹10 to ₹20", time: "About 15 min" }] },
    ],
    local: [
      { mode: "Metro (Pink Line)", fare: "₹6 to ₹30", note: "Useful between the station, MI Road and the walled city." },
      { mode: "Auto or e-rickshaw", fare: "₹50 to ₹150 in town", note: "Agree the fare first." },
      { mode: "App cabs", fare: "₹150 to ₹350 in town" },
      { mode: "Cab to Amer and back", fare: "₹600 to ₹1,200", note: "Add Nahargarh for a little more." },
    ],
    tips: ["A composite ticket covers Amber, Hawa Mahal, Albert Hall, Jantar Mantar, Nahargarh and more for two days.", "The walled city is easiest on foot; traffic is slow."],
  },
  costs: { stay: [600, 2500, 11000], food: [350, 1000, 3000], transport: [200, 700, 2200] },
  gems: ["panna-meena", "galtaji", "gaitore", "samrat", "govind-dev-ji"],
  photo: ["hawa-mahal", "panna-meena", "patrika-gate", "nahargarh", "jal-mahal", "albert-hall", "amber-fort"],
};
