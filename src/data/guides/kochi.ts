import type { CityGuide } from "./types";

export const kochi: CityGuide = {
  city: "kochi",
  trails: [
    {
      id: "fort-kochi-walk", kind: "heritage", title: "Fort Kochi walk", when: "Start at 8 am",
      blurb: "Colonial lanes from the fishing nets past the oldest European church in India to the basilica.",
      stops: [
        { place: "fishing-nets", note: "See the nets lowered in the morning." },
        { place: "st-francis", note: "Vasco da Gama was first buried here." },
        { place: "santa-cruz", note: "Painted Gothic basilica." },
        { place: "kashi-art-cafe", note: "Coffee in a gallery cafe." },
      ],
    },
    {
      id: "mattancherry", kind: "heritage", title: "Mattancherry and Jew Town", when: "Start at 10 am",
      blurb: "The Dutch Palace murals, spice warehouses and the 16th-century synagogue with its blue tiles.",
      stops: [
        { place: "mattancherry-palace", note: "Ramayana murals and royal portraits." },
        { place: "paradesi-synagogue", note: "Hand-painted Chinese tiles; closed Fridays, Saturdays and Jewish holidays." },
        { place: "jew-town", note: "Antique shops and spice merchants." },
      ],
    },
    {
      id: "kochi-food", kind: "food", title: "Biryani, seafood and sunset", when: "Start around 12 pm",
      blurb: "A famous biryani lunch, then fish fried to order by the nets at sunset.",
      stops: [
        { place: "kayees", note: "Thalassery-style biryani at lunch." },
        { place: "loafers-corner", note: "Tea on the old corner of Princess Street." },
        { place: "fish-stalls", note: "Pick a catch and have it fried at a stall nearby." },
      ],
    },
  ],
  dishes: [
    { id: "kerala-biryani", name: "Kerala biryani", blurb: "Fragrant short-grain rice biryani with mutton or chicken.", price: "₹180 to ₹300", veg: false, places: ["kayees"] },
    { id: "fish-fry", name: "Fresh fish fry", blurb: "Seer, prawns or crab, masala-fried to order.", price: "₹300 to ₹800", veg: false, places: ["fish-stalls"] },
    { id: "appam-stew", name: "Appam and stew", blurb: "Lacy rice pancakes with coconut-milk stew.", price: "₹150 to ₹300", veg: false, places: ["dal-roti"] },
    { id: "cafe-cake", name: "Cafe cake and coffee", blurb: "Homemade cakes in Fort Kochi's art cafes.", price: "₹150 to ₹300", veg: true, places: ["kashi-art-cafe", "loafers-corner"] },
  ],
  night: { lit: ["fishing-nets", "santa-cruz"], late: ["kathakali-centre"] },
  areas: [
    { id: "fort-kochi", name: "Fort Kochi", ll: [9.966, 76.242], best: "Morning", vibe: "Fishing nets, churches, art cafes and Dutch-era houses.", places: ["fishing-nets", "fort-kochi-beach", "st-francis", "santa-cruz", "kashi-art-cafe", "loafers-corner", "fish-stalls", "kathakali-centre", "dal-roti"] },
    { id: "mattancherry-area", name: "Mattancherry and Jew Town", ll: [9.958, 76.259], best: "Late morning", vibe: "Spice warehouses, antique shops and the synagogue.", places: ["mattancherry-palace", "paradesi-synagogue", "jew-town", "kayees"] },
  ],
  climate: {
    hi: [31, 32, 33, 33, 32, 29, 29, 29, 30, 30, 31, 31], lo: [23, 24, 25, 26, 26, 24, 24, 24, 24, 24, 24, 23], rain: [20, 30, 50, 130, 300, 650, 600, 380, 300, 300, 160, 40],
    best: [10, 11, 0, 1, 2], avoid: [5, 6], note: "December to February is drier and sunnier. The June to August monsoon is very heavy.",
  },
  festivals: [
    { name: "Kochi-Muziris Biennale", months: [11, 0, 1, 2], when: "December to March (every two years)", blurb: "India's biggest contemporary art show, in warehouses across Fort Kochi." },
    { name: "Cochin Carnival", months: [11], when: "Last week of December", blurb: "Parades on New Year's Eve and a giant effigy burned at midnight." },
    { name: "Onam", months: [7, 8], when: "August or September", blurb: "Kerala's harvest festival with feasts on banana leaves." },
  ],
  getting: {
    arrive: [
      { from: "Cochin International Airport", distance: "About 40 km from Fort Kochi", options: [{ how: "Taxi", fare: "₹1,200 to ₹1,800", time: "1 to 1.5 hours" }] },
      { from: "Ernakulam Junction station", distance: "About 12 km", options: [{ how: "Taxi or auto", fare: "₹350 to ₹500", time: "40 min" }, { how: "Ferry from Ernakulam jetty", fare: "₹10 to ₹40", time: "20 min" }] },
    ],
    local: [
      { mode: "Water Metro and ferries", fare: "₹20 to ₹40", note: "The most pleasant way across the harbour." },
      { mode: "Auto", fare: "₹50 to ₹200" },
      { mode: "Bicycle", fare: "₹100 to ₹250 a day" },
    ],
    tips: ["Book the evening Kathakali show early to watch the make-up being applied.", "The synagogue and palace close on certain days; check before going."],
  },
  costs: { stay: [800, 3500, 12000], food: [300, 900, 2500], transport: [150, 500, 1800] },
  gems: ["kayees", "loafers-corner", "hill-palace"],
  photo: ["fishing-nets", "paradesi-synagogue", "santa-cruz", "jew-town"],
};
