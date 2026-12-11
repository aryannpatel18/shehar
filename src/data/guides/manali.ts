import type { CityGuide } from "./types";

export const manali: CityGuide = {
  city: "manali",
  trails: [
    {
      id: "manali-cafes", kind: "food", title: "Cafes from town to Old Manali", when: "Start around noon",
      blurb: "Trout lunch in an old garden, coffee and cookies in Old Manali, then a riverside dinner.",
      stops: [
        { place: "johnsons", note: "Local trout in a garden restaurant." },
        { place: "dylans", note: "Coffee and a famous cookie." },
        { place: "cafe-1947", note: "Dinner by the river with live music some nights." },
      ],
    },
    {
      id: "temples-village", kind: "heritage", title: "Hadimba and Old Manali", when: "Start at 9 am",
      blurb: "The wooden temple in a cedar forest, then the stone-and-timber village and its old Manu temple.",
      stops: [
        { place: "hadimba", note: "Carved pagoda-style temple from 1553 among deodars." },
        { place: "old-manali", note: "Old houses, apple orchards and cafes." },
        { place: "manu-temple", note: "Temple to the sage Manu, up the lane." },
      ],
    },
    {
      id: "vashisht-jogini", kind: "nature", title: "Hot springs and Jogini Falls", when: "Start around 10 am",
      blurb: "Soak in the sulphur springs at Vashisht, then hike through orchards to a waterfall.",
      stops: [
        { place: "vashisht", note: "Public hot-spring baths at the temple." },
        { place: "jogini-falls", note: "About an hour's walk up through the village." },
      ],
    },
  ],
  dishes: [
    { id: "siddu", name: "Siddu", blurb: "Steamed wheat bread stuffed with poppy-seed or walnut paste, served with ghee.", price: "₹80 to ₹150", veg: true, when: "Evening", places: ["siddu-stalls"] },
    { id: "trout", name: "Himalayan trout", blurb: "Fresh river trout, grilled or pan-fried.", price: "₹500 to ₹900", veg: false, places: ["johnsons"] },
    { id: "cafe-food", name: "Old Manali cafe food", blurb: "Wood-fired pizza, pasta and cakes in laid-back hillside cafes.", price: "₹250 to ₹600", veg: true, places: ["dylans", "cafe-1947"] },
  ],
  night: { lit: ["mall-road-manali"], late: ["cafe-1947", "johnsons"] },
  areas: [
    { id: "town", name: "Mall Road and town", ll: [32.242, 77.189], best: "Evening", vibe: "The busy main street with shops, snack stalls and the bus stand.", places: ["mall-road-manali", "siddu-stalls", "johnsons"] },
    { id: "old-manali", name: "Old Manali", ll: [32.256, 77.18], best: "Afternoon", vibe: "The old village across the river, full of cafes, guesthouses and orchards.", places: ["old-manali", "manu-temple", "dylans", "cafe-1947"] },
    { id: "dhungri", name: "Dhungri forest", ll: [32.248, 77.181], best: "Morning", vibe: "Tall cedars around the Hadimba temple.", places: ["hadimba"] },
    { id: "vashisht", name: "Vashisht", ll: [32.268, 77.188], best: "Morning", vibe: "A hillside village with hot springs and the trail to Jogini Falls.", places: ["vashisht", "jogini-falls"] },
  ],
  climate: {
    hi: [9, 11, 15, 20, 24, 27, 26, 25, 24, 21, 16, 12], lo: [-2, 0, 3, 7, 10, 14, 17, 16, 12, 6, 2, -1], rain: [80, 100, 120, 70, 60, 70, 200, 180, 100, 30, 20, 40],
    best: [3, 4, 5, 8, 9], avoid: [0, 6], note: "April to June and September to October are best. Snow falls in December to February. Rohtang Pass opens around May. July and August bring landslides.",
  },
  festivals: [
    { name: "Hadimba Devi fair", months: [4], when: "May", blurb: "Folk dances and a village fair at the temple." },
    { name: "Kullu Dussehra", months: [9], when: "October, a week", blurb: "Hundreds of village deities carried to Kullu's Dhalpur ground." },
    { name: "Winter Carnival", months: [0], when: "January", blurb: "Folk dance, music and winter sports." },
  ],
  getting: {
    arrive: [
      { from: "Kullu Airport (Bhuntar)", distance: "About 50 km", options: [{ how: "Cab", fare: "₹1,800 to ₹2,500", time: "1.5 to 2 h" }] },
      { from: "From Delhi by bus", distance: "About 540 km", options: [{ how: "Overnight Volvo bus", fare: "₹1,200 to ₹2,500", time: "12 to 14 h" }] },
    ],
    local: [
      { mode: "Auto rickshaw", fare: "₹100 to ₹300", note: "Fixed union rates." },
      { mode: "Rented scooter", fare: "₹500 to ₹800 a day" },
      { mode: "Taxi to Solang or Rohtang", fare: "₹1,500 to ₹4,000", note: "Rohtang needs an online permit and closes in winter." },
    ],
    tips: ["Book Rohtang permits online a day or two ahead.", "In winter, check road status before heading to Solang or beyond."],
  },
  costs: { stay: [600, 3000, 12000], food: [350, 1000, 3000], transport: [200, 1000, 3000] },
  gems: ["manu-temple", "jogini-falls", "dylans"],
  photo: ["hadimba", "solang", "rohtang", "old-manali"],
};
