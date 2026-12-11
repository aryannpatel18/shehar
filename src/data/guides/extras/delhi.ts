import type { CityExtras } from "../types";

export const delhi: CityExtras = {
  areas: [
    { id: "old-delhi", name: "Old Delhi (Shahjahanabad)", ll: [28.655, 77.231], best: "Mornings, by cycle rickshaw", vibe: "Mughal Delhi: the Red Fort, Jama Masjid and the packed food lanes of Chandni Chowk.", places: ["red-fort", "jama-masjid-delhi", "paranthe-wale", "jalebi-wala", "karims", "kuremal-kulfi", "kake-di-hatti", "gianis", "changezi"] },
    { id: "central", name: "Connaught Place and India Gate", ll: [28.62, 77.22], best: "Afternoon into evening", vibe: "Lutyens' Delhi: wide avenues, a hidden stepwell, the big museum and India Gate lit up at night.", places: ["india-gate", "agrasen-baoli", "bangla-sahib", "national-museum"] },
    { id: "nizamuddin-lodhi", name: "Nizamuddin and Lodhi", ll: [28.593, 77.235], best: "Morning", vibe: "Garden tombs, a Sufi shrine and Delhi's favourite park for a morning walk.", places: ["humayun-tomb", "lodhi-garden"] },
    { id: "south", name: "Mehrauli and South Delhi", ll: [28.54, 77.2], best: "Late afternoon", vibe: "The oldest Delhi around the Qutub Minar, and the Lotus Temple further east.", places: ["qutub-minar", "lotus-temple"] },
  ],
  climate: {
    hi: [21, 24, 30, 36, 40, 39, 35, 34, 34, 33, 28, 23], lo: [8, 10, 15, 21, 26, 28, 27, 26, 25, 19, 13, 9], rain: [19, 20, 15, 10, 30, 75, 200, 230, 120, 15, 5, 8],
    best: [1, 2, 9, 10], avoid: [4, 5], note: "February, March, October and November are lovely. December and January are cold and foggy, with poor air some days. Summer is fierce.",
  },
  festivals: [
    { name: "Republic Day parade", months: [0], when: "26 January", blurb: "The national parade along Kartavya Path. Tickets sell out early." },
    { name: "Holi", months: [2], when: "March", blurb: "Colours across the city; the old neighbourhoods are liveliest." },
    { name: "Diwali", months: [9, 10], when: "Oct or Nov", blurb: "Markets glow with lights; Chandni Chowk is at its most crowded." },
    { name: "Qawwali at Nizamuddin", months: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], when: "Thursday evenings", blurb: "Sufi singing at the dargah, a Delhi tradition for centuries." },
  ],
  getting: {
    arrive: [
      { from: "Delhi Airport (T3)", distance: "About 16 km from Connaught Place", options: [{ how: "Airport Express metro to New Delhi", fare: "₹60 to ₹75", time: "About 20 min" }, { how: "App cab", fare: "₹400 to ₹700", time: "35 to 60 min" }, { how: "Prepaid taxi", fare: "₹500 to ₹800", time: "35 to 60 min" }] },
      { from: "New Delhi railway station", distance: "Next to Connaught Place", options: [{ how: "Metro (Yellow Line)", fare: "₹11 to ₹40", time: "5 to 20 min" }, { how: "Auto by meter", fare: "₹50 to ₹150", time: "10 to 20 min" }] },
    ],
    local: [
      { mode: "Metro", fare: "₹11 to ₹64", note: "The easiest way around. A tourist card gives unlimited rides." },
      { mode: "Auto rickshaw", fare: "₹50 to ₹200 in town", note: "Ask for the meter or use an app." },
      { mode: "Cycle rickshaw in Old Delhi", fare: "₹100 to ₹200 a ride" },
      { mode: "App cabs", fare: "₹200 to ₹500 across town" },
    ],
    tips: ["Many monuments close on Mondays (Red Fort, museums, Akshardham).", "Chandni Chowk is best seen on foot or by cycle rickshaw; skip the car."],
  },
  costs: { stay: [800, 3000, 12000], food: [400, 1200, 3500], transport: [150, 700, 2200] },
  gems: ["agrasen-baoli", "lodhi-garden", "kuremal-kulfi", "changezi"],
  photo: ["humayun-tomb", "agrasen-baoli", "jama-masjid-delhi", "lotus-temple", "qutub-minar", "india-gate"],
};
