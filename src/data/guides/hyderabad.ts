import type { CityGuide } from "./types";

export const hyderabad: CityGuide = {
  city: "hyderabad",
  trails: [
    {
      id: "charminar-food", kind: "food", title: "Charminar food walk", when: "Start around 8 am",
      blurb: "Morning dosa, Irani chai with Osmania biscuits beside the Charminar, then biryani and haleem in the Old City.",
      stops: [
        { place: "govind-dosa", note: "Butter dosa from the famous cart, mornings only." },
        { place: "nimrah", note: "Irani chai and Osmania biscuits, facing the Charminar." },
        { place: "hotel-shahran", note: "Mutton dishes and paya in the Old City." },
        { place: "shah-ghouse", note: "Biryani, and haleem in Ramzan. Short auto ride south." },
      ],
    },
    {
      id: "old-city", kind: "heritage", title: "Nizams' Old City", when: "Start at 9:30 am",
      blurb: "The Charminar and the great mosque, the bangle bazaar and the Nizams' palace, then the Salar Jung's enormous collection.",
      stops: [
        { place: "charminar", note: "Climb up for views over the bazaars." },
        { place: "mecca-masjid", note: "One of India's largest mosques." },
        { place: "laad-bazaar", note: "Lac bangles glittering in every shop." },
        { place: "chowmahalla", note: "The Nizams' palace with its courtyards and vintage cars." },
        { place: "salar-jung", note: "One man's vast art collection. Closed Fridays." },
      ],
    },
    {
      id: "golconda-sunset", kind: "sunset", title: "Royal tombs and Golconda at sunset", when: "Start around 3 pm",
      blurb: "The domed tombs of the Qutb Shahi kings, then up Golconda Fort for sunset and the evening light show.",
      stops: [
        { place: "qutb-shahi-tombs", note: "Restored royal tombs in a quiet garden." },
        { place: "golconda", note: "Climb to the top for sunset, then stay for the sound and light show." },
      ],
    },
  ],
  dishes: [
    { id: "biryani", name: "Hyderabadi biryani", blurb: "Kacchi dum biryani: raw marinated meat and rice slow-cooked together in a sealed pot.", price: "₹250 to ₹400", veg: false, places: ["paradise", "shah-ghouse", "bawarchi"] },
    { id: "haleem", name: "Haleem", blurb: "Wheat, lentils and meat pounded for hours into a rich porridge. Only during Ramzan.", price: "₹200 to ₹350", veg: false, when: "Ramzan evenings", places: ["pista-house", "shah-ghouse"] },
    { id: "irani-chai", name: "Irani chai and Osmania biscuits", blurb: "Sweet, creamy tea with salty-sweet butter biscuits, Hyderabad's daily ritual.", price: "₹20 to ₹60", veg: true, places: ["nimrah", "hotel-nayaab"] },
    { id: "dosa", name: "Butter dosa", blurb: "Crisp dosas loaded with butter and chutneys.", price: "₹60 to ₹150", veg: true, when: "Morning", places: ["govind-dosa", "chutneys"] },
    { id: "fruit-biscuits", name: "Fruit biscuits", blurb: "Karachi Bakery's famous tutti-frutti biscuits, the classic gift to take home.", price: "Sold by the box", veg: true, places: ["karachi-bakery"] },
  ],
  night: {
    lit: ["charminar", "hussain-sagar", "birla-mandir-hyd", "golconda"],
    late: ["shah-ghouse", "pista-house", "paradise", "laad-bazaar", "bawarchi"],
  },
  areas: [
    { id: "old-city", name: "Old City around Charminar", ll: [17.361, 78.474], best: "Morning and late evening", vibe: "The Nizams' city: the Charminar, palaces, bangle bazaars and biryani kitchens.", places: ["charminar", "mecca-masjid", "laad-bazaar", "chowmahalla", "salar-jung", "nizams-museum", "nimrah", "govind-dosa", "hotel-shahran", "shah-ghouse", "pista-house"] },
    { id: "hussain-sagar", name: "Hussain Sagar and Secunderabad", ll: [17.42, 78.48], best: "Evening", vibe: "The big lake with its Buddha statue, the hilltop Birla Mandir and the original Paradise biryani.", places: ["hussain-sagar", "birla-mandir-hyd", "paradise", "bawarchi", "karachi-bakery"] },
    { id: "golconda", name: "Golconda", ll: [17.389, 78.398], best: "Late afternoon", vibe: "The fort-city of the diamond kings and their domed tombs.", places: ["golconda", "qutb-shahi-tombs"] },
    { id: "banjara", name: "Banjara Hills and HITEC City", ll: [17.43, 78.42], best: "Evening", vibe: "Modern Hyderabad: cafes, malls and the crafts village.", places: ["chutneys", "shilparamam"] },
  ],
  climate: {
    hi: [29, 32, 35, 38, 39, 34, 30, 29, 30, 30, 29, 28], lo: [15, 17, 21, 24, 26, 24, 22, 22, 22, 20, 17, 14], rain: [5, 10, 15, 20, 30, 110, 170, 180, 160, 100, 25, 5],
    best: [10, 11, 0, 1], avoid: [3, 4], note: "November to February is warm and pleasant. April and May are very hot. The monsoon is moderate.",
  },
  festivals: [
    { name: "Ramzan", months: [1, 2], when: "Moves about 11 days earlier each year", blurb: "Haleem season: the Old City stays up all night with food stalls around the Charminar." },
    { name: "Bonalu", months: [6, 7], when: "July or August", blurb: "Telangana's goddess festival with processions and drums." },
    { name: "Ganesh Chaturthi", months: [7, 8], when: "Aug or Sept", blurb: "Giant idols and the huge final immersion at Hussain Sagar." },
    { name: "Bathukamma", months: [8, 9], when: "Sept or Oct", blurb: "Women build towering flower stacks and dance around them." },
  ],
  getting: {
    arrive: [
      { from: "Hyderabad Airport (RGIA)", distance: "About 30 km from Charminar", options: [{ how: "App cab", fare: "₹600 to ₹1,000", time: "45 to 75 min" }, { how: "Airport bus (Pushpak)", fare: "₹250 to ₹350", time: "60 to 90 min" }] },
      { from: "Secunderabad or Nampally station", distance: "10 km and 4 km from Charminar", options: [{ how: "Metro or auto", fare: "₹20 to ₹250", time: "20 to 45 min" }] },
    ],
    local: [
      { mode: "Metro", fare: "₹10 to ₹60" },
      { mode: "Auto rickshaw", fare: "₹50 to ₹250 in town", note: "Use an app to avoid haggling." },
      { mode: "App cabs", fare: "₹200 to ₹600 across town" },
    ],
    tips: ["Many Old City sights close on Fridays.", "Golconda's light show sells out on weekends; buy at the gate early."],
  },
  costs: { stay: [700, 3000, 11000], food: [350, 1100, 3000], transport: [200, 700, 2200] },
  gems: ["qutb-shahi-tombs", "nizams-museum", "govind-dosa", "hotel-nayaab"],
  photo: ["charminar", "golconda", "qutb-shahi-tombs", "chowmahalla", "laad-bazaar"],
};
