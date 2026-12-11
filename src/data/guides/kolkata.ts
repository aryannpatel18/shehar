import type { CityGuide } from "./types";

export const kolkata: CityGuide = {
  city: "kolkata",
  trails: [
    {
      id: "park-street", kind: "food", title: "Park Street classics", when: "Start around 11 am",
      blurb: "Kolkata's old dining street: a tea room from 1927, chelo kebab, the kathi roll and jazz-age Trincas in the evening.",
      stops: [
        { place: "flurys", note: "Pastries and English breakfast in the pink tea room." },
        { place: "peter-cat", note: "Chelo kebab, the dish everyone orders. Expect a wait." },
        { place: "kusum-rolls", note: "Egg chicken roll, wrapped to order." },
        { place: "trincas", note: "Live music in the evening, as it has been for decades." },
      ],
    },
    {
      id: "north-kolkata", kind: "heritage", title: "Books, adda and idol makers", when: "Start at 9 am",
      blurb: "North Kolkata: breakfast kochuri, the book bazaar, the coffee house where Bengal argued about everything, a merchant palace and the clay-idol workshops.",
      stops: [
        { place: "putiram", note: "Kochuri and sweets for breakfast." },
        { place: "college-street", note: "Miles of second-hand bookstalls. Closed Sundays." },
        { place: "coffee-house-kolkata", note: "Upstairs for coffee and a mutton cutlet." },
        { place: "marble-palace", note: "Eccentric 19th-century mansion full of art. Free pass needed from the tourism office." },
        { place: "kumartuli", note: "Potters shaping Durga idols by hand. Short cab ride north." },
      ],
    },
    {
      id: "riverside-sunset", kind: "sunset", title: "Victoria to the river", when: "Start around 3 pm",
      blurb: "The white marble memorial on the Maidan, sunset at Prinsep Ghat, then Howrah Bridge lit up after dark.",
      stops: [
        { place: "victoria-memorial", note: "Walk the gardens in the late afternoon light." },
        { place: "prinsep-ghat", note: "Sunset by the river under the Vidyasagar bridge." },
        { place: "howrah-bridge", note: "The great cantilever bridge, lit at night. Go by cab." },
      ],
    },
  ],
  dishes: [
    { id: "kathi-roll", name: "Kathi roll", blurb: "Kebabs or egg wrapped in a flaky paratha with onion and chilli. Kolkata invented it.", price: "₹80 to ₹250", veg: false, places: ["nizams", "kusum-rolls"] },
    { id: "biryani", name: "Kolkata biryani", blurb: "Lighter, fragrant Awadhi-style biryani with a whole potato and an egg.", price: "₹300 to ₹450", veg: false, places: ["arsalan"] },
    { id: "chelo-kebab", name: "Chelo kebab", blurb: "Buttered rice, kebabs and a fried egg, Peter Cat's signature.", price: "₹450 to ₹550", veg: false, places: ["peter-cat"] },
    { id: "kochuri", name: "Kochuri and aloo", blurb: "Small fried breads with spiced potato, North Kolkata's breakfast.", price: "₹40 to ₹80", veg: true, when: "Morning", places: ["putiram"] },
    { id: "mishti", name: "Rosogolla and sandesh", blurb: "Bengal's famous sweets: spongy cheese balls in syrup and delicate fudge.", price: "₹20 to ₹60 a piece", veg: true, places: ["balaram-mullick"] },
    { id: "mughlai-paratha", name: "Mughlai paratha and cutlets", blurb: "Egg-stuffed parathas and crumbed cutlets from the old cabins.", price: "₹100 to ₹200", veg: false, places: ["mitra-cafe", "coffee-house-kolkata"] },
    { id: "chilli-chicken", name: "Indo-Chinese", blurb: "Kolkata's Chinese community created the Indo-Chinese food all India now eats.", price: "₹200 to ₹400", veg: false, places: ["eau-chew"] },
  ],
  night: {
    lit: ["howrah-bridge", "victoria-memorial", "prinsep-ghat"],
    late: ["trincas", "nizams", "kusum-rolls", "arsalan", "mitra-cafe"],
  },
  areas: [
    { id: "park-street", name: "Park Street and New Market", ll: [22.555, 88.352], best: "Evening", vibe: "Old restaurants, bakeries, roll counters and the colonial-era market.", places: ["peter-cat", "mocambo", "trincas", "flurys", "kusum-rolls", "nizams", "new-market", "indian-museum"] },
    { id: "north", name: "College Street and North Kolkata", ll: [22.585, 88.363], best: "Morning", vibe: "Old Calcutta: book bazaars, adda over coffee, merchant mansions and the idol-makers' lanes.", places: ["college-street", "coffee-house-kolkata", "putiram", "marble-palace", "kumartuli", "mitra-cafe"] },
    { id: "maidan", name: "The Maidan and the river", ll: [22.546, 88.34], best: "Late afternoon", vibe: "The great green lung of the city with its marble memorial, cathedral and riverside ghats.", places: ["victoria-memorial", "st-pauls-kolkata", "prinsep-ghat"] },
    { id: "south", name: "Kalighat and Bhowanipore", ll: [22.525, 88.345], best: "Morning", vibe: "Old South Kolkata around the Kali temple, with famous sweet shops.", places: ["kalighat", "balaram-mullick"] },
  ],
  climate: {
    hi: [26, 29, 34, 36, 36, 34, 32, 32, 32, 32, 30, 27], lo: [13, 17, 22, 25, 27, 27, 26, 26, 26, 24, 19, 14], rain: [10, 25, 35, 55, 130, 300, 380, 330, 320, 180, 30, 5],
    best: [10, 11, 0, 1], avoid: [3, 4, 6], note: "November to February is cool and dry. April and May are hot and very humid. Durga Puja in autumn is the city's greatest event.",
  },
  festivals: [
    { name: "Durga Puja", months: [8, 9], when: "Sept or Oct, five days", blurb: "Thousands of art-installation pandals, all-night crowds and food everywhere. A UNESCO-listed festival." },
    { name: "Kali Puja and Diwali", months: [9, 10], when: "Oct or Nov", blurb: "Kali worship at night and lamps across the city." },
    { name: "Christmas on Park Street", months: [11], when: "December", blurb: "Park Street is strung with lights and full of bands and crowds." },
    { name: "Kolkata Book Fair", months: [0, 1], when: "Late Jan to early Feb", blurb: "One of the world's biggest book fairs." },
  ],
  getting: {
    arrive: [
      { from: "Kolkata Airport (Netaji Subhas)", distance: "About 17 km from Park Street", options: [{ how: "Prepaid or app cab", fare: "₹400 to ₹750", time: "45 to 75 min" }] },
      { from: "Howrah station", distance: "Across the river, about 6 km from Park Street", options: [{ how: "Prepaid taxi", fare: "₹200 to ₹350", time: "25 to 45 min" }, { how: "Ferry across to Babughat, then taxi", fare: "₹10 to ₹20 for the ferry", time: "About 40 min" }] },
    ],
    local: [
      { mode: "Metro", fare: "₹5 to ₹25", note: "India's oldest metro, runs north-south through the city." },
      { mode: "Yellow taxi", fare: "Meter from about ₹30", note: "Insist on the meter or use an app." },
      { mode: "River ferry", fare: "₹10 to ₹20" },
    ],
    tips: ["Book Peter Cat early or go at opening time to skip the queue.", "During Durga Puja traffic stops: the metro is the only fast way around."],
  },
  costs: { stay: [700, 3000, 10000], food: [300, 1000, 3000], transport: [150, 600, 1800] },
  gems: ["kumartuli", "marble-palace", "mitra-cafe", "dacres-lane", "putiram"],
  photo: ["howrah-bridge", "victoria-memorial", "prinsep-ghat", "kumartuli", "college-street"],
};
