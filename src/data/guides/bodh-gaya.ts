import type { CityGuide } from "./types";

export const bodhGaya: CityGuide = {
  city: "bodh-gaya",
  trails: [
    {
      id: "enlightenment", kind: "heritage", title: "Where the Buddha woke up", when: "Start at 6 am for the morning chants",
      blurb: "The temple, the tree and the lotus lake at the centre of the Buddhist world, then the museum next door.",
      stops: [
        { place: "mahabodhi", note: "Leave shoes at the gate; phones go in a locker." },
        { place: "bodhi-tree", note: "A descendant of the tree the Buddha sat beneath." },
        { place: "muchalinda", note: "The lake where a serpent king sheltered the Buddha from a storm." },
        { place: "bodhgaya-museum", note: "Ancient railings and carvings from the first temple." },
      ],
    },
    {
      id: "monasteries", kind: "heritage", title: "Monasteries of many countries", when: "Start around 9 am",
      blurb: "Buddhist countries have built temples here in their own styles. Walk from Tibet to Thailand to the 25 m Great Buddha.",
      stops: [
        { place: "tibetan-monastery-bg", note: "Prayer wheels and a large Buddha inside." },
        { place: "thai-monastery", note: "Golden curved roofs in Thai temple style." },
        { place: "great-buddha", note: "The giant stone Buddha, surrounded by statues of his disciples." },
      ],
    },
    {
      id: "bodhgaya-food", kind: "food", title: "Tibetan cafes and bakeries", when: "Start around noon",
      blurb: "Travellers' cafes with Tibetan, Japanese and Indian food, all a short walk apart.",
      stops: [
        { place: "tibet-om-cafe", note: "Thukpa, momos and bread from its bakery." },
        { place: "be-happy-cafe", note: "Coffee, cakes and pasta." },
        { place: "fujiya-green", note: "Tibetan and Japanese plates for dinner." },
      ],
    },
  ],
  dishes: [
    { id: "thukpa-bg", name: "Thukpa and momos", blurb: "Tibetan noodle soup and dumplings, made by the town's Tibetan cooks.", price: "₹120 to ₹250", veg: false, places: ["tibet-om-cafe", "fujiya-green"] },
    { id: "litti-chokha", name: "Litti chokha", blurb: "Bihar's roasted wheat balls stuffed with sattu, with smoky mashed aubergine. Found at street stalls around town.", price: "₹40 to ₹100", veg: true, places: [] },
    { id: "tilkut", name: "Tilkut", blurb: "Gaya's crisp sesame and jaggery sweet, made fresh in winter.", price: "₹300 to ₹500 a kg", veg: true, places: [] },
  ],
  night: { lit: ["mahabodhi"], late: [] },
  areas: [
    { id: "temple", name: "Mahabodhi complex", ll: [24.6958, 84.9912], best: "Early morning", vibe: "Pilgrims from every Buddhist country praying, chanting and doing prostrations.", places: ["mahabodhi", "bodhi-tree", "muchalinda", "bodhgaya-museum", "tibet-om-cafe"] },
    { id: "monastery-belt", name: "Monastery quarter", ll: [24.693, 84.985], best: "Morning", vibe: "Quiet streets lined with national temples and the Great Buddha.", places: ["tibetan-monastery-bg", "thai-monastery", "great-buddha", "be-happy-cafe", "fujiya-green"] },
  ],
  climate: {
    hi: [23, 27, 33, 38, 40, 37, 33, 32, 32, 31, 28, 24], lo: [9, 12, 17, 23, 27, 28, 26, 26, 25, 21, 14, 10], rain: [15, 15, 10, 8, 20, 170, 280, 280, 200, 50, 8, 5],
    best: [10, 11, 0, 1], avoid: [4, 5], note: "November to February is cool and the pilgrim season, with monks from across Asia. Summers are very hot.",
  },
  festivals: [
    { name: "Buddha Purnima", months: [3, 4], when: "April or May full moon", blurb: "The Buddha's birthday, enlightenment and death, marked with lamps and processions." },
    { name: "Kagyu Monlam", months: [11, 0], when: "December or January", blurb: "Thousands of Tibetan monks gather for days of prayer." },
    { name: "Pitru Paksha", months: [8], when: "September", blurb: "Hindu pilgrims crowd nearby Gaya to make offerings for their ancestors." },
  ],
  getting: {
    arrive: [
      { from: "Gaya Airport", distance: "About 10 km", options: [{ how: "Taxi", fare: "₹400 to ₹700", time: "20 min" }] },
      { from: "Gaya Junction station", distance: "About 15 km", options: [{ how: "Shared auto", fare: "₹30 to ₹50", time: "30 to 40 min" }, { how: "Taxi", fare: "₹500 to ₹800", time: "30 min" }] },
    ],
    local: [
      { mode: "On foot", fare: "Free", note: "Almost everything is within 2 km of the temple." },
      { mode: "E-rickshaw", fare: "₹20 to ₹100" },
      { mode: "Day trip to Rajgir and Nalanda", fare: "₹2,500 to ₹3,500 by taxi" },
    ],
    tips: ["Mahabodhi charges a small fee for phones and cameras; dress modestly.", "Most monasteries close for lunch, roughly noon to 2 pm."],
  },
  costs: { stay: [500, 2000, 7000], food: [250, 700, 1800], transport: [100, 400, 1500] },
  gems: ["muchalinda", "thai-monastery", "bodhgaya-museum"],
  photo: ["mahabodhi", "great-buddha", "bodhi-tree"],
};
