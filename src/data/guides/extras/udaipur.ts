import type { CityExtras } from "../types";

export const udaipur: CityExtras = {
  areas: [
    { id: "old-city", name: "Old city and Lal Ghat", ll: [24.579, 73.683], best: "Morning for the palace, evening for the ghats", vibe: "Steep lanes between the Jagdish Temple and the lake, with the City Palace towering over it all.", places: ["city-palace-udaipur", "jagdish-temple", "bagore-ki-haveli", "lake-pichola", "paliwal-kachori", "rajubhai-rabri", "jheels-ginger"] },
    { id: "hanuman-ghat", name: "Chand Pole and Hanuman Ghat", ll: [24.5795, 73.679], best: "Sunset and after dark", vibe: "Across the lake from the palace: calmer, with the best views of the lit-up City Palace.", places: ["nyoto"] },
    { id: "fateh-sagar", name: "Fateh Sagar", ll: [24.6, 73.68], best: "Late afternoon", vibe: "The big lake to the north, with a promenade, gardens and street snacks along the shore.", places: ["fateh-sagar", "saheliyon-ki-bari", "shilpgram", "poppy"] },
  ],
  climate: {
    hi: [25, 28, 33, 37, 39, 36, 31, 29, 31, 32, 29, 26], lo: [9, 11, 16, 21, 25, 26, 24, 23, 22, 18, 13, 10], rain: [4, 3, 3, 2, 10, 80, 220, 200, 100, 15, 5, 3],
    best: [9, 10, 11, 0, 1, 2], avoid: [4, 5], note: "September to March is best. Just after the monsoon the lakes are full and the hills are green.",
  },
  festivals: [
    { name: "Mewar Festival", months: [2, 3], when: "March or April, with Gangaur", blurb: "Processions to the lake, boats and fireworks over Lake Pichola." },
    { name: "Holi", months: [2], when: "March", blurb: "The royal Holika bonfire at the City Palace on the eve of Holi." },
    { name: "Diwali", months: [9, 10], when: "Oct or Nov", blurb: "The ghats and palaces lit with lamps, reflected in the lakes." },
  ],
  getting: {
    arrive: [
      { from: "Udaipur Airport (Dabok)", distance: "About 22 km from the old city", options: [{ how: "Prepaid or app cab", fare: "₹700 to ₹1,000", time: "35 to 45 min" }] },
      { from: "Udaipur City railway station", distance: "About 3 km from the old city", options: [{ how: "Auto", fare: "₹100 to ₹150", time: "10 to 15 min" }] },
    ],
    local: [
      { mode: "Auto rickshaw", fare: "₹50 to ₹150 in town", note: "Agree the fare first." },
      { mode: "Cab to Monsoon Palace and back", fare: "₹500 to ₹800", note: "Plus the sanctuary vehicle fee at the gate." },
      { mode: "On foot", fare: "Free", note: "The old city lanes are best walked." },
    ],
    tips: ["Lake boat tickets sell out at sunset; buy them at the jetty earlier in the day.", "Many rooftop restaurants face the lake: book one for sunset."],
  },
  costs: { stay: [700, 3000, 15000], food: [350, 1100, 3500], transport: [150, 600, 2000] },
  gems: ["shilpgram", "saheliyon-ki-bari", "rajubhai-rabri", "jheels-ginger"],
  photo: ["lake-pichola", "monsoon-palace", "jag-mandir", "city-palace-udaipur", "bagore-ki-haveli"],
};
