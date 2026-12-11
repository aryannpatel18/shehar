import type { CityExtras } from "../types";

export const amritsar: CityExtras = {
  areas: [
    { id: "old-city", name: "Around the Golden Temple", ll: [31.621, 74.877], best: "Any time; the temple is open day and night", vibe: "The pedestrian Heritage Street, the temple complex and the old dhabas all around it.", places: ["golden-temple", "jallianwala-bagh", "partition-museum", "kulwant-kulche", "kesar-da-dhaba", "bharawan-da-dhaba"] },
    { id: "gobindgarh", name: "Gobindgarh and Durgiana", ll: [31.627, 74.864], best: "Evening", vibe: "The restored Sikh fort with its evening show, and the silver-doored Durgiana Temple.", places: ["gobindgarh", "durgiana"] },
    { id: "lawrence-road", name: "Lawrence Road and Civil Lines", ll: [31.643, 74.879], best: "Morning and late evening", vibe: "Where locals eat: puri chole for breakfast and tandoori chicken at night.", places: ["kanha-sweets", "beera-chicken", "giani-tea"] },
  ],
  climate: {
    hi: [18, 21, 26, 33, 38, 39, 35, 34, 33, 31, 26, 20], lo: [4, 7, 12, 17, 22, 25, 26, 25, 22, 15, 9, 5], rain: [30, 40, 35, 15, 20, 55, 200, 180, 80, 15, 5, 15],
    best: [1, 2, 9, 10], avoid: [4, 5], note: "October, November, February and March are best. December and January are cold and foggy; summer is very hot.",
  },
  festivals: [
    { name: "Baisakhi", months: [3], when: "13 or 14 April", blurb: "The harvest festival and Sikh new year, with huge crowds at the Golden Temple." },
    { name: "Diwali and Bandi Chhor Divas", months: [9, 10], when: "Oct or Nov", blurb: "The Golden Temple lit with lamps and fireworks over the pool." },
    { name: "Guru Nanak Gurpurab", months: [10], when: "November", blurb: "Processions, kirtan and the temple illuminated." },
  ],
  getting: {
    arrive: [
      { from: "Amritsar Airport", distance: "About 12 km from the Golden Temple", options: [{ how: "App or prepaid cab", fare: "₹400 to ₹700", time: "25 to 40 min" }] },
      { from: "Amritsar Junction railway station", distance: "About 2.5 km from the Golden Temple", options: [{ how: "Free temple shuttle bus", fare: "Free", time: "15 to 20 min" }, { how: "E-rickshaw", fare: "₹50 to ₹100", time: "10 to 20 min" }] },
    ],
    local: [
      { mode: "E-rickshaw", fare: "₹20 to ₹100", note: "Shared seats are cheapest." },
      { mode: "Shared taxi to Wagah border", fare: "₹200 to ₹300 per person" },
      { mode: "Private cab to Wagah and back", fare: "₹1,000 to ₹1,800" },
    ],
    tips: ["Cover your head and remove shoes at the Golden Temple; scarves are free at the entrance.", "The langar (free kitchen) serves meals to everyone, all day."],
  },
  costs: { stay: [500, 2000, 7000], food: [250, 900, 2500], transport: [150, 600, 1800] },
  gems: ["gobindgarh", "durgiana", "giani-tea", "kanha-sweets"],
  photo: ["golden-temple", "wagah", "durgiana", "jallianwala-bagh"],
};
