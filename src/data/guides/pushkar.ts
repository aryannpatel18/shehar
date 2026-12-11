import type { CityGuide } from "./types";

export const pushkar: CityGuide = {
  city: "pushkar",
  trails: [
    {
      id: "pushkar-temples", kind: "heritage", title: "Lake and temples", when: "Start at 7 am",
      blurb: "Around the holy lake past its ghats to the rare Brahma temple and the South Indian-style Rangji temple.",
      stops: [
        { place: "pushkar-lake", note: "Leave shoes and phone in your bag on the ghats." },
        { place: "brahma-temple", note: "One of very few temples to Brahma in the world." },
        { place: "man-mahal", note: "A royal guesthouse on the lake." },
        { place: "rangji-temple", note: "A gopuram tower in the Rajasthani desert." },
      ],
    },
    {
      id: "pushkar-food", kind: "food", title: "Bazaar bites", when: "Start around noon",
      blurb: "Malpua straight from the pan, falafel from the backpacker stalls and a garden-cafe coffee.",
      stops: [
        { place: "sudama-malpua", note: "Syrupy fried pancakes, Pushkar's sweet." },
        { place: "falafel-bazaar", note: "Falafel wraps, a nod to Pushkar's travellers." },
        { place: "honey-spice", note: "Coffee, cakes and healthy plates." },
      ],
    },
    {
      id: "pushkar-sunset", kind: "sunset", title: "Hilltop sunset and ghat aarti", when: "Start around 4 pm",
      blurb: "Climb or ride up to Savitri temple for the view, then join the evening aarti at Sunset Ghat.",
      stops: [
        { place: "savitri-temple", note: "Steps or a ropeway up Ratnagiri hill." },
        { place: "sunset-cafe", note: "Drums and chants at the ghat as the sun goes down.", by: "ride" },
      ],
    },
  ],
  dishes: [
    { id: "malpua", name: "Malpua", blurb: "Fried pancakes soaked in sugar syrup, often with rabri.", price: "₹30 to ₹60", veg: true, places: ["sudama-malpua"] },
    { id: "falafel", name: "Falafel wrap", blurb: "Israeli-style wraps sold all along the bazaar.", price: "₹100 to ₹180", veg: true, places: ["falafel-bazaar"] },
    { id: "cafe-breakfast", name: "Lakeside breakfast", blurb: "Pancakes, shakes and chai with a view of the ghats.", price: "₹200 to ₹400", veg: true, places: ["sunset-cafe", "honey-spice"] },
  ],
  night: { lit: ["pushkar-lake"], late: ["sunset-cafe"] },
  areas: [
    { id: "ghats", name: "Lake and ghats", ll: [26.488, 74.555], best: "Sunrise", vibe: "Over 50 ghats around a sacred lake, with bells and chanting at dawn.", places: ["pushkar-lake", "man-mahal", "sunset-cafe", "rangji-temple"] },
    { id: "bazaar", name: "Main Bazaar", ll: [26.4888, 74.552], best: "Afternoon", vibe: "One long lane of food stalls, textiles and silver.", places: ["brahma-temple", "sudama-malpua", "falafel-bazaar", "honey-spice"] },
    { id: "edges", name: "Hills and fair ground", ll: [26.48, 74.543], best: "Evening", vibe: "Hilltop temples and the desert ground of the camel fair.", places: ["savitri-temple", "fair-ground"] },
  ],
  climate: {
    hi: [23, 26, 32, 37, 40, 38, 33, 31, 33, 33, 29, 25], lo: [8, 11, 16, 22, 26, 27, 25, 24, 23, 19, 13, 9], rain: [5, 5, 4, 3, 15, 50, 180, 200, 70, 10, 3, 3],
    best: [10, 11, 0, 1, 2], avoid: [4, 5], note: "November brings the camel fair and big crowds; December to February is calm and cool.",
  },
  festivals: [
    { name: "Pushkar Camel Fair", months: [10], when: "November, ending on Kartik Purnima", blurb: "Tens of thousands of camels, traders and pilgrims, with races and contests." },
    { name: "Holi", months: [2], when: "March", blurb: "A famously wild Holi in the bazaar." },
  ],
  getting: {
    arrive: [
      { from: "Ajmer Junction station", distance: "About 15 km", options: [{ how: "Taxi", fare: "₹500 to ₹800", time: "30 min" }, { how: "Bus", fare: "₹20 to ₹40", time: "45 min" }] },
      { from: "Jaipur Airport", distance: "About 150 km", options: [{ how: "Taxi", fare: "₹3,000 to ₹4,000", time: "3 hours" }] },
    ],
    local: [
      { mode: "On foot", fare: "Free", note: "The town centre is car-free and small." },
      { mode: "Scooter hire", fare: "₹300 to ₹500 a day" },
    ],
    tips: ["Pushkar is a holy town: no meat, eggs or alcohol.", "Politely refuse 'priests' who hand you flowers at the ghats and ask for money."],
  },
  costs: { stay: [500, 2500, 10000], food: [250, 700, 1800], transport: [100, 400, 1500] },
  gems: ["savitri-temple", "rangji-temple", "man-mahal"],
  photo: ["pushkar-lake", "savitri-temple", "fair-ground"],
};
