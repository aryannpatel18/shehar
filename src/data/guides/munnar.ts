import type { CityGuide } from "./types";

export const munnar: CityGuide = {
  city: "munnar",
  trails: [
    {
      id: "tea-country", kind: "nature", title: "Tea country drive", when: "Start around 9 am",
      blurb: "The story of Munnar's tea at the museum, then out along the Kundala road past the dam and Echo Point, with tea gardens on every slope.",
      stops: [
        { place: "tea-museum", note: "See how the leaf becomes tea, and taste a few." },
        { place: "mattupetty", note: "The reservoir in the hills, with boating." },
        { place: "echo-point", note: "Shout across the lake and hear it come back." },
      ],
    },
    {
      id: "town-food", kind: "food", title: "Munnar town eats", when: "Start around 8 am",
      blurb: "Simple, filling food in the hill-town bazaar before a day out.",
      stops: [
        { place: "saravana-munnar", note: "Dosa or a South Indian meal." },
        { place: "rapsy", note: "A busy local favourite for parotta and curries." },
      ],
    },
    {
      id: "pothamedu-sunset", kind: "sunset", title: "Sunset over the tea slopes", when: "Start around 4:30 pm",
      blurb: "A short ride south of town to a viewpoint over tea, cardamom and coffee estates.",
      stops: [
        { place: "rapsy", note: "Tea and a snack in town." },
        { place: "pothamedu", note: "Watch the light fade over the valley." },
      ],
    },
  ],
  dishes: [
    { id: "parotta", name: "Kerala parotta and curry", blurb: "Flaky layered flatbread with beef fry, chicken or egg roast.", price: "₹100 to ₹250", veg: false, places: ["rapsy"] },
    { id: "meals", name: "South Indian meals", blurb: "Rice with sambar, rasam and vegetable sides on a banana leaf or steel plate.", price: "₹120 to ₹200", veg: true, when: "Lunch", places: ["saravana-munnar"] },
    { id: "tea", name: "Estate tea", blurb: "Fresh high-grown tea straight from Munnar's estates. Buy loose leaf at the museum.", price: "₹20 a cup", veg: true, places: ["tea-museum"] },
    { id: "chocolate", name: "Homemade chocolate", blurb: "Munnar's sweet speciality, sold in small shops all over town.", price: "Sold by weight", veg: true, places: [] },
  ],
  night: { lit: [], late: ["rapsy"] },
  areas: [
    { id: "town", name: "Munnar town", ll: [10.089, 77.06], best: "Evening", vibe: "The bazaar where three rivers meet, with simple places to eat and shop for tea and spices.", places: ["rapsy", "saravana-munnar", "tea-museum"] },
    { id: "eravikulam", name: "Rajamalai and Eravikulam", ll: [10.145, 77.04], best: "Early morning", vibe: "Rolling grassland where the rare Nilgiri tahr grazes.", places: ["eravikulam", "lakkam-falls"] },
    { id: "kundala-road", name: "Mattupetty and Top Station road", ll: [10.11, 77.16], best: "Morning", vibe: "A scenic drive past lakes and tea gardens to views over Tamil Nadu.", places: ["mattupetty", "echo-point", "top-station"] },
  ],
  climate: {
    hi: [22, 24, 25, 25, 24, 21, 20, 20, 21, 21, 21, 21], lo: [10, 11, 13, 15, 15, 15, 14, 14, 14, 14, 13, 11], rain: [30, 30, 60, 140, 200, 550, 750, 500, 300, 300, 170, 60],
    best: [0, 1, 2, 8, 9, 11], avoid: [5, 6], note: "Cool all year. September to March is clearest. June and July are very wet and misty, and leeches come out on trails.",
  },
  festivals: [
    { name: "Onam", months: [7, 8], when: "Aug or Sept", blurb: "Kerala's harvest festival, with flower carpets and big feasts." },
    { name: "Neelakurinji bloom", months: [7, 8, 9], when: "Every 12 years; next expected around 2030", blurb: "Whole hillsides turn blue with a rare flowering shrub." },
    { name: "Christmas", months: [11], when: "December", blurb: "The estate churches and town decorated for the holidays." },
  ],
  getting: {
    arrive: [
      { from: "Kochi Airport", distance: "About 110 km", options: [{ how: "Cab", fare: "₹3,500 to ₹4,500", time: "3.5 to 4 h" }] },
      { from: "Aluva or Ernakulam railway station", distance: "About 110 to 130 km", options: [{ how: "Kerala state bus", fare: "₹150 to ₹250", time: "4 to 5 h" }, { how: "Cab", fare: "₹3,500 to ₹4,500", time: "3.5 to 4 h" }] },
    ],
    local: [
      { mode: "Jeep or cab for the day", fare: "₹2,000 to ₹3,000", note: "The usual way to see the viewpoints." },
      { mode: "Auto rickshaw", fare: "₹50 to ₹200 near town" },
    ],
    tips: ["Book Eravikulam tickets online in season; it closes for the tahr calving season around February to March.", "Roads are winding: carry motion-sickness tablets if you need them."],
  },
  costs: { stay: [700, 3000, 10000], food: [300, 900, 2500], transport: [300, 1200, 3000] },
  gems: ["pothamedu", "lakkam-falls", "top-station"],
  photo: ["eravikulam", "top-station", "mattupetty", "pothamedu"],
};
