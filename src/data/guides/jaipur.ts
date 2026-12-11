import type { CityGuide } from "./types";

export const jaipur: CityGuide = {
  city: "jaipur",
  trails: [
    {
      id: "pink-city-breakfast", kind: "food", title: "Kachori and lassi crawl", when: "Start around 8 am",
      blurb: "Jaipur's morning ritual: kachori, kulhad lassi and chai along MI Road, ending in Johari Bazaar for sweets.",
      stops: [
        { place: "rawat-kachori", note: "Pyaaz kachori straight from the kadhai." },
        { place: "lassiwala", note: "Thick lassi in a clay cup. Pick the original shop." },
        { place: "gulab-ji-chai", note: "Strong chai and bun maska." },
        { place: "sardarji-kachori", note: "Hing dal kachori in Nehru Bazaar." },
        { place: "lmb", note: "Ghevar and sweets in Johari Bazaar." },
      ],
    },
    {
      id: "walled-city", kind: "heritage", title: "Walled city walk", when: "Start at 9 am",
      blurb: "The palace quarter on foot: the Hawa Mahal front, the giant stone instruments and the City Palace courtyards.",
      stops: [
        { place: "wind-view-cafe", note: "Chai on the rooftop facing Hawa Mahal." },
        { place: "hawa-mahal", note: "Go inside and climb to the top floors." },
        { place: "jantar-mantar", note: "The 18th-century observatory and its huge sundial." },
        { place: "city-palace", note: "Courtyards, the Peacock Gate and the textile gallery." },
        { place: "govind-dev-ji", note: "The royal Krishna temple behind the palace." },
      ],
    },
    {
      id: "jaipur-sunset", kind: "sunset", title: "Lake to fort at sunset", when: "Start around 4 pm",
      blurb: "Up the Amer road past Jal Mahal and the royal cenotaphs, then up the ridge to watch the city light up from Nahargarh.",
      stops: [
        { place: "jal-mahal", note: "The water palace from the lakeside promenade." },
        { place: "gaitore", note: "Carved marble cenotaphs of the Jaipur kings." },
        { place: "nahargarh", note: "Sunset over the city from the fort walls. Go by cab or auto." },
      ],
    },
  ],
  dishes: [
    { id: "pyaaz-kachori", name: "Pyaaz kachori", blurb: "Jaipur's breakfast: a crisp kachori stuffed with spiced onion, eaten with tamarind chutney.", price: "₹35 to ₹70", veg: true, when: "Morning", places: ["rawat-kachori", "samrat", "lmb", "masala-chowk"] },
    { id: "lassi", name: "Kulhad lassi", blurb: "Thick sweet lassi in a clay cup, often topped with malai.", price: "₹50", veg: true, when: "Morning", places: ["lassiwala", "sardarji-kachori", "samrat"] },
    { id: "dal-baati", name: "Dal baati churma", blurb: "Baked wheat balls soaked in ghee with five-lentil dal and sweet crumbled churma. Rajasthan on a plate.", price: "₹250 to ₹400", veg: true, when: "Lunch", places: ["lmb"] },
    { id: "ghevar", name: "Ghevar", blurb: "A honeycomb disc of fried batter soaked in syrup, topped with rabri. Best around Teej in the monsoon.", price: "Sold by weight", veg: true, places: ["lmb", "bmb"] },
    { id: "mirchi-bada", name: "Mirchi bada", blurb: "A big green chilli stuffed with potato, battered and fried.", price: "₹30 to ₹40", veg: true, places: ["rawat-kachori"] },
    { id: "masala-chai", name: "Masala chai", blurb: "Strong, sweet and full of ginger and cardamom. Jaipur runs on it.", price: "₹20", veg: true, places: ["gulab-ji-chai", "wind-view-cafe", "stag-cafe", "tapri-central"] },
  ],
  night: {
    lit: ["hawa-mahal", "city-palace", "albert-hall", "jal-mahal", "nahargarh", "amber-fort", "patrika-gate", "birla-mandir"],
    late: ["masala-chowk", "bar-palladio", "rawat-kachori", "tapri-central"],
  },
};
