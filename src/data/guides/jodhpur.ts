import type { CityGuide } from "./types";

export const jodhpur: CityGuide = {
  city: "jodhpur",
  trails: [
    {
      id: "mehrangarh", kind: "heritage", title: "Mehrangarh and the blue city", when: "Start at 9 am",
      blurb: "Up to the great fort, along the ridge to the white marble cenotaph, then down through blue lanes to the stepwell.",
      stops: [
        { place: "mehrangarh", note: "Allow two hours; the audio guide is very good." },
        { place: "jaswant-thada", note: "A marble memorial with views back to the fort." },
        { place: "rao-jodha-park", note: "Short trails through restored desert rock land." },
        { place: "toorji-ka-jhalra", note: "An 18th-century stepwell in the old city.", by: "ride" },
      ],
    },
    {
      id: "jodhpur-food", kind: "food", title: "Clock Tower bites", when: "Start around 4 pm",
      blurb: "The old bazaar's famous snacks: a saffron lassi, an omelette sandwich and mirchi vada.",
      stops: [
        { place: "mishrilal", note: "Makhaniya lassi with saffron." },
        { place: "omelette-shop", note: "Egg sandwiches stacked high, at the Clock Tower gate." },
        { place: "janta-sweet-home", note: "Mirchi vada and pyaaz kachori.", by: "ride" },
      ],
    },
    {
      id: "jodhpur-sunset", kind: "sunset", title: "Sunset over the blue city", when: "Start around 5 pm",
      blurb: "From the busy market to a rooftop with the fort floodlit above you.",
      stops: [
        { place: "clock-tower-jodhpur", note: "Spice stalls and bangles in Sardar Market." },
        { place: "stepwell-cafe", note: "Coffee overlooking the stepwell." },
        { place: "indique", note: "Rooftop dinner facing Mehrangarh." },
      ],
    },
  ],
  dishes: [
    { id: "mirchi-vada", name: "Mirchi vada", blurb: "Big green chillies stuffed with potato and fried in gram flour batter.", price: "₹20 to ₹40", veg: true, places: ["janta-sweet-home"] },
    { id: "makhaniya-lassi-jodhpur", name: "Makhaniya lassi", blurb: "Thick saffron lassi, Jodhpur's signature drink.", price: "₹50 to ₹80", veg: true, places: ["mishrilal"] },
    { id: "omelette-sandwich", name: "Omelette sandwich", blurb: "Masala and cheese omelettes folded into bread.", price: "₹50 to ₹120", veg: false, places: ["omelette-shop"] },
    { id: "rajasthani-thali-jodhpur", name: "Rajasthani thali", blurb: "Dal baati, gatte and ker sangri in an unlimited thali.", price: "₹300 to ₹500", veg: true, places: ["gypsy-jodhpur"] },
  ],
  night: { lit: ["mehrangarh", "umaid-bhawan"], late: ["indique"] },
  areas: [
    { id: "fort-hill", name: "Fort hill", ll: [26.3, 73.02], best: "Morning", vibe: "The fort, the cenotaph and rocky desert trails above the city.", places: ["mehrangarh", "jaswant-thada", "rao-jodha-park"] },
    { id: "old-city", name: "Old city and Clock Tower", ll: [26.295, 73.024], best: "Evening", vibe: "Blue houses, the stepwell and the busiest bazaar.", places: ["clock-tower-jodhpur", "toorji-ka-jhalra", "mishrilal", "omelette-shop", "stepwell-cafe", "indique"] },
    { id: "new-city", name: "Sardarpura and Umaid Bhawan", ll: [26.28, 73.03], best: "Afternoon", vibe: "The art deco palace and the newer city's restaurants.", places: ["umaid-bhawan", "gypsy-jodhpur", "janta-sweet-home"] },
  ],
  climate: {
    hi: [25, 28, 33, 38, 41, 39, 35, 33, 34, 35, 31, 26], lo: [10, 13, 18, 23, 27, 28, 27, 25, 24, 20, 15, 11], rain: [3, 4, 3, 3, 10, 30, 120, 140, 50, 5, 2, 2],
    best: [10, 11, 0, 1, 2], avoid: [4, 5], note: "October to March is the time to come. Summer is extremely hot.",
  },
  festivals: [
    { name: "Marwar Festival", months: [9], when: "October full moon", blurb: "Folk music and dance celebrating Marwar's heroes." },
    { name: "Rajasthan International Folk Festival", months: [9], when: "October", blurb: "Concerts inside Mehrangarh Fort." },
  ],
  getting: {
    arrive: [
      { from: "Jodhpur Airport", distance: "About 5 km", options: [{ how: "Taxi", fare: "₹300 to ₹500", time: "15 min" }] },
      { from: "Jodhpur Junction station", distance: "About 2 km from the Clock Tower", options: [{ how: "Auto", fare: "₹80 to ₹150", time: "10 min" }] },
    ],
    local: [
      { mode: "Auto", fare: "₹50 to ₹200", note: "Up to the fort costs about ₹150." },
      { mode: "On foot", fare: "Free", note: "Old city lanes are best walked." },
    ],
    tips: ["Mehrangarh's ticket includes an audio guide for foreigners; Indian visitors can rent one.", "Many old-city lanes are too narrow for cars."],
  },
  costs: { stay: [700, 3000, 15000], food: [300, 900, 2500], transport: [200, 600, 2000] },
  gems: ["toorji-ka-jhalra", "rao-jodha-park", "mandore"],
  photo: ["mehrangarh", "jaswant-thada", "toorji-ka-jhalra", "clock-tower-jodhpur"],
};
