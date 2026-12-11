import type { CityGuide } from "./types";

export const mountAbu: CityGuide = {
  city: "mount-abu",
  trails: [
    {
      id: "dilwara", kind: "heritage", title: "Dilwara marble and Trevor's Tank", when: "Start at noon, when Dilwara opens to visitors",
      blurb: "Some of the finest marble carving in India, then a quiet lake in the forest to the north.",
      stops: [
        { place: "dilwara", note: "Photos aren't allowed inside; leave bags and leather at the gate." },
        { place: "trevors-tank", note: "Crocodiles, birds and forest walks around a small lake.", by: "ride" },
      ],
    },
    {
      id: "abu-sunset", kind: "sunset", title: "Lake, toad and sunset", when: "Start around 4 pm",
      blurb: "A boat on Nakki Lake, a short scramble to Toad Rock, then the crowd at Sunset Point.",
      stops: [
        { place: "nakki-lake", note: "Rowing boats and pedal boats by the hour." },
        { place: "toad-rock", note: "Short climb for a view over the lake." },
        { place: "sunset-point-abu", note: "Sun sets over the plains of Rajasthan." },
      ],
    },
    {
      id: "abu-food", kind: "food", title: "Gujarati thali and lakeside snacks", when: "Start around 1 pm",
      blurb: "A filling Gujarati lunch, then chai and snacks near the lake.",
      stops: [
        { place: "arbuda", note: "Gujarati and Rajasthani thalis near the lake." },
        { place: "chacha-cafe", note: "Popular cafe for pizza, shakes and chai." },
      ],
    },
  ],
  dishes: [
    { id: "gujarati-thali", name: "Gujarati thali", blurb: "Unlimited dal, kadhi, sabzis, rotis and a sweet.", price: "₹200 to ₹400", veg: true, places: ["arbuda"] },
    { id: "rabri", name: "Rabri", blurb: "Thickened sweet milk sold by the lake, a Mount Abu treat.", price: "₹50 to ₹120", veg: true, places: [] },
    { id: "cafe-snacks", name: "Cafe snacks", blurb: "Pizza, sandwiches, shakes and hot chocolate after the lake walk.", price: "₹150 to ₹400", veg: true, places: ["chacha-cafe"] },
  ],
  night: { lit: ["nakki-lake"], late: ["chacha-cafe"] },
  areas: [
    { id: "nakki", name: "Nakki Lake and the bazaar", ll: [24.594, 72.705], best: "Evening", vibe: "Boats, food stalls and holiday crowds on the lake promenade.", places: ["nakki-lake", "toad-rock", "sunset-point-abu", "arbuda", "chacha-cafe"] },
    { id: "dilwara-area", name: "Dilwara and the north", ll: [24.613, 72.724], best: "Afternoon", vibe: "Jain temples and forest lakes away from the bustle.", places: ["dilwara", "trevors-tank"] },
    { id: "east", name: "Achalgarh and Guru Shikhar", ll: [24.63, 72.77], best: "Morning", vibe: "Hill-fort ruins and the highest point in the Aravallis.", places: ["achalgarh", "guru-shikhar"] },
  ],
  climate: {
    hi: [21, 23, 28, 31, 33, 30, 25, 24, 26, 27, 25, 22], lo: [9, 11, 15, 19, 21, 20, 18, 18, 18, 16, 13, 10], rain: [5, 5, 3, 3, 10, 100, 600, 550, 200, 15, 5, 3],
    best: [9, 10, 11, 0, 1, 2], avoid: [4], note: "October to March is cool and clear. The monsoon is very wet but lush. May is the crowded summer holiday month.",
  },
  festivals: [
    { name: "Winter Festival", months: [11], when: "Late December", blurb: "Folk dance, music and fireworks over Nakki Lake." },
    { name: "Summer Festival", months: [4], when: "Buddha Purnima, in May", blurb: "Boat races, folk music and a sound show by the lake." },
  ],
  getting: {
    arrive: [
      { from: "Abu Road railway station", distance: "About 28 km downhill", options: [{ how: "Taxi", fare: "₹700 to ₹1,200", time: "45 min" }, { how: "Bus", fare: "₹40 to ₹80", time: "1 hour" }] },
      { from: "Udaipur Airport", distance: "About 185 km", options: [{ how: "Taxi", fare: "₹3,500 to ₹5,000", time: "4 hours" }] },
    ],
    local: [
      { mode: "On foot", fare: "Free", note: "Nakki Lake, Toad Rock and Sunset Point are all walkable." },
      { mode: "Taxi", fare: "₹1,500 to ₹2,500 for a sightseeing tour" },
    ],
    tips: ["A small entry tax is charged on vehicles entering the town.", "Dilwara opens to tourists only from noon; mornings are for worshippers."],
  },
  costs: { stay: [800, 3000, 9000], food: [300, 800, 2000], transport: [200, 800, 2500] },
  gems: ["trevors-tank", "achalgarh", "toad-rock"],
  photo: ["nakki-lake", "sunset-point-abu", "guru-shikhar", "toad-rock"],
};
