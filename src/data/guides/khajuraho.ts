import type { CityGuide } from "./types";

export const khajuraho: CityGuide = {
  city: "khajuraho",
  trails: [
    {
      id: "western-temples", kind: "heritage", title: "The Western Group", when: "Start at 8 am, before the heat",
      blurb: "The finest of the thousand-year-old Chandela temples, with their famous carvings, all inside one walled garden.",
      stops: [
        { place: "western-group", note: "Buy the ticket and get a guide at the gate." },
        { place: "kandariya", note: "The tallest and most intricate temple, covered in some 800 figures." },
        { place: "lakshmana", note: "The best-preserved temple, with a famous frieze of daily life." },
        { place: "matangeshwar", note: "Just outside the wall and still in daily worship." },
      ],
    },
    {
      id: "village-temples", kind: "heritage", title: "Jain and southern temples", when: "Start around 3 pm",
      blurb: "Quieter temples around the old village: the Jain group in the east and two lone temples in the fields to the south.",
      stops: [
        { place: "eastern-group", note: "Jain temples, including the finely carved Parsvanath." },
        { place: "southern-group", note: "Duladeo and Chaturbhuj, almost empty most afternoons.", by: "ride" },
      ],
    },
    {
      id: "khajuraho-evening", kind: "sunset", title: "Rooftop to light show", when: "Start around 5 pm",
      blurb: "Watch the temple spires turn gold from a rooftop, then sit in for the sound and light show.",
      stops: [
        { place: "raja-cafe", note: "Rooftop seats look straight onto the Western Group." },
        { place: "western-group", note: "Sound and light show in the garden after dark (timings vary)." },
      ],
    },
  ],
  dishes: [
    { id: "rooftop-breakfast", name: "Rooftop breakfast", blurb: "Pancakes, eggs and chai with a temple view.", price: "₹200 to ₹450", veg: false, places: ["raja-cafe"] },
    { id: "bundeli-thali", name: "Bundeli thali", blurb: "Local Bundelkhand food: dal, kadhi, rotis and seasonal sabzi. Ask at small dhabas in the village.", price: "₹150 to ₹300", veg: true, places: [] },
  ],
  night: { lit: ["western-group"], late: [] },
  areas: [
    { id: "western", name: "Western Group and the main road", ll: [24.852, 79.922], best: "Morning", vibe: "The big temples, cafes and hotels, all within a short walk.", places: ["western-group", "kandariya", "lakshmana", "matangeshwar", "raja-cafe"] },
    { id: "old-village", name: "Old village and Eastern Group", ll: [24.84, 79.934], best: "Afternoon", vibe: "Village lanes, Jain temples and fields to the south.", places: ["eastern-group", "southern-group"] },
  ],
  climate: {
    hi: [24, 28, 34, 40, 43, 40, 33, 31, 32, 33, 29, 25], lo: [9, 12, 17, 23, 28, 29, 26, 25, 24, 19, 13, 9], rain: [15, 15, 8, 5, 8, 100, 320, 330, 180, 30, 8, 5],
    best: [10, 11, 0, 1, 2], avoid: [4, 5], note: "November to March is pleasant for walking the temples. April to June is fiercely hot; the monsoon turns the countryside green.",
  },
  festivals: [
    { name: "Khajuraho Dance Festival", months: [1], when: "Late February", blurb: "A week of classical dance on a stage in front of the Western Group temples." },
    { name: "Maha Shivaratri", months: [1, 2], when: "February or March", blurb: "Pilgrims crowd the Matangeshwar temple for Shiva's night." },
  ],
  getting: {
    arrive: [
      { from: "Khajuraho Airport", distance: "About 5 km", options: [{ how: "Taxi or auto", fare: "₹300 to ₹500", time: "15 min" }] },
      { from: "Khajuraho railway station", distance: "About 8 km", options: [{ how: "Auto", fare: "₹200 to ₹300", time: "20 min" }] },
    ],
    local: [
      { mode: "Bicycle", fare: "₹100 to ₹200 a day", note: "The easiest way to reach the eastern and southern temples." },
      { mode: "Auto", fare: "₹100 to ₹300 per trip" },
      { mode: "Jeep safari in Panna", fare: "₹3,000 to ₹5,000 per jeep" },
    ],
    tips: ["Hire an approved guide at the Western Group gate for the stories behind the carvings.", "Carry water and a hat: there is little shade between temples."],
  },
  costs: { stay: [600, 2500, 9000], food: [300, 800, 2000], transport: [200, 600, 2000] },
  gems: ["southern-group", "matangeshwar", "eastern-group"],
  photo: ["kandariya", "lakshmana", "western-group"],
};
