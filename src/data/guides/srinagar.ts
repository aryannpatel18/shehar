import type { CityGuide } from "./types";

export const srinagar: CityGuide = {
  city: "srinagar",
  trails: [
    {
      id: "mughal-gardens", kind: "heritage", title: "The Mughal gardens", when: "Start at 10 am",
      blurb: "Four terraced gardens along the Zabarwan hills, each looking down on Dal Lake. Hop between them by auto or cab.",
      stops: [
        { place: "chashme-shahi", note: "The smallest garden, built around a cold spring." },
        { place: "pari-mahal", note: "Ruined terraces of an old school of astrology, with the best lake view." },
        { place: "nishat", note: "Twelve terraces falling straight down to the lake.", by: "ride" },
        { place: "shalimar", note: "Jahangir's garden of black pavilions and fountains.", by: "ride" },
      ],
    },
    {
      id: "srinagar-food", kind: "food", title: "Kahwa to wazwan", when: "Start around 12 pm",
      blurb: "Saffron tea by the lake, a Kashmiri wazwan lunch and a pure-veg dhaba favourite.",
      stops: [
        { place: "chai-jaai", note: "Kahwa and noon chai on the Boulevard." },
        { place: "ahdoos", note: "Rogan josh, gushtaba and rista since 1918." },
        { place: "krishna-dhaba", note: "Famous veg thali near Durganag." },
      ],
    },
    {
      id: "srinagar-sunset", kind: "sunset", title: "Hilltop temple to a shikara sunset", when: "Start around 3:30 pm",
      blurb: "Climb to the Shankaracharya temple for the view over the city, then take a shikara on Dal Lake as the light goes.",
      stops: [
        { place: "shankaracharya", note: "About 240 steps; phones and cameras may need to stay in the car." },
        { place: "dal-lake", note: "An hour on a shikara at golden hour.", by: "ride" },
      ],
    },
  ],
  dishes: [
    { id: "wazwan", name: "Wazwan", blurb: "The Kashmiri feast: rogan josh, rista, gushtaba and more, slow-cooked in copper.", price: "₹600 to ₹1,500", veg: false, places: ["ahdoos"] },
    { id: "kahwa", name: "Kahwa", blurb: "Green tea with saffron, cardamom and almonds.", price: "₹80 to ₹200", veg: true, places: ["chai-jaai"] },
    { id: "veg-thali-kashmir", name: "Veg thali", blurb: "Rajma, dum aloo and rice at one of the city's best-loved veg dhabas.", price: "₹150 to ₹300", veg: true, places: ["krishna-dhaba"] },
    { id: "noon-chai", name: "Noon chai", blurb: "Pink salted tea, drunk with breads from the neighbourhood baker (kandur).", price: "₹30 to ₹100", veg: true, places: ["chai-jaai"] },
  ],
  night: { lit: ["dal-lake"], late: [] },
  areas: [
    { id: "boulevard", name: "Dal Lake and the Boulevard", ll: [34.08, 74.845], best: "Evening", vibe: "Houseboats, shikaras and a lakeside promenade with the mountains behind.", places: ["dal-lake", "chai-jaai", "shankaracharya", "krishna-dhaba", "ahdoos"] },
    { id: "zabarwan", name: "Zabarwan gardens", ll: [34.11, 74.88], best: "Morning", vibe: "The Mughal garden belt on the lake's eastern shore.", places: ["chashme-shahi", "pari-mahal", "nishat", "shalimar"] },
    { id: "old-city", name: "Old City (Downtown)", ll: [34.1, 74.81], best: "Morning", vibe: "Wooden mosques, shrines and crowded bazaars along the Jhelum.", places: ["jamia-masjid-srinagar", "hazratbal"] },
  ],
  climate: {
    hi: [7, 9, 15, 20, 25, 29, 31, 30, 28, 23, 16, 9], lo: [-2, 0, 4, 8, 11, 15, 18, 18, 13, 6, 1, -2], rain: [60, 70, 110, 90, 60, 40, 60, 70, 30, 30, 20, 40],
    best: [3, 4, 8, 9], avoid: [0], note: "April and May bring tulips and blossom; September and October bring clear skies and golden chinar trees. January is freezing, though Gulmarg has snow.",
  },
  festivals: [
    { name: "Tulip Festival", months: [2, 3], when: "Late March to April", blurb: "Asia's largest tulip garden opens below the Zabarwan hills for a few weeks." },
  ],
  getting: {
    arrive: [
      { from: "Srinagar Airport", distance: "About 14 km from Dal Lake", options: [{ how: "Prepaid cab", fare: "₹600 to ₹1,000", time: "30 to 45 min" }] },
      { from: "By road from Jammu", distance: "About 260 km", options: [{ how: "Shared taxi", fare: "₹1,000 to ₹1,500 a seat", time: "7 to 9 hours" }] },
    ],
    local: [
      { mode: "Shikara", fare: "Fixed rates by the hour, about ₹800 to ₹1,000", note: "Agree the route before you set off." },
      { mode: "Auto or cab", fare: "₹100 to ₹400 within the city" },
      { mode: "Day taxi to Gulmarg or Pahalgam", fare: "₹2,500 to ₹4,000" },
    ],
    tips: ["Gardens are ticketed separately; carry small change.", "Prepaid SIMs from other states don't work in Jammu and Kashmir; postpaid ones do."],
  },
  costs: { stay: [800, 3500, 12000], food: [400, 1100, 3000], transport: [300, 1000, 2800] },
  gems: ["pari-mahal", "jamia-masjid-srinagar", "chai-jaai"],
  photo: ["dal-lake", "shalimar", "pari-mahal", "gulmarg"],
};
