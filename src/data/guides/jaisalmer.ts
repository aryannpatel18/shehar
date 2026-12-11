import type { CityGuide } from "./types";

export const jaisalmer: CityGuide = {
  city: "jaisalmer",
  trails: [
    {
      id: "golden-fort", kind: "heritage", title: "Inside the living fort", when: "Start at 9 am",
      blurb: "A walk through the sandstone fort where people still live, then down to the carved merchant havelis below.",
      stops: [
        { place: "jaisalmer-fort", note: "Enter through the four gates and wander the lanes." },
        { place: "jain-temples-jaisalmer", note: "Finely carved yellow-stone temples inside the walls." },
        { place: "salim-singh-haveli", note: "The peacock-shaped roof of a minister's mansion." },
        { place: "nathmal-haveli", note: "Two brothers each carved one half; spot the differences." },
        { place: "patwon-ki-haveli", note: "Five joined havelis with the city's finest stone lattice." },
      ],
    },
    {
      id: "jaisalmer-food", kind: "food", title: "Ghotua, lassi and thali", when: "Start around 11 am",
      blurb: "The town's famous sweets, a thick lassi and a Rajasthani lunch, all near the fort gate.",
      stops: [
        { place: "dhanraj-bhatia", note: "Ghotua laddoo and other sweets since the 1850s." },
        { place: "kanchan-shree", note: "Thick makhaniya lassi in a steel glass." },
        { place: "chandan-shree", note: "Rajasthani thali with ker sangri and dal baati." },
      ],
    },
    {
      id: "jaisalmer-sunset", kind: "sunset", title: "Lake at dawn, cenotaphs at dusk", when: "Start around 4 pm",
      blurb: "Gadisar's ghats and temples, then the royal cenotaphs of Bada Bagh glowing at sunset.",
      stops: [
        { place: "gadisar", note: "Boats, ghats and lakeside shrines." },
        { place: "bada-bagh", note: "Sunset over the sandstone chhatris and wind turbines.", by: "ride" },
      ],
    },
  ],
  dishes: [
    { id: "ghotua", name: "Ghotua laddoo", blurb: "Jaisalmer's own sweet, made from gram flour and ghee.", price: "₹20 to ₹40 each", veg: true, places: ["dhanraj-bhatia"] },
    { id: "makhaniya-lassi", name: "Makhaniya lassi", blurb: "Thick, buttery lassi topped with cream.", price: "₹50 to ₹80", veg: true, places: ["kanchan-shree"] },
    { id: "ker-sangri", name: "Ker sangri", blurb: "Desert berries and beans cooked with spices, served in thalis.", price: "₹150 to ₹300", veg: true, places: ["chandan-shree", "natraj-jaisalmer"] },
    { id: "rooftop-italian", name: "Rooftop Italian", blurb: "Pasta and pizza with the fort walls lit up beside you.", price: "₹300 to ₹600", veg: true, places: ["jaisal-italy"] },
  ],
  night: { lit: ["jaisalmer-fort"], late: ["jaisal-italy"] },
  areas: [
    { id: "fort", name: "The fort", ll: [26.912, 70.912], best: "Morning", vibe: "A lived-in hilltop citadel of temples, homes and rooftop cafes.", places: ["jaisalmer-fort", "jain-temples-jaisalmer", "jaisal-italy"] },
    { id: "haveli-quarter", name: "Haveli quarter and bazaar", ll: [26.915, 70.915], best: "Late morning", vibe: "Carved merchant mansions and sweet shops below the fort.", places: ["patwon-ki-haveli", "salim-singh-haveli", "nathmal-haveli", "dhanraj-bhatia", "kanchan-shree", "chandan-shree", "natraj-jaisalmer"] },
    { id: "desert", name: "Desert edge", ll: [26.87, 70.7], best: "Evening", vibe: "Dunes, cenotaphs and an abandoned village on the road west.", places: ["bada-bagh", "kuldhara", "sam-dunes"] },
  ],
  climate: {
    hi: [24, 27, 33, 38, 42, 41, 38, 36, 36, 36, 31, 26], lo: [8, 11, 17, 22, 26, 28, 27, 26, 25, 20, 14, 9], rain: [2, 3, 3, 2, 6, 15, 60, 70, 20, 3, 2, 2],
    best: [10, 11, 0, 1], avoid: [4, 5], note: "November to February has warm days and cold desert nights. April to June is scorching hot.",
  },
  festivals: [
    { name: "Desert Festival", months: [1], when: "February full moon", blurb: "Camel races, turban tying and folk music on the Sam dunes." },
    { name: "Diwali", months: [9, 10], when: "October or November", blurb: "The fort lit up with lamps." },
  ],
  getting: {
    arrive: [
      { from: "Jaisalmer railway station", distance: "About 2 km", options: [{ how: "Auto", fare: "₹100 to ₹200", time: "10 min" }] },
      { from: "Jaisalmer Airport (seasonal flights)", distance: "About 12 km", options: [{ how: "Taxi", fare: "₹500 to ₹800", time: "20 min" }] },
    ],
    local: [
      { mode: "On foot", fare: "Free", note: "The fort and havelis are close together." },
      { mode: "Jeep to Sam dunes", fare: "₹2,000 to ₹3,500 return", note: "Camel rides at the dunes cost extra." },
      { mode: "Auto", fare: "₹50 to ₹200" },
    ],
    tips: ["Agree desert camp packages in writing; prices vary widely.", "Carry a scarf: the wind can be dusty."],
  },
  costs: { stay: [600, 3000, 12000], food: [300, 900, 2500], transport: [200, 1200, 3500] },
  gems: ["kuldhara", "nathmal-haveli", "bada-bagh"],
  photo: ["jaisalmer-fort", "bada-bagh", "patwon-ki-haveli", "sam-dunes"],
};
