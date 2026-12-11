import type { CityGuide } from "./types";

export const leh: CityGuide = {
  city: "leh",
  trails: [
    {
      id: "old-leh", kind: "heritage", title: "Old Leh and the palace", when: "Start at 9 am (after a rest day)",
      blurb: "From the bazaar up through mud-brick lanes to the nine-storey palace and the gompa on the ridge above. Go slowly: Leh is at 3,500 m.",
      stops: [
        { place: "leh-market", note: "Start in the main bazaar." },
        { place: "leh-palace", note: "17th-century royal palace with views over the valley." },
        { place: "namgyal-tsemo", note: "Steep climb to the prayer flags at the top." },
      ],
    },
    {
      id: "leh-food", kind: "food", title: "Ladakhi and Tibetan food", when: "Start around noon",
      blurb: "Bakery treats, Tibetan classics and real Ladakhi home cooking around Fort Road.",
      stops: [
        { place: "gesmo", note: "Cakes, apricot treats and yak-cheese dishes." },
        { place: "tibetan-kitchen", note: "Thukpa, momos and Tibetan hot pot." },
        { place: "alchi-kitchen", note: "Ladakhi dishes like skyu and khambir bread." },
      ],
    },
    {
      id: "shanti-stupa", kind: "sunset", title: "Sunset at Shanti Stupa", when: "Start around 5 pm",
      blurb: "From the bazaar to the white peace stupa above Changspa for sunset over the mountains and town.",
      stops: [
        { place: "leh-market", note: "Pick up a seabuckthorn juice." },
        { place: "shanti-stupa", note: "Sunset over Leh. Take a taxi up if the steps are too much." },
      ],
    },
  ],
  dishes: [
    { id: "thukpa", name: "Thukpa and momos", blurb: "Warming Tibetan noodle soup and dumplings, ideal at altitude.", price: "₹150 to ₹300", veg: false, places: ["tibetan-kitchen"] },
    { id: "skyu", name: "Skyu", blurb: "Ladakhi thumb-pressed pasta in a vegetable stew.", price: "₹200 to ₹350", veg: true, places: ["alchi-kitchen"] },
    { id: "butter-tea", name: "Butter tea (gur gur cha)", blurb: "Salty tea churned with butter, the local way to stay warm.", price: "₹50 to ₹100", veg: true, places: ["alchi-kitchen"] },
    { id: "apricot", name: "Apricot treats", blurb: "Dried apricots, apricot jam and cakes from Ladakh's orchards.", price: "₹100 to ₹300", veg: true, places: ["gesmo"] },
  ],
  night: { lit: ["shanti-stupa", "leh-palace"], late: [] },
  areas: [
    { id: "old-town", name: "Old town and Main Bazaar", ll: [34.165, 77.586], best: "Morning", vibe: "The palace above, the bazaar below and old mud-brick lanes between.", places: ["leh-market", "leh-palace", "namgyal-tsemo", "alchi-kitchen", "gesmo", "tibetan-kitchen"] },
    { id: "changspa", name: "Changspa", ll: [34.17, 77.575], best: "Evening", vibe: "Guesthouses and cafes among barley fields, below the Shanti Stupa.", places: ["shanti-stupa"] },
    { id: "indus", name: "Indus valley monasteries", ll: [34.0, 77.68], best: "Morning", vibe: "Hilltop monasteries along the river, best seen at the morning prayers.", places: ["thiksey", "hemis"] },
  ],
  climate: {
    hi: [-3, 1, 6, 12, 16, 21, 25, 24, 21, 14, 7, 1], lo: [-14, -12, -6, -1, 3, 7, 11, 10, 5, -1, -7, -11], rain: [10, 10, 10, 8, 6, 4, 15, 20, 12, 5, 3, 6],
    best: [5, 6, 7, 8], avoid: [0, 1, 11], note: "June to September is the season: roads are open and days are warm. Winters are bitterly cold. Leh is at about 3,500 m: rest for the first day or two.",
  },
  festivals: [
    { name: "Hemis festival", months: [5, 6], when: "June or July", blurb: "Masked cham dances in the courtyard of Hemis Monastery." },
    { name: "Ladakh Festival", months: [8], when: "September", blurb: "Parades, archery, polo and dances across the region." },
    { name: "Losar", months: [11, 0], when: "December or January", blurb: "Ladakhi New Year in the depth of winter." },
  ],
  getting: {
    arrive: [
      { from: "Leh Airport", distance: "About 4 km from the bazaar", options: [{ how: "Taxi at union rates", fare: "₹400 to ₹600", time: "10 to 15 min" }] },
      { from: "By road from Manali or Srinagar", distance: "About 430 km from either", options: [{ how: "Shared taxi or bus, summer only", fare: "₹1,500 to ₹3,500", time: "2 days with an overnight stop" }] },
    ],
    local: [
      { mode: "Taxi", fare: "Fixed union rates", note: "Day trips to Pangong or Nubra cost ₹8,000 to ₹15,000 per vehicle." },
      { mode: "Rented motorbike or scooter", fare: "₹1,200 to ₹2,000 a day" },
      { mode: "On foot", fare: "Free", note: "The town is small but walk slowly at first." },
    ],
    tips: ["Rest for 24 to 48 hours after flying in, and drink plenty of water.", "Pangong, Nubra and some other valleys need an Inner Line Permit, available online."],
  },
  costs: { stay: [800, 3500, 12000], food: [400, 1100, 3000], transport: [400, 1800, 4000] },
  gems: ["namgyal-tsemo", "hall-of-fame", "magnetic-hill"],
  photo: ["pangong", "thiksey", "shanti-stupa", "leh-palace"],
};
