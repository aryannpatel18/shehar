import type { CityGuide } from "./types";

export const hampi: CityGuide = {
  city: "hampi",
  trails: [
    {
      id: "sacred-centre", kind: "heritage", title: "Sacred centre to the stone chariot", when: "Start at 8 am",
      blurb: "From the living Virupaksha temple through boulder-strewn ruins to the famous stone chariot at Vittala.",
      stops: [
        { place: "virupaksha", note: "Still in worship after 1,000 years; meet the temple elephant." },
        { place: "hemakuta", note: "Small temples on a rock hill above the bazaar." },
        { place: "vittala", note: "The stone chariot and the musical pillars.", by: "ride" },
      ],
    },
    {
      id: "royal-centre", kind: "heritage", title: "The royal enclosure", when: "Start around 2 pm",
      blurb: "Palaces, a queen's pavilion and the elephants' grand stable in the old Vijayanagara capital.",
      stops: [
        { place: "hazara-rama", note: "Walls carved with the Ramayana." },
        { place: "stepped-tank", note: "A precise geometric tank of black stone." },
        { place: "lotus-mahal", note: "Indo-Islamic arches in the zenana enclosure." },
        { place: "elephant-stables", note: "Eleven domed halls for the royal elephants." },
      ],
    },
    {
      id: "hampi-sunset", kind: "sunset", title: "Sunset on the boulders", when: "Start around 5 pm",
      blurb: "Watch the sun set over the boulder landscape, then dinner on a rooftop.",
      stops: [
        { place: "hemakuta", note: "Easy climb and the classic sunset spot." },
        { place: "gopi-rooftop", note: "Rooftop dinner in Hampi Bazaar." },
      ],
    },
  ],
  dishes: [
    { id: "banana-leaf", name: "Banana-leaf meals", blurb: "South Indian thali on a leaf, eaten sitting on mats.", price: "₹200 to ₹400", veg: true, places: ["mango-tree"] },
    { id: "rooftop-thali", name: "Rooftop thali and pancakes", blurb: "Travellers' food from Indian to Israeli, all vegetarian.", price: "₹150 to ₹350", veg: true, places: ["gopi-rooftop"] },
  ],
  night: { lit: ["virupaksha"], late: [] },
  areas: [
    { id: "bazaar", name: "Hampi Bazaar", ll: [15.335, 76.461], best: "Morning", vibe: "The main temple, guesthouses and cafes among the boulders.", places: ["virupaksha", "hemakuta", "matanga", "mango-tree", "gopi-rooftop"] },
    { id: "vittala-area", name: "Vittala and the river", ll: [15.34, 76.472], best: "Early morning", vibe: "The finest temple, reached along the Tungabhadra.", places: ["vittala"] },
    { id: "royal", name: "Royal Centre", ll: [15.319, 76.469], best: "Afternoon", vibe: "Palace platforms, tanks and stables of the old capital.", places: ["lotus-mahal", "elephant-stables", "hazara-rama", "stepped-tank"] },
  ],
  climate: {
    hi: [30, 33, 36, 38, 37, 33, 30, 30, 31, 31, 30, 29], lo: [17, 19, 22, 25, 25, 23, 22, 22, 21, 21, 19, 17], rain: [2, 2, 8, 25, 60, 70, 80, 100, 130, 110, 30, 8],
    best: [10, 11, 0, 1], avoid: [3, 4], note: "November to February is ideal. Summer heat on the rocks is intense; start early.",
  },
  festivals: [
    { name: "Hampi Utsav", months: [0, 1], when: "Usually January or February", blurb: "Music, dance and light shows among the ruins." },
    { name: "Virupaksha car festival", months: [2, 3], when: "March or April", blurb: "The temple chariot is pulled down Hampi Bazaar." },
  ],
  getting: {
    arrive: [
      { from: "Hosapete Junction station", distance: "About 13 km", options: [{ how: "Auto", fare: "₹250 to ₹400", time: "30 min" }, { how: "Bus", fare: "₹20 to ₹30", time: "40 min" }] },
      { from: "Jindal Vijaynagar Airport", distance: "About 40 km", options: [{ how: "Taxi", fare: "₹1,200 to ₹1,800", time: "1 hour" }] },
    ],
    local: [
      { mode: "Bicycle or scooter", fare: "₹100 to ₹400 a day" },
      { mode: "Auto for the day", fare: "₹1,000 to ₹1,500" },
      { mode: "Coracle ferry", fare: "₹50 to ₹100", note: "Crosses to Hippie Island side when the river allows." },
    ],
    tips: ["One Vittala ticket covers Lotus Mahal and the Elephant Stables on the same day.", "Carry plenty of water; shade is scarce."],
  },
  costs: { stay: [500, 2000, 8000], food: [250, 600, 1500], transport: [100, 500, 1500] },
  gems: ["matanga", "stepped-tank", "hazara-rama"],
  photo: ["vittala", "virupaksha", "matanga", "lotus-mahal"],
};
