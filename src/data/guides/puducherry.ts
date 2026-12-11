import type { CityGuide } from "./types";

export const puducherry: CityGuide = {
  city: "puducherry",
  trails: [
    {
      id: "french-cafes", kind: "food", title: "French Quarter cafes", when: "Start around 9 am",
      blurb: "Croissants, a courtyard cafe, a South Indian lunch and a coffee by the sea.",
      stops: [
        { place: "baker-street", note: "Croissants and quiche for breakfast." },
        { place: "cafe-des-arts", note: "Coffee in a colourful courtyard." },
        { place: "surguru", note: "South Indian meals for lunch." },
        { place: "le-cafe", note: "Open all night, right on the promenade." },
      ],
    },
    {
      id: "white-town", kind: "heritage", title: "White Town walk", when: "Start at 8 am",
      blurb: "The Aurobindo Ashram, a temple elephant, the town museum, mustard-yellow colonial streets and the gothic basilica.",
      stops: [
        { place: "aurobindo-ashram", note: "Quiet meditation around the founder's flower-covered tomb." },
        { place: "manakula", note: "Ganesh temple with a painted hall." },
        { place: "pondy-museum", note: "Chola bronzes and French-era furniture." },
        { place: "white-town", note: "Wander the bougainvillea-draped streets." },
        { place: "sacred-heart", note: "The neo-gothic basilica with stained glass." },
      ],
    },
    {
      id: "promenade-evening", kind: "sunset", title: "Evening on the promenade", when: "Start around 5 pm",
      blurb: "The sea-front closes to traffic in the evening and the whole town comes out to walk.",
      stops: [
        { place: "french-war-memorial", note: "The memorial, lit at night." },
        { place: "promenade", note: "Walk the rocky shore as the light goes." },
        { place: "le-cafe", note: "Coffee or dinner facing the sea." },
      ],
    },
  ],
  dishes: [
    { id: "croissant", name: "French bakery", blurb: "Croissants, baguettes and pastries, a French legacy.", price: "₹80 to ₹250", veg: true, when: "Morning", places: ["baker-street", "cafe-des-arts"] },
    { id: "meals", name: "South Indian meals", blurb: "A full banana-leaf or thali lunch, Tamil style.", price: "₹150 to ₹250", veg: true, when: "Lunch", places: ["surguru"] },
    { id: "creole", name: "Pondicherry Creole", blurb: "Tamil and French cooking mixed: dishes like meen moilee and prawn curry with French techniques. Ask at heritage hotels.", price: "₹400 to ₹800", veg: false, places: [] },
    { id: "filter-coffee", name: "Coffee by the sea", blurb: "Coffee on the promenade at any hour.", price: "₹100 to ₹250", veg: true, places: ["le-cafe"] },
  ],
  night: { lit: ["french-war-memorial", "sacred-heart", "promenade"], late: ["le-cafe"] },
  areas: [
    { id: "white-town", name: "White Town (French Quarter)", ll: [11.933, 79.834], best: "Morning", vibe: "Yellow and white villas, bougainvillea, cafes and the sea-front promenade.", places: ["white-town", "promenade", "aurobindo-ashram", "pondy-museum", "french-war-memorial", "baker-street", "cafe-des-arts", "le-cafe"] },
    { id: "tamil-quarter", name: "Tamil quarter", ll: [11.932, 79.83], best: "Late afternoon", vibe: "Busy markets, temples and Tamil-style houses with verandas.", places: ["manakula", "surguru", "sacred-heart"] },
    { id: "auroville", name: "Auroville", ll: [12.007, 79.81], best: "Morning", vibe: "The experimental township in the forest, with the golden Matrimandir.", places: ["auroville"] },
  ],
  climate: {
    hi: [29, 30, 32, 34, 37, 37, 35, 34, 34, 32, 30, 29], lo: [21, 22, 24, 27, 28, 28, 27, 26, 26, 25, 23, 22], rain: [50, 15, 10, 15, 45, 50, 80, 130, 120, 280, 350, 180],
    best: [11, 0, 1, 2], avoid: [4, 5, 10], note: "December to March is warm and breezy. May and June are hot. October and November bring the heavy northeast monsoon and occasional cyclones.",
  },
  festivals: [
    { name: "Pongal", months: [0], when: "Mid January", blurb: "The Tamil harvest festival with kolam drawings on every doorstep." },
    { name: "International Yoga Festival", months: [0], when: "Early January", blurb: "Yoga sessions and talks across the town." },
    { name: "Bastille Day", months: [6], when: "14 July", blurb: "French veterans parade and a ceremony on the promenade." },
  ],
  getting: {
    arrive: [
      { from: "Chennai Airport", distance: "About 140 km", options: [{ how: "Cab via the East Coast Road", fare: "₹3,000 to ₹4,000", time: "3 to 3.5 h" }, { how: "Bus", fare: "₹150 to ₹300", time: "3.5 to 4 h" }] },
      { from: "Puducherry railway station", distance: "South edge of the old town", options: [{ how: "Auto", fare: "₹50 to ₹100", time: "5 to 10 min" }] },
    ],
    local: [
      { mode: "Rented bicycle or scooter", fare: "₹100 to ₹400 a day", note: "The easiest way to explore." },
      { mode: "Auto rickshaw", fare: "₹50 to ₹150", note: "Agree the fare first." },
    ],
    tips: ["The promenade closes to vehicles in the evening.", "Matrimandir's inner chamber needs a booking in advance."],
  },
  costs: { stay: [700, 3000, 10000], food: [350, 1100, 3000], transport: [150, 500, 1500] },
  gems: ["pondy-museum", "paradise-beach", "manakula"],
  photo: ["white-town", "sacred-heart", "promenade", "auroville"],
};
