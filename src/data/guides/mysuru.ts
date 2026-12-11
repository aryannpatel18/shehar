import type { CityGuide } from "./types";

export const mysuru: CityGuide = {
  city: "mysuru",
  trails: [
    {
      id: "royal-mysuru", kind: "heritage", title: "Palaces and the market", when: "Start at 10 am",
      blurb: "The royal palace, the old palace art gallery and the flower and spice stalls of Devaraja Market.",
      stops: [
        { place: "mysore-palace", note: "Shoes off; no photos inside the halls." },
        { place: "jaganmohan", note: "Art gallery with Raja Ravi Varma paintings." },
        { place: "devaraja-market", note: "Jasmine, kumkum powder and bananas in heaps." },
        { place: "st-philomena", note: "Neo-Gothic spires on the north side of town.", by: "ride" },
      ],
    },
    {
      id: "mysuru-food", kind: "food", title: "Dosa, pak and meals", when: "Start at 8 am",
      blurb: "The city's famous soft dosa, Mysore pak from its birthplace's descendants and a banana-leaf lunch.",
      stops: [
        { place: "mylari", note: "Soft butter dosa with coconut chutney." },
        { place: "guru-sweets", note: "Mysore pak, said to be from the palace cook's family." },
        { place: "rrr-mysuru", note: "Andhra-style meals on a banana leaf." },
      ],
    },
    {
      id: "mysuru-evening", kind: "sunset", title: "Chamundi Hills and the lit palace", when: "Start around 4 pm",
      blurb: "Up to the hill temple for sunset, then back to see the palace lit by nearly 100,000 bulbs (Sundays and holidays).",
      stops: [
        { place: "chamundi", note: "Hilltop temple and the giant Nandi bull on the way." },
        { place: "mysore-palace", note: "Lights on 7 to 7:45 pm on Sundays and holidays.", by: "ride" },
      ],
    },
  ],
  dishes: [
    { id: "mylari-dosa", name: "Mylari dosa", blurb: "Small, soft, butter-rich dosas.", price: "₹60 to ₹120", veg: true, places: ["mylari"] },
    { id: "mysore-pak", name: "Mysore pak", blurb: "Gram flour, sugar and lots of ghee, born in the palace kitchen.", price: "₹500 to ₹900 a kg", veg: true, places: ["guru-sweets"] },
    { id: "nati-meals", name: "Non-veg meals", blurb: "Mutton pulao and chops at a local favourite.", price: "₹200 to ₹400", veg: false, places: ["hanumanthu", "rrr-mysuru"] },
    { id: "filter-coffee-mysuru", name: "Filter coffee and tiffin", blurb: "Idli, vada and strong coffee at an old tiffin room.", price: "₹50 to ₹120", veg: true, places: ["gtr-mysuru"] },
  ],
  night: { lit: ["mysore-palace"], late: [] },
  areas: [
    { id: "palace", name: "Palace and old centre", ll: [12.307, 76.652], best: "Morning", vibe: "The palace, the market and the city's oldest eateries.", places: ["mysore-palace", "jaganmohan", "devaraja-market", "guru-sweets", "rrr-mysuru", "hanumanthu", "mylari"] },
    { id: "chamundi-area", name: "Chamundi Hills", ll: [12.275, 76.67], best: "Evening", vibe: "Temple hill with views over the city and plains.", places: ["chamundi", "mysore-zoo"] },
    { id: "outskirts", name: "Srirangapatna and KRS", ll: [12.42, 76.63], best: "Day trip", vibe: "Tipu Sultan's island fort and the musical fountain gardens.", places: ["srirangapatna", "brindavan"] },
  ],
  climate: {
    hi: [29, 31, 34, 34, 33, 29, 27, 28, 29, 29, 28, 28], lo: [16, 17, 19, 21, 21, 20, 20, 20, 19, 19, 18, 16], rain: [3, 5, 15, 70, 140, 70, 80, 90, 120, 180, 60, 15],
    best: [9, 10, 11, 0, 1], avoid: [3], note: "Pleasant most of the year. October is Dasara, the city's biggest event; book early.",
  },
  festivals: [
    { name: "Mysuru Dasara", months: [8, 9], when: "September or October", blurb: "Ten days of lights, the palace lit every night and a royal elephant procession." },
  ],
  getting: {
    arrive: [
      { from: "Mysuru Junction station", distance: "About 2 km from the palace", options: [{ how: "Auto", fare: "₹60 to ₹120", time: "10 min" }] },
      { from: "Bengaluru Airport", distance: "About 180 km", options: [{ how: "Taxi", fare: "₹4,000 to ₹5,500", time: "3 to 4 hours" }, { how: "Train from Bengaluru city", fare: "₹100 to ₹700", time: "2 to 3 hours" }] },
    ],
    local: [
      { mode: "Auto", fare: "₹50 to ₹200" },
      { mode: "Day taxi to Srirangapatna and KRS", fare: "₹1,500 to ₹2,500" },
    ],
    tips: ["The palace light show runs only on Sundays, holidays and every night of Dasara.", "Mysore silk and sandalwood are best bought at government emporiums."],
  },
  costs: { stay: [700, 2500, 9000], food: [250, 700, 1800], transport: [200, 600, 2000] },
  gems: ["gtr-mysuru", "jaganmohan", "rail-museum"],
  photo: ["mysore-palace", "st-philomena", "devaraja-market", "chamundi"],
};
