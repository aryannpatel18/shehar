import type { CityGuide } from "./types";

export const alappuzha: CityGuide = {
  city: "alappuzha",
  trails: [
    {
      id: "backwater-morning", kind: "nature", title: "Into the backwaters", when: "Start around 11 am",
      blurb: "Out onto Punnamada Lake, then board a houseboat or shikara to drift through canals lined with coconut palms and paddy fields.",
      stops: [
        { place: "punnamada", note: "The wide lake where the snake-boat race is held." },
        { place: "houseboats", note: "Board for a day cruise or an overnight stay." },
      ],
    },
    {
      id: "old-alleppey", kind: "heritage", title: "Old Alleppey", when: "Start at 9:30 am",
      blurb: "A private museum of fine art and Chinese porcelain, a temple in the old town and coffee where locals meet.",
      stops: [
        { place: "rkm-museum", note: "Ivory, porcelain and art in a striking modern building." },
        { place: "mullakkal", note: "The town's main temple, busy in the evening." },
        { place: "kream-korner", note: "Coffee or a Kerala lunch nearby." },
      ],
    },
    {
      id: "beach-sunset", kind: "sunset", title: "Lighthouse and beach at sunset", when: "Start around 4 pm",
      blurb: "Climb the old lighthouse, walk the long beach by the ruined pier, then seafood dinner.",
      stops: [
        { place: "alappuzha-lighthouse", note: "Views over the town and the sea. Closes 5:30 pm." },
        { place: "alappuzha-beach", note: "Sunset by the old pier." },
        { place: "harbour-alleppey", note: "Fish fry and karimeen for dinner." },
      ],
    },
  ],
  dishes: [
    { id: "karimeen", name: "Karimeen pollichathu", blurb: "Pearl-spot fish marinated in spice and roasted in a banana leaf. The backwaters' signature dish.", price: "₹350 to ₹600", veg: false, places: ["harbour-alleppey"] },
    { id: "houseboat-meals", name: "Houseboat meals", blurb: "Kerala rice, fish curry and coconut vegetables cooked on board by the crew.", price: "Included in most houseboat stays", veg: false, places: ["houseboats"] },
    { id: "appam-stew", name: "Appam and stew", blurb: "Lacy rice pancakes with a mild coconut stew.", price: "₹120 to ₹250", veg: false, when: "Morning", places: ["kream-korner"] },
    { id: "toddy-shop", name: "Toddy-shop fish curry", blurb: "Fiery red fish curry and tapioca from the backwater toddy shops.", price: "₹150 to ₹300", veg: false, places: [] },
  ],
  night: { lit: [], late: ["harbour-alleppey", "kream-korner"] },
  areas: [
    { id: "beach", name: "Beach and lighthouse", ll: [9.494, 76.32], best: "Sunset", vibe: "A long sandy beach with an old pier and a colonial lighthouse.", places: ["alappuzha-beach", "alappuzha-lighthouse", "harbour-alleppey", "rkm-museum"] },
    { id: "town", name: "Town and canals", ll: [9.497, 76.34], best: "Morning", vibe: "The old trading town crossed by canals, with temples, markets and cafes.", places: ["mullakkal", "kream-korner"] },
    { id: "punnamada", name: "Punnamada and the backwaters", ll: [9.505, 76.345], best: "Late morning", vibe: "Where the houseboats set off into Kerala's lakes and canals.", places: ["punnamada", "houseboats"] },
  ],
  climate: {
    hi: [31, 32, 33, 33, 32, 29, 29, 29, 30, 30, 30, 31], lo: [22, 23, 25, 26, 26, 24, 24, 24, 24, 24, 24, 23], rain: [15, 25, 45, 120, 250, 600, 500, 350, 280, 330, 180, 50],
    best: [11, 0, 1, 2], avoid: [5, 6], note: "December to March is dry and pleasant for houseboats. The monsoon is lush but very wet.",
  },
  festivals: [
    { name: "Nehru Trophy Boat Race", months: [7], when: "Usually the second Saturday of August", blurb: "Huge snake boats with 100 rowers race on Punnamada Lake." },
    { name: "Onam", months: [7, 8], when: "Aug or Sept", blurb: "Kerala's harvest festival with feasts and more boat races." },
    { name: "Christmas and New Year", months: [11], when: "December", blurb: "Peak houseboat season; the beach festival runs over New Year." },
  ],
  getting: {
    arrive: [
      { from: "Kochi Airport", distance: "About 85 km", options: [{ how: "Cab", fare: "₹2,500 to ₹3,500", time: "2 to 2.5 h" }] },
      { from: "Alappuzha railway station", distance: "Near the beach", options: [{ how: "Auto", fare: "₹50 to ₹150", time: "10 to 15 min" }] },
    ],
    local: [
      { mode: "Auto rickshaw", fare: "₹50 to ₹150 in town" },
      { mode: "State ferry", fare: "₹20 to ₹50", note: "The cheapest way to see the backwaters, alongside commuters." },
      { mode: "Houseboat", fare: "₹7,000 to ₹20,000 a night per boat", note: "Includes meals. Prices rise over Christmas." },
      { mode: "Shikara (small canopy boat)", fare: "₹500 to ₹1,000 an hour" },
    ],
    tips: ["Choose a houseboat with a government-approved certificate.", "Smaller canals are only reachable by shikara or canoe, not by houseboat."],
  },
  costs: { stay: [700, 4000, 15000], food: [300, 900, 2500], transport: [150, 500, 1500] },
  gems: ["rkm-museum", "marari", "krishnapuram"],
  photo: ["punnamada", "houseboats", "alappuzha-beach", "alappuzha-lighthouse"],
};
