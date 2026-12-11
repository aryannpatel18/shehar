import type { CityGuide } from "./types";

export const shimla: CityGuide = {
  city: "shimla",
  trails: [
    {
      id: "mall-road-bites", kind: "food", title: "Bazaars and Mall Road bites", when: "Start around 10 am",
      blurb: "Chole bhature in Lakkar Bazaar, a Himachali thali, momos in the middle bazaar and coffee where Shimla has met for decades.",
      stops: [
        { place: "sita-ram-lucchi", note: "Chole with fried lucchi, a Shimla institution." },
        { place: "himachali-rasoi", note: "Siddu and a Himachali dham-style thali." },
        { place: "dim-sum-shimla", note: "Steamed momos down in the middle bazaar." },
        { place: "ich-shimla", note: "Coffee and cutlets at the Indian Coffee House." },
      ],
    },
    {
      id: "colonial-shimla", kind: "heritage", title: "British summer capital walk", when: "Start at 10 am",
      blurb: "From the Ridge along Mall Road and over the hill to the grand Viceregal Lodge, where the Raj ran India every summer.",
      stops: [
        { place: "christ-church-shimla", note: "The yellow neo-Gothic church on the Ridge." },
        { place: "the-ridge", note: "Shimla's open square with mountain views." },
        { place: "gaiety-theatre", note: "Victorian theatre on Mall Road." },
        { place: "kali-bari", note: "Hilltop temple with views over the town." },
        { place: "state-museum-shimla", note: "Pahari miniature paintings and local crafts." },
        { place: "viceregal-lodge", note: "Guided tour of the Viceroy's residence. Closed Mondays." },
      ],
    },
    {
      id: "jakhu-sunset", kind: "sunset", title: "Jakhu Hill to the Ridge", when: "Start around 3 pm",
      blurb: "Up through the deodars to the Hanuman temple at the top of Shimla, then down to the Ridge as the lights come on across the hills.",
      stops: [
        { place: "jakhu", note: "Take the ropeway or walk up. Watch your glasses: the monkeys grab them." },
        { place: "lakkar-bazaar", note: "Wooden toys and crafts on the way down." },
        { place: "the-ridge", note: "Sunset over the hills from the Ridge." },
      ],
    },
  ],
  dishes: [
    { id: "chole-bhature", name: "Chole with lucchi", blurb: "Soft fried bread with spiced chickpeas, a hearty mountain breakfast.", price: "₹60 to ₹100", veg: true, when: "Morning", places: ["sita-ram-lucchi"] },
    { id: "siddu", name: "Siddu", blurb: "Steamed wheat bread stuffed with poppy seed or walnut paste, served with ghee.", price: "₹100 to ₹200", veg: true, places: ["himachali-rasoi"] },
    { id: "momos", name: "Momos", blurb: "Steamed dumplings with fiery red chutney, perfect in the cold.", price: "₹80 to ₹150", veg: false, places: ["dim-sum-shimla"] },
    { id: "coffee-cutlet", name: "Coffee and cutlets", blurb: "The Indian Coffee House's old-school menu, served by waiters in turbans.", price: "₹50 to ₹150", veg: false, places: ["ich-shimla"] },
    { id: "bakery", name: "Bakery treats", blurb: "Cakes, patties and hot chocolate from Mall Road's bakeries.", price: "₹50 to ₹200", veg: true, places: ["krishna-bakers", "wake-and-bake", "baljees"] },
  ],
  night: {
    lit: ["the-ridge", "christ-church-shimla", "mall-road-shimla"],
    late: ["goofa", "wake-and-bake"],
  },
  areas: [
    { id: "ridge-mall", name: "The Ridge and Mall Road", ll: [31.104, 77.172], best: "Evening", vibe: "Shimla's car-free heart: Victorian buildings, cafes and the whole town out for a stroll.", places: ["the-ridge", "christ-church-shimla", "mall-road-shimla", "gaiety-theatre", "ich-shimla", "wake-and-bake", "krishna-bakers", "baljees", "goofa"] },
    { id: "lakkar-jakhu", name: "Lakkar Bazaar and Jakhu", ll: [31.105, 77.18], best: "Afternoon", vibe: "Wooden-craft shops, local food and the forest path up to Jakhu.", places: ["lakkar-bazaar", "sita-ram-lucchi", "jakhu"] },
    { id: "observatory", name: "Observatory Hill and Chaura Maidan", ll: [31.104, 77.148], best: "Morning", vibe: "The quiet west end with the museum and the Viceregal Lodge in its gardens.", places: ["viceregal-lodge", "state-museum-shimla", "kali-bari"] },
  ],
  climate: {
    hi: [9, 10, 15, 19, 23, 24, 21, 20, 20, 18, 15, 11], lo: [2, 3, 7, 11, 15, 16, 15, 15, 13, 10, 7, 4], rain: [60, 70, 60, 40, 60, 170, 420, 380, 190, 40, 10, 25],
    best: [2, 3, 4, 9, 10], avoid: [6, 7], note: "Spring and autumn are clear and pleasant. Winter is cold, sometimes with snow in January and February. July and August bring heavy rain and landslides.",
  },
  festivals: [
    { name: "Winter Carnival", months: [11, 0], when: "Late December to early January", blurb: "Music, folk dance and food stalls on the Ridge." },
    { name: "Christmas at Christ Church", months: [11], when: "24 and 25 December", blurb: "Carols and midnight mass in the church on the Ridge." },
    { name: "Summer Festival", months: [4, 5], when: "May or June", blurb: "Concerts and cultural shows on the Ridge in peak season." },
  ],
  getting: {
    arrive: [
      { from: "Chandigarh Airport", distance: "About 120 km", options: [{ how: "Cab", fare: "₹3,000 to ₹4,500", time: "3.5 to 4.5 h" }] },
      { from: "Kalka (toy train)", distance: "96 km on the UNESCO-listed narrow-gauge line", options: [{ how: "Kalka–Shimla train", fare: "₹25 to ₹600 depending on class", time: "5 to 6 h" }] },
      { from: "Shimla Airport (Jubbarhatti)", distance: "About 22 km", options: [{ how: "Cab", fare: "₹800 to ₹1,200", time: "45 to 60 min" }] },
    ],
    local: [
      { mode: "On foot", fare: "Free", note: "Mall Road and the Ridge are closed to most cars." },
      { mode: "Public lift, Cart Road to Mall Road", fare: "₹10 to ₹20" },
      { mode: "Taxi", fare: "₹300 to ₹800 for most hops", note: "Fixed rates; roads are steep and slow." },
    ],
    tips: ["Book the toy train well ahead in summer and around Christmas.", "Carry a warm layer all year: evenings get cold."],
  },
  costs: { stay: [700, 3000, 12000], food: [350, 1000, 3000], transport: [150, 700, 2200] },
  gems: ["kali-bari", "state-museum-shimla", "sita-ram-lucchi", "tara-devi"],
  photo: ["the-ridge", "christ-church-shimla", "viceregal-lodge", "jakhu", "kufri"],
};
