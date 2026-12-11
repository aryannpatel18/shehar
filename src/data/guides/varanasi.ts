import type { CityGuide } from "./types";

export const varanasi: CityGuide = {
  city: "varanasi",
  trails: [
    {
      id: "kachori-morning", kind: "food", title: "Kachori and lassi morning", when: "Start around 7 am",
      blurb: "Banaras breakfast in the lanes behind the ghats: kachori with sabzi, hot jalebi and a famous lassi.",
      stops: [
        { place: "ram-bhandar", note: "Kachori sabzi and jalebi, until they sell out." },
        { place: "neelu-kachori", note: "Small hing kachori with chole in Kachori Gali." },
        { place: "blue-lassi", note: "Fruit lassi in a clay cup, near Manikarnika." },
      ],
    },
    {
      id: "ghats-walk", kind: "heritage", title: "Walk the ghats", when: "Start at sunrise",
      blurb: "The riverfront from end to end, past Kedar and Harishchandra ghats, to the holy centre of the city.",
      stops: [
        { place: "assi-ghat", note: "Morning aarti and music before sunrise." },
        { place: "dashashwamedh", by: "walk", note: "The main ghat, busy with boats and pilgrims. About 40 minutes on foot along the river." },
        { place: "kashi-vishwanath", note: "Up the lanes to the golden temple. Phones are not allowed inside." },
        { place: "manikarnika", note: "The cremation ghat. Watch quietly and do not take photos." },
      ],
    },
    {
      id: "aarti-evening", kind: "sunset", title: "Sunset boat and aarti", when: "Start around 5 pm",
      blurb: "A rowing boat on the Ganga at sunset, the fire aarti at Dashashwamedh, then tamatar chaat.",
      stops: [
        { place: "dashashwamedh", note: "Take a boat for sunset and watch the aarti from the water." },
        { place: "kashi-chaat", note: "Tamatar chaat and tikki in Godowlia." },
        { place: "deena-chaat", note: "A second round on Luxa Road." },
      ],
    },
  ],
  dishes: [
    { id: "kachori-sabzi", name: "Kachori sabzi", blurb: "Small fried kachoris with spicy potato curry. How Banaras eats breakfast.", price: "₹30", veg: true, when: "Morning", places: ["ram-bhandar", "neelu-kachori"] },
    { id: "tamatar-chaat", name: "Tamatar chaat", blurb: "Hot, tangy tomato and potato mash with ghee and spice, served in a leaf bowl. Only in Varanasi.", price: "₹30 to ₹50", veg: true, when: "Evening", places: ["deena-chaat", "kashi-chaat"] },
    { id: "lassi", name: "Lassi", blurb: "Thick curd lassi topped with malai and fruit, in a clay cup.", price: "₹120 to ₹180", veg: true, places: ["blue-lassi"] },
    { id: "jalebi", name: "Hot jalebi", blurb: "Eaten straight after kachori, hot from the pan.", price: "Price not checked", veg: true, when: "Morning", places: ["ram-bhandar"] },
    { id: "paan", name: "Banarasi paan", blurb: "Betel leaf folded around sweet fillings. Try a meetha paan at any good paan shop near Godowlia.", price: "₹20 to ₹50", veg: true, places: [] },
  ],
  night: {
    lit: ["dashashwamedh", "manikarnika", "kashi-vishwanath", "assi-ghat"],
    late: ["kashi-chaat", "deena-chaat"],
  },
};
