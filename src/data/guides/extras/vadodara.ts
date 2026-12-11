import type { CityExtras } from "../types";

export const vadodara: CityExtras = {
  areas: [
    { id: "old-city", name: "Old city: Mandvi and Raopura", ll: [22.3005, 73.208], best: "Late afternoon into evening", vibe: "Crowded bazaars, painted wooden houses and the city's most famous street food stalls around Sursagar lake.", places: ["mandvi-gate", "mahakali-sev-usal", "pyarelal-kachori", "tambekar-wada", "sursagar", "nyay-mandir", "gajra-cafe"] },
    { id: "palace-sayajigunj", name: "Palace and Sayajigunj", ll: [22.304, 73.19], best: "Mornings", vibe: "The royal side of Baroda: the palace grounds, the museum and the city's biggest garden, plus the university district.", places: ["laxmi-vilas-palace", "fateh-singh-museum", "baroda-museum", "sayaji-baug", "kirti-mandir", "vishal-sandwich", "sai-cheese-pani-puri"] },
    { id: "alkapuri", name: "Alkapuri and Race Course", ll: [22.311, 73.172], best: "Evenings", vibe: "Leafy and modern, with the city's best coffee roasters, kulfi and late-evening hangouts.", places: ["kaffa", "curators-coffee", "rajasthan-kulfi", "the-brewery"] },
  ],
  climate: {
    hi: [30, 33, 37, 40, 41, 37, 32, 31, 33, 35, 33, 30], lo: [12, 14, 19, 23, 27, 27, 26, 25, 24, 21, 16, 13], rain: [1, 1, 1, 2, 6, 130, 330, 260, 160, 30, 7, 1],
    best: [10, 11, 0, 1], avoid: [3, 4], note: "Winter is pleasant and dry. April and May are very hot. Navratri in autumn is the most fun time to visit.",
  },
  festivals: [
    { name: "Navratri", months: [8, 9], when: "Sept or Oct, nine nights", blurb: "Vadodara is famous for its garba: huge open-air grounds where thousands dance in traditional dress until late." },
    { name: "Uttarayan", months: [0], when: "14 January", blurb: "The kite festival. Every rooftop is out flying kites from morning to night." },
    { name: "Ganesh Chaturthi", months: [7, 8], when: "Aug or Sept, ten days", blurb: "Large Ganesh pandals across the city and processions to the lakes on the last day." },
    { name: "Diwali", months: [9, 10], when: "Oct or Nov", blurb: "Lamps, fireworks and the old-city markets at their busiest." },
  ],
  getting: {
    arrive: [
      { from: "Vadodara Airport (Harni)", distance: "About 7 km from the old city", options: [{ how: "Auto rickshaw", fare: "₹150 to ₹200", time: "20 to 30 min" }, { how: "App cab", fare: "₹250 to ₹400", time: "20 to 30 min" }] },
      { from: "Vadodara Junction railway station", distance: "Central, near Sayajigunj", options: [{ how: "Auto to the old city", fare: "₹50 to ₹100", time: "10 to 15 min" }, { how: "App cab", fare: "₹120 to ₹200", time: "10 to 15 min" }] },
    ],
    local: [
      { mode: "Auto rickshaw", fare: "₹30 to ₹50 short hops", note: "Agree the fare first or use an app." },
      { mode: "App cabs and app autos", fare: "₹80 to ₹250 across town" },
      { mode: "City bus (Vinayak)", fare: "₹10 to ₹30", note: "Cheap but slow for visitors." },
    ],
    tips: ["The palace, museum and old city are close: an auto between them rarely costs more than ₹60.", "For Champaner, hire a cab for the day (about ₹2,500 to ₹3,500)."],
  },
  costs: { stay: [600, 2000, 6500], food: [300, 900, 2500], transport: [150, 500, 1800] },
  gems: ["tambekar-wada", "eme-temple", "kamati-baug-poha", "aurobindo-ashram", "the-brewery"],
  photo: ["laxmi-vilas-palace", "eme-temple", "sursagar", "mandvi-gate", "champaner"],
};
