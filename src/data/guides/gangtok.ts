import type { CityGuide } from "./types";

export const gangtok: CityGuide = {
  city: "gangtok",
  trails: [
    {
      id: "mg-marg-bites", kind: "food", title: "MG Marg bites", when: "Start around noon",
      blurb: "Rolls, bakery treats and a Tibetan meal along Gangtok's spotless pedestrian street.",
      stops: [
        { place: "roll-house", note: "Egg and chicken rolls from a tiny counter." },
        { place: "bakers-cafe", note: "Cake and coffee with a view of the street." },
        { place: "taste-of-tibet", note: "Momos and thukpa for a proper meal." },
      ],
    },
    {
      id: "monasteries", kind: "heritage", title: "Monasteries and Tibetan art", when: "Start at 9 am",
      blurb: "A hilltop monastery above town, then the institute's rare Tibetan books and thangkas, and a chorten ringed with prayer wheels.",
      stops: [
        { place: "enchey", note: "200-year-old monastery among pines." },
        { place: "tibetology", note: "Museum of Buddhist art and manuscripts. Go by taxi." },
        { place: "do-drul", note: "Walk round turning the 108 prayer wheels." },
      ],
    },
    {
      id: "gangtok-evening", kind: "sunset", title: "Ridge to MG Marg in the evening", when: "Start around 4 pm",
      blurb: "Orchids at the flower centre on the ridge, then the evening stroll on MG Marg as the lights come on.",
      stops: [
        { place: "flower-exhibition", note: "Orchids and seasonal flowers." },
        { place: "mg-marg", note: "Gangtok's evening promenade." },
      ],
    },
  ],
  dishes: [
    { id: "momos", name: "Momos", blurb: "Steamed or fried dumplings, Sikkim's everyday snack.", price: "₹80 to ₹200", veg: false, places: ["taste-of-tibet"] },
    { id: "thukpa", name: "Thukpa", blurb: "A warming noodle soup with vegetables or meat.", price: "₹120 to ₹250", veg: false, places: ["taste-of-tibet"] },
    { id: "rolls", name: "Egg and chicken rolls", blurb: "Quick wraps, a Gangtok street favourite.", price: "₹60 to ₹150", veg: false, places: ["roll-house"] },
    { id: "sel-roti", name: "Sel roti", blurb: "A ring-shaped, sweet rice-flour bread, made at festivals and sold at local shops.", price: "₹20 to ₹40", veg: true, places: [] },
  ],
  night: { lit: ["mg-marg"], late: ["taste-of-tibet"] },
  areas: [
    { id: "mg-marg", name: "MG Marg", ll: [27.329, 88.612], best: "Evening", vibe: "A car-free boulevard with cafes, shops and benches, the centre of Gangtok life.", places: ["mg-marg", "roll-house", "bakers-cafe", "taste-of-tibet"] },
    { id: "deorali", name: "Deorali", ll: [27.314, 88.605], best: "Morning", vibe: "The quieter south end with the Tibetology institute and the chorten.", places: ["tibetology", "do-drul"] },
    { id: "upper", name: "Upper Gangtok", ll: [27.334, 88.618], best: "Morning", vibe: "Hilltop monastery and flower gardens with views across the valley.", places: ["enchey", "flower-exhibition"] },
  ],
  climate: {
    hi: [13, 15, 19, 21, 22, 23, 23, 23, 22, 21, 18, 15], lo: [5, 6, 10, 13, 15, 17, 18, 18, 17, 13, 9, 6], rain: [20, 50, 100, 250, 500, 600, 650, 550, 450, 150, 30, 15],
    best: [2, 3, 9, 10], avoid: [5, 6, 7], note: "March to May and October to November are clear and mild. The monsoon brings heavy rain and landslides.",
  },
  festivals: [
    { name: "Losar", months: [1, 2], when: "Feb or March", blurb: "Tibetan New Year with masked dances at the monasteries." },
    { name: "Saga Dawa", months: [4, 5], when: "May or June", blurb: "Buddhist processions through town." },
    { name: "Pang Lhabsol", months: [7, 8], when: "Aug or Sept", blurb: "A Sikkimese festival honouring Mount Kanchenjunga." },
  ],
  getting: {
    arrive: [
      { from: "Bagdogra Airport", distance: "About 125 km", options: [{ how: "Cab", fare: "₹3,500 to ₹5,000", time: "4 to 5 h" }, { how: "Shared jeep from Siliguri", fare: "₹400 to ₹600", time: "4 to 5 h" }] },
      { from: "Pakyong Airport", distance: "About 30 km", options: [{ how: "Cab", fare: "₹1,200 to ₹1,800", time: "1 to 1.5 h" }] },
    ],
    local: [
      { mode: "Taxi", fare: "₹100 to ₹300 in town" },
      { mode: "Tour taxi to Tsomgo Lake", fare: "₹3,000 to ₹5,000 per vehicle", note: "Needs a permit, arranged by registered agents." },
    ],
    tips: ["Tsomgo, Nathula and North Sikkim need permits; carry ID and photos.", "MG Marg bans littering and smoking."],
  },
  costs: { stay: [700, 3000, 10000], food: [300, 900, 2500], transport: [300, 1000, 2800] },
  gems: ["do-drul", "tibetology", "enchey"],
  photo: ["tsomgo", "rumtek", "mg-marg", "enchey"],
};
