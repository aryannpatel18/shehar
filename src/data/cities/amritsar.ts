import type { City } from "../types";

const DI = "District, 2025";

export const amritsar: City = {
  id: "amritsar",
  name: "Amritsar",
  state: "Punjab",
  tagline: "The Golden Temple, the border ceremony and kulcha for breakfast",
  center: [74.873, 31.627],
  zoom: 14,
  bearing: -15,
  accent: "#c99a2e",
  places: [
    { id: "golden-temple", kind: "sight", label: "Gurudwara", wiki: "Golden Temple", name: "Golden Temple (Harmandir Sahib)", area: "Old city", ll: [31.62, 74.8765], price: "Free; free langar for everyone", cost: 0, verified: false, hours: "Open all day and night", closed: [], minutes: 120, priority: 5, tags: ["spiritual", "heritage"], model: { kind: "shrine", size: 160, color: "#e8b923" }, description: "The gilded gurudwara in its holy pool. Cover your head, leave shoes outside, and eat at the langar. Beautiful lit up at night." },
    { id: "jallianwala-bagh", kind: "sight", label: "Memorial", wiki: "Jallianwala Bagh", name: "Jallianwala Bagh", area: "Next to the Golden Temple", ll: [31.6207, 74.8801], price: "Free", cost: 0, verified: false, hours: "Timings not verified", closed: [], minutes: 40, priority: 5, tags: ["heritage"], model: { kind: "statue", size: 40, color: "#b5523b" }, description: "Memorial garden of the 1919 massacre, with bullet marks still in the walls." },
    { id: "partition-museum", kind: "sight", wiki: "Partition Museum", name: "Partition Museum", area: "Town Hall", ll: [31.6266, 74.8768], price: "Ticket price not verified", cost: null, verified: false, hours: "Timings not verified", closed: [1], minutes: 90, priority: 4, tags: ["museums", "heritage"], model: { kind: "museum", size: 70, color: "#c9805e" }, description: "Moving museum of the 1947 Partition, built from survivors' stories and belongings." },
    { id: "gobindgarh", kind: "sight", wiki: "Gobindgarh Fort", name: "Gobindgarh Fort", area: "West of the old city", ll: [31.6269, 74.8601], price: "Ticket price not verified", cost: null, verified: false, hours: "Timings not verified", closed: [], minutes: 90, priority: 3, tags: ["heritage"], evening: true, model: { kind: "fort", size: 200, color: "#b5603f" }, description: "Brick fort of Maharaja Ranjit Singh, now with evening light-and-sound shows." },
    { id: "durgiana", kind: "sight", label: "Temple", wiki: "Durgiana Temple", name: "Durgiana Temple", area: "Near the railway station", ll: [31.6272, 74.8674], price: "Free", cost: 0, verified: false, hours: "Timings not verified", closed: [], minutes: 30, priority: 3, tags: ["spiritual"], model: { kind: "shrine", size: 150, color: "#f2e7cf" }, description: "Hindu temple in a lake, built in the style of the Golden Temple." },
    { id: "wagah", kind: "sight", label: "Border ceremony", wiki: "Wagah-Attari border ceremony", name: "Attari-Wagah border ceremony", area: "About 30 km west", ll: [31.6047, 74.5727], price: "Free", cost: 0, verified: false, hours: "Late afternoon, before sunset", closed: [], minutes: 240, priority: 4, tags: ["heritage"], dayTrip: { label: "30 km W" }, evening: true, model: { kind: "gate", size: 70, color: "#e8dcc4" }, description: "The evening flag-lowering at the India-Pakistan border, with high kicks and a roaring crowd. Leave by about 3 pm." },
    { id: "kesar-da-dhaba", kind: "food", priority: 5, name: "Kesar Da Dhaba", area: "Chowk Passian, near Hathi Gate", ll: [31.6242, 74.873], price: "About ₹450 for two", cost: 225, verified: true, source: DI, hours: "Timings not verified", closed: [], minutes: 45, meals: ["l"], tags: ["food"], description: "Dal makhani slow-cooked overnight, since 1916, with phirni in clay bowls." },
    { id: "bharawan-da-dhaba", kind: "food", priority: 5, name: "Bharawan Da Dhaba", area: "Town Hall", ll: [31.6245, 74.8762], price: "About ₹600 for two", cost: 300, verified: true, source: DI, hours: "Timings not verified", closed: [], minutes: 45, meals: ["l"], tags: ["food"], description: "Vegetarian dhaba for saag and Amritsari kulcha near the temple." },
    { id: "kulwant-kulche", kind: "food", priority: 5, name: "Bhai Kulwant Singh Kulchian Wale", area: "Lane near the Golden Temple", ll: [31.6228, 74.8777], price: "About ₹200 for two", cost: 100, verified: true, source: DI, hours: "Mornings", closed: [], minutes: 25, meals: ["b"], tags: ["food"], description: "Crisp stuffed Amritsari kulcha with chole, in five kinds." },
    { id: "giani-tea", kind: "food", priority: 4, name: "Giani Tea Stall", area: "Cooper Road", ll: [31.6335, 74.8742], price: "About ₹200 for two", cost: 100, verified: true, source: DI, hours: "Timings not verified", closed: [], minutes: 20, meals: ["b", "s"], tags: ["food"], description: "Strong tea with a kachori to dunk in it." },
    { id: "kanha-sweets", kind: "food", priority: 4, name: "Kanha Sweets", area: "Lawrence Road", ll: [31.6462, 74.878], price: "About ₹300 for two", cost: 150, verified: true, source: DI, hours: "Mornings", closed: [], minutes: 30, meals: ["b"], tags: ["food"], description: "Puri-chole with gur ka halwa, the classic Amritsar breakfast." },
    { id: "beera-chicken", kind: "food", name: "Beera Chicken House", area: "Majitha Road", ll: [31.6422, 74.884], price: "Price not verified", cost: 400, verified: false, hours: "Evenings", closed: [], minutes: 45, meals: ["l"], tags: ["food"], description: "Tandoori chicken from a roadside spot running since 1972." },
  ],
};
