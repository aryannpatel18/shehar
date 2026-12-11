import type { CityGuide } from "./types";

export const ooty: CityGuide = {
  city: "ooty",
  trails: [
    {
      id: "gardens-lake", kind: "nature", title: "Gardens and the lake", when: "Start at 9 am",
      blurb: "The old botanical garden on the hillside, terraces of roses, then a boat on Ooty Lake.",
      stops: [
        { place: "ooty-botanical", note: "Laid out in 1848, with a fossil tree trunk and huge lawns." },
        { place: "rose-garden-ooty", note: "Thousands of rose varieties on terraces." },
        { place: "ooty-lake", note: "Rowing or pedal boats. Short auto ride." },
      ],
    },
    {
      id: "ooty-treats", kind: "food", title: "Charing Cross treats", when: "Start around 11 am",
      blurb: "Homemade chocolate, a cafe on the main junction and Ooty's old Chinese restaurant.",
      stops: [
        { place: "king-star", note: "Homemade chocolate since 1942." },
        { place: "nahars-cafe", note: "Snacks and coffee at Charing Cross." },
        { place: "shinkows", note: "Chinese food the hill station has loved for decades." },
      ],
    },
    {
      id: "doddabetta", kind: "sunset", title: "Tea and the highest peak", when: "Start around 2:30 pm",
      blurb: "A tea factory on the way up, then the top of the Nilgiris before the gates close.",
      stops: [
        { place: "tea-factory-ooty", note: "Watch tea being processed and buy some." },
        { place: "doddabetta", note: "The highest point in the Nilgiris. Closes at 6 pm." },
      ],
    },
  ],
  dishes: [
    { id: "chocolate", name: "Homemade chocolate", blurb: "Ooty is known for its small-batch chocolates, sold by weight.", price: "Sold by weight", veg: true, places: ["king-star"] },
    { id: "nilgiri-tea", name: "Nilgiri tea", blurb: "Bright, fragrant tea grown on the surrounding slopes.", price: "₹20 a cup", veg: true, places: ["tea-factory-ooty", "nahars-cafe"] },
    { id: "chinese", name: "Hill-station Chinese", blurb: "Old-style chilli chicken and noodles from a family restaurant.", price: "₹250 to ₹450", veg: false, places: ["shinkows"] },
    { id: "varkey", name: "Ooty varkey", blurb: "A crisp, flaky tea-time biscuit from the town's bakeries.", price: "Sold by the packet", veg: true, places: [] },
  ],
  night: { lit: [], late: ["nahars-cafe"] },
  areas: [
    { id: "charing-cross", name: "Charing Cross and Commercial Road", ll: [11.412, 76.707], best: "Afternoon", vibe: "The busy centre, with chocolate shops, cafes and markets.", places: ["nahars-cafe", "king-star", "shinkows", "st-stephens-ooty"] },
    { id: "gardens", name: "Botanical garden and Rose Garden", ll: [11.412, 76.71], best: "Morning", vibe: "The green slopes above the town, best before the crowds.", places: ["ooty-botanical", "rose-garden-ooty"] },
    { id: "lake", name: "Ooty Lake and the station", ll: [11.405, 76.69], best: "Late morning", vibe: "Boating on the lake and the toy train station nearby.", places: ["ooty-lake", "ooty-station"] },
  ],
  climate: {
    hi: [20, 21, 22, 23, 22, 18, 17, 17, 18, 19, 19, 19], lo: [6, 7, 9, 11, 12, 12, 11, 11, 11, 11, 9, 7], rain: [30, 20, 30, 90, 150, 150, 200, 150, 140, 200, 140, 60],
    best: [2, 3, 4, 9], avoid: [6], note: "Pleasant all year. April and May are peak season with the flower show. Winter nights can drop near freezing.",
  },
  festivals: [
    { name: "Ooty Flower Show", months: [4], when: "May", blurb: "A huge flower display at the Botanical Garden." },
    { name: "Summer festival", months: [4], when: "May", blurb: "Rose show, fruit show and boat races during peak season." },
    { name: "Christmas", months: [11], when: "December", blurb: "Carols at the old colonial churches." },
  ],
  getting: {
    arrive: [
      { from: "Coimbatore Airport", distance: "About 90 km", options: [{ how: "Cab", fare: "₹2,500 to ₹3,500", time: "3 h" }] },
      { from: "Mettupalayam (toy train)", distance: "46 km on the UNESCO-listed Nilgiri Mountain Railway", options: [{ how: "Nilgiri Mountain Railway", fare: "Fare not checked; book weeks ahead", time: "About 5 h up" }] },
    ],
    local: [
      { mode: "Auto rickshaw", fare: "₹50 to ₹200 in town" },
      { mode: "Taxi for sightseeing", fare: "₹1,500 to ₹2,500 a day" },
    ],
    tips: ["Book the toy train well in advance.", "Carry a jacket: evenings are cold even in summer."],
  },
  costs: { stay: [600, 2800, 10000], food: [300, 900, 2500], transport: [200, 800, 2200] },
  gems: ["tea-factory-ooty", "st-stephens-ooty", "pykara"],
  photo: ["ooty-lake", "doddabetta", "ooty-station", "ooty-botanical"],
};
