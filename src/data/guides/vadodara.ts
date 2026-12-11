import type { CityGuide } from "./types";

export const vadodara: CityGuide = {
  city: "vadodara",
  trails: [
    {
      id: "old-city-food", kind: "food", title: "Old city food walk", when: "Start around 5 pm",
      blurb: "A slow evening loop through Mandvi and Raopura, from kachori stalls to the lake and ending at the city's favourite omelette cart.",
      stops: [
        { place: "mandvi-gate", note: "Start under the 18th-century gate in the middle of the bazaar." },
        { place: "pyarelal-kachori", note: "Hot kachori with sweet and green chutney." },
        { place: "mahakali-sev-usal", note: "Vadodara's signature dish: spicy usal topped with crunchy sev." },
        { place: "sursagar", note: "Walk the lake edge as the Shiva statue lights up." },
        { place: "raju-omelette", note: "Finish with a masala omelette and buttered pav." },
      ],
    },
    {
      id: "gaekwad-heritage", kind: "heritage", title: "Gaekwad heritage walk", when: "Start at 9:30 am",
      blurb: "From the royal palace through the old administrative heart of Baroda, ending among the carved wooden houses of Raopura.",
      stops: [
        { place: "laxmi-vilas-palace", note: "Take the audio-guide tour of the palace first, while it is cool." },
        { place: "fateh-singh-museum", note: "Raja Ravi Varma paintings in the palace grounds." },
        { place: "aurobindo-ashram", note: "A quiet garden house where Sri Aurobindo lived in Baroda." },
        { place: "nyay-mandir", note: "The Indo-Saracenic old court building." },
        { place: "tambekar-wada", note: "Painted Maratha wooden mansion, a short walk on." },
        { place: "mandvi-gate", note: "End at the old city's central gate and bazaar." },
      ],
    },
    {
      id: "lakes-and-gardens", kind: "sunset", title: "Gardens to the lake at dusk", when: "Start around 4 pm",
      blurb: "The green side of the city in the late afternoon, then Sursagar as the lights come on.",
      stops: [
        { place: "sayaji-baug", note: "Toy train, flower clock and long shady paths." },
        { place: "baroda-museum", note: "The whale skeleton is inside the garden." },
        { place: "kirti-mandir", note: "Gaekwad memorial on the river, nice in the soft light." },
        { place: "sursagar", note: "Sunset at the lake and the lit Shiva statue." },
      ],
    },
  ],
  dishes: [
    { id: "sev-usal", name: "Sev usal", blurb: "Spicy white-pea curry topped with fine sev, onion and lemon, eaten with pav. The dish Vadodara is known for.", price: "₹30 to ₹50", veg: true, when: "Any time", places: ["mahakali-sev-usal"] },
    { id: "kachori", name: "Kachori", blurb: "Flaky fried pastry with a spiced filling, served with sweet and green chutneys.", price: "₹20 to ₹30", veg: true, when: "Daytime", places: ["pyarelal-kachori"] },
    { id: "cheese-pani-puri", name: "Cheese pani puri", blurb: "A very Baroda twist on pani puri: the shells come buried under grated cheese.", price: "₹50", veg: true, when: "Evening", places: ["sai-cheese-pani-puri"] },
    { id: "omelette-pav", name: "Masala omelette and pav", blurb: "Street-cart omelettes loaded with onion, chilli and butter, a late-evening habit in Gujarat.", price: "₹30 to ₹50", veg: false, when: "Evening", places: ["raju-omelette"] },
    { id: "handvo", name: "Handvo", blurb: "Savoury Gujarati cake of rice, lentils and bottle gourd, crisp on the outside.", price: "Price not checked", veg: true, places: ["sasu-vahu-handvo"] },
    { id: "pav-bhaji", name: "Pav bhaji", blurb: "Buttery mashed vegetable curry with toasted buns.", price: "₹40 to ₹60", veg: true, when: "Evening", places: ["nylon-pav-bhaji"] },
  ],
  night: {
    lit: ["sursagar", "nyay-mandir", "laxmi-vilas-palace"],
    late: ["raju-omelette", "nylon-pav-bhaji", "rajasthan-kulfi", "mahakali-sev-usal"],
  },
};
