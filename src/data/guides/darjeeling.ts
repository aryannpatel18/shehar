import type { CityGuide } from "./types";

export const darjeeling: CityGuide = {
  city: "darjeeling",
  trails: [
    {
      id: "tea-rooms", kind: "food", title: "Tea rooms of the Mall", when: "Start around 9 am",
      blurb: "Breakfast on an old terrace, a famous bakery, a proper Darjeeling tea tasting and momos for lunch, all a few minutes apart.",
      stops: [
        { place: "keventers", note: "Bacon and eggs on the rooftop terrace." },
        { place: "glenarys", note: "Cakes and pastries in a colonial-era bakery." },
        { place: "nathmulls", note: "Taste first-flush and second-flush teas." },
        { place: "kunga", note: "Momos and thukpa for lunch." },
      ],
    },
    {
      id: "toy-train-ghum", kind: "heritage", title: "Toy train and Ghum", when: "Start at 10 am",
      blurb: "The UNESCO-listed mountain railway, the loop with its war memorial and mountain view, and Ghum's old monastery.",
      stops: [
        { place: "darjeeling-station", note: "Catch a joyride on the toy train, or watch it leave." },
        { place: "batasia-loop", note: "The railway loops round a garden facing Kanchenjunga." },
        { place: "ghoom-monastery", note: "A 15-foot Maitreya Buddha inside." },
      ],
    },
    {
      id: "pagoda-chowrasta", kind: "sunset", title: "Peace Pagoda to Chowrasta", when: "Start around 3 pm",
      blurb: "The white Japanese pagoda on the hill, then back to Chowrasta square as the town lights up below.",
      stops: [
        { place: "peace-pagoda-dj", note: "Calm, with views of the town and peaks." },
        { place: "chowrasta", note: "The town square at dusk, with tea and the evening crowd." },
      ],
    },
  ],
  dishes: [
    { id: "darjeeling-tea", name: "Darjeeling tea", blurb: "The 'champagne of teas', light and muscatel, grown on the slopes around town.", price: "₹50 to ₹300 a pot", veg: true, places: ["nathmulls", "happy-valley"] },
    { id: "momos", name: "Momos and thukpa", blurb: "Tibetan and Nepali dumplings and noodle soups, perfect in the cold.", price: "₹100 to ₹250", veg: false, places: ["kunga"] },
    { id: "english-breakfast", name: "Colonial breakfast", blurb: "Eggs, sausages and toast on old terraces, unchanged for decades.", price: "₹250 to ₹500", veg: false, when: "Morning", places: ["keventers", "glenarys"] },
  ],
  night: { lit: ["chowrasta"], late: ["glenarys"] },
  areas: [
    { id: "chowrasta", name: "Chowrasta and the Mall", ll: [27.043, 88.266], best: "Morning and evening", vibe: "The pedestrian heart of town with tea rooms, bakeries and mountain views.", places: ["chowrasta", "glenarys", "keventers", "kunga", "nathmulls"] },
    { id: "jawahar-parbat", name: "Jawahar Parbat and Lebong", ll: [27.055, 88.256], best: "Morning", vibe: "The zoo, the mountaineering institute and a tea estate on the slope below.", places: ["hmi-zoo", "happy-valley"] },
    { id: "ghum", name: "Ghum", ll: [27.012, 88.25], best: "Morning", vibe: "The high village on the railway, with its loop, monastery and Tiger Hill above.", places: ["batasia-loop", "ghoom-monastery", "tiger-hill", "peace-pagoda-dj"] },
  ],
  climate: {
    hi: [9, 11, 15, 18, 19, 20, 20, 20, 20, 18, 15, 12], lo: [2, 3, 7, 10, 12, 15, 15, 15, 14, 11, 7, 4], rain: [20, 25, 50, 100, 220, 550, 700, 600, 450, 130, 20, 10],
    best: [2, 3, 9, 10], avoid: [5, 6, 7], note: "October and November give the clearest Kanchenjunga views. Spring brings rhododendrons. The monsoon hides the mountains in cloud.",
  },
  festivals: [
    { name: "Losar", months: [1, 2], when: "Feb or March", blurb: "Tibetan New Year in the monasteries." },
    { name: "Dashain", months: [8, 9], when: "Sept or Oct", blurb: "The biggest Nepali festival of the hills." },
    { name: "Christmas", months: [11], when: "December", blurb: "Lights on the Mall and services at St Andrew's Church." },
  ],
  getting: {
    arrive: [
      { from: "Bagdogra Airport", distance: "About 70 km", options: [{ how: "Cab", fare: "₹2,500 to ₹3,500", time: "3 to 3.5 h" }, { how: "Shared jeep from Siliguri", fare: "₹250 to ₹400", time: "3 to 3.5 h" }] },
      { from: "New Jalpaiguri (NJP) station", distance: "About 70 km", options: [{ how: "Cab", fare: "₹2,500 to ₹3,500", time: "3 to 3.5 h" }] },
    ],
    local: [
      { mode: "On foot", fare: "Free", note: "The centre is compact but steep." },
      { mode: "Shared jeep", fare: "₹20 to ₹50 a seat" },
      { mode: "Taxi to Tiger Hill for sunrise", fare: "₹1,500 to ₹2,000", note: "Leaves around 4 am." },
    ],
    tips: ["Carry warm layers year round.", "Book toy train joyrides ahead in peak season."],
  },
  costs: { stay: [600, 2800, 10000], food: [300, 900, 2500], transport: [200, 800, 2200] },
  gems: ["ghoom-monastery", "nathmulls", "peace-pagoda-dj"],
  photo: ["tiger-hill", "batasia-loop", "darjeeling-station", "happy-valley"],
};
