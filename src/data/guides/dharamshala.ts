import type { CityGuide } from "./types";

export const dharamshala: CityGuide = {
  city: "dharamshala",
  trails: [
    {
      id: "tibetan-food", kind: "food", title: "Tibetan food in McLeod Ganj", when: "Start around noon",
      blurb: "Momos, thukpa and butter tea in the little Tibet that grew up around the Dalai Lama's home in exile.",
      stops: [
        { place: "lobsangs", note: "Simple Tibetan breakfast and tea." },
        { place: "namgyal-cafe", note: "Cafe run by the monastery, next to the temple." },
        { place: "tibet-kitchen", note: "Thukpa, thenthuk and tingmo for a proper meal." },
      ],
    },
    {
      id: "tibet-in-exile", kind: "heritage", title: "Tibet in exile", when: "Start at 9 am",
      blurb: "The Dalai Lama's temple and its prayer-wheel path, the great Tibetan library and the craft workshops of Norbulingka.",
      stops: [
        { place: "tsuglagkhang", note: "Walk the kora path around the complex, turning prayer wheels." },
        { place: "library-tibetan", note: "Library and museum of Tibetan books and art, a short walk downhill." },
        { place: "norbulingka", note: "Thangka painters and woodcarvers at work in gardens. Go by cab." },
      ],
    },
    {
      id: "bhagsu-naddi", kind: "sunset", title: "Bhagsu waterfall to Naddi sunset", when: "Start around 2 pm",
      blurb: "An old temple and a waterfall above McLeod, then a short ride to Naddi for sunset over the Dhauladhar range.",
      stops: [
        { place: "bhagsunag", note: "Shiva temple with a stone bathing pool." },
        { place: "bhagsu-falls", note: "Short climb to the falls." },
        { place: "shiva-cafe", note: "Lemon-ginger tea above the falls." },
        { place: "naddi", note: "Sunset on the snow peaks. Go by taxi." },
      ],
    },
  ],
  dishes: [
    { id: "momos", name: "Momos", blurb: "Tibetan steamed dumplings filled with vegetables, cheese or meat.", price: "₹80 to ₹150", veg: false, places: ["tibet-kitchen", "lobsangs"] },
    { id: "thukpa", name: "Thukpa and thenthuk", blurb: "Hearty Tibetan noodle soups; thenthuk uses hand-pulled flat noodles.", price: "₹120 to ₹220", veg: false, places: ["tibet-kitchen", "namgyal-cafe"] },
    { id: "tingmo", name: "Tingmo", blurb: "A soft, steamed spiral bun, eaten with spicy stews.", price: "₹40 to ₹80", veg: true, places: ["tibet-kitchen"] },
    { id: "ginger-tea", name: "Lemon-ginger-honey tea", blurb: "The hill cafes' cure for the cold, best with a view.", price: "₹50 to ₹100", veg: true, places: ["shiva-cafe", "common-ground"] },
  ],
  night: {
    lit: ["tsuglagkhang"],
    late: ["clay-oven", "jimmys-italian"],
  },
  areas: [
    { id: "mcleod", name: "McLeod Ganj", ll: [32.239, 76.324], best: "Mornings at the temple, evenings in the cafes", vibe: "Little Lhasa: monks, prayer flags, Tibetan kitchens and busy cafes on steep lanes.", places: ["tsuglagkhang", "tibet-kitchen", "namgyal-cafe", "lobsangs", "jimmys-italian", "clay-oven", "common-ground"] },
    { id: "bhagsu-dharamkot", name: "Bhagsu and Dharamkot", ll: [32.246, 76.331], best: "Daytime", vibe: "Hippie villages above McLeod with a waterfall, yoga schools and the start of the Triund trek.", places: ["bhagsunag", "bhagsu-falls", "shiva-cafe", "dharamkot", "triund"] },
    { id: "lower", name: "Lower Dharamshala", ll: [32.205, 76.322], best: "Afternoon", vibe: "The Indian town below, with the cricket stadium, war memorial and the Kangra art museum.", places: ["hpca-stadium", "war-memorial-dsl", "kangra-art-museum", "library-tibetan"] },
  ],
  climate: {
    hi: [15, 16, 20, 25, 29, 30, 26, 25, 25, 23, 20, 17], lo: [5, 6, 10, 14, 18, 20, 20, 20, 18, 13, 9, 6], rain: [100, 120, 110, 50, 60, 250, 850, 850, 350, 60, 15, 40],
    best: [2, 3, 4, 9, 10], avoid: [6, 7], note: "March to May and October to November are clear, with snow on the peaks. Dharamshala is one of India's wettest towns in July and August.",
  },
  festivals: [
    { name: "Losar", months: [1, 2], when: "Feb or March", blurb: "Tibetan New Year, with prayers and dances at the main temple." },
    { name: "Dalai Lama's birthday", months: [6], when: "6 July", blurb: "Celebrations at Tsuglagkhang and across McLeod Ganj." },
    { name: "Dharamshala International Film Festival", months: [9, 10], when: "Oct or Nov", blurb: "Independent films screened in the hills." },
  ],
  getting: {
    arrive: [
      { from: "Kangra Airport (Gaggal)", distance: "About 15 km to Dharamshala, 20 km to McLeod Ganj", options: [{ how: "Cab", fare: "₹800 to ₹1,300", time: "40 to 60 min" }] },
      { from: "Pathankot railway station", distance: "About 90 km", options: [{ how: "Cab", fare: "₹2,500 to ₹3,500", time: "3 to 3.5 h" }] },
      { from: "From Delhi by bus", distance: "Overnight", options: [{ how: "Volvo bus to McLeod Ganj", fare: "₹1,000 to ₹1,800", time: "10 to 12 h" }] },
    ],
    local: [
      { mode: "Shared taxi, Dharamshala to McLeod", fare: "₹20 to ₹50 a seat" },
      { mode: "Ropeway, Dharamshala to McLeod", fare: "Roughly ₹300 one way", note: "Fare not checked; it can close in bad weather." },
      { mode: "Taxi", fare: "₹150 to ₹500 for most hops" },
      { mode: "On foot", fare: "Free", note: "McLeod, Bhagsu and Dharamkot are linked by steep paths." },
    ],
    tips: ["Start the Triund trek early to beat the afternoon clouds.", "The Dalai Lama's public teachings are announced on his official website."],
  },
  costs: { stay: [500, 2500, 9000], food: [300, 900, 2500], transport: [150, 600, 1800] },
  gems: ["norbulingka", "library-tibetan", "dharamkot", "kangra-art-museum"],
  photo: ["naddi", "triund", "st-john-wilderness", "kangra-fort", "tsuglagkhang"],
};
