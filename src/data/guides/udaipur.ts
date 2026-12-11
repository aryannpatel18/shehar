import type { CityGuide } from "./types";

export const udaipur: CityGuide = {
  city: "udaipur",
  trails: [
    {
      id: "old-city-bites", kind: "food", title: "Old city bites", when: "Start around 11 am",
      blurb: "Kachori and rabri by the Jagdish Temple, chaat in Bapu Bazaar and an unlimited dal baati thali to finish.",
      stops: [
        { place: "paliwal-kachori", note: "Kachori and a gulab jamun." },
        { place: "rajubhai-rabri", note: "Thick rabri in a clay bowl." },
        { place: "shiv-shakti-chaat", note: "Papdi chaat in the market." },
        { place: "natraj-udaipur", note: "Unlimited dal baati thali. Come hungry." },
      ],
    },
    {
      id: "palace-quarter", kind: "heritage", title: "Palace quarter walk", when: "Start at 9:30 am",
      blurb: "The Jagdish Temple, the City Palace towering over the lake and the old haveli at Gangaur Ghat.",
      stops: [
        { place: "jagdish-temple", note: "Carved 17th-century temple at the top of the steps." },
        { place: "city-palace-udaipur", note: "Allow two hours. The views over the lake are the best part." },
        { place: "jheels-ginger", note: "Coffee on the water at Gangaur Ghat." },
        { place: "bagore-ki-haveli", note: "Haveli museum. Come back at 7 pm for the dance show." },
      ],
    },
    {
      id: "pichola-sunset", kind: "sunset", title: "Lake Pichola at sunset", when: "Start around 4:30 pm",
      blurb: "A sunset boat on Lake Pichola, then the famous view of the lit City Palace from Ambrai Ghat.",
      stops: [
        { place: "lake-pichola", note: "Take the late boat from Rameshwar Ghat." },
        { name: "Ambrai Ghat", ll: [24.5777, 73.6797], note: "The classic view of the City Palace lighting up across the water." },
        { place: "nyoto", note: "Dinner in the old city." },
      ],
    },
  ],
  dishes: [
    { id: "dal-baati", name: "Dal baati churma", blurb: "Rajasthan's signature meal of baked wheat balls, dal and sweet churma, often as an unlimited thali.", price: "₹350 thali", veg: true, when: "Lunch or dinner", places: ["natraj-udaipur"] },
    { id: "kachori", name: "Kachori", blurb: "Crisp fried pastry stuffed with spiced lentils.", price: "₹20", veg: true, when: "Morning", places: ["paliwal-kachori"] },
    { id: "rabri", name: "Rabri", blurb: "Milk cooked down for hours into thick, sweet layers.", price: "Price not checked", veg: true, places: ["rajubhai-rabri"] },
    { id: "papdi-chaat", name: "Papdi chaat", blurb: "Crisp wafers with potato, curd and chutneys.", price: "Price not checked", veg: true, when: "Evening", places: ["shiv-shakti-chaat"] },
    { id: "laal-maas", name: "Mewari meat dishes", blurb: "Rich Rajput mutton dishes like keema baati and makhmali kebab, served in heritage settings.", price: "₹800 and up", veg: false, when: "Dinner", places: ["poppy", "nyoto"] },
  ],
  night: {
    lit: ["city-palace-udaipur", "jag-mandir", "lake-pichola", "monsoon-palace", "bagore-ki-haveli", "fateh-sagar"],
    late: ["nyoto", "natraj-udaipur"],
  },
};
