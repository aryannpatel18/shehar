import type { CityGuide } from "./types";

export const delhi: CityGuide = {
  city: "delhi",
  trails: [
    {
      id: "old-delhi-food", kind: "food", title: "Old Delhi food walk", when: "Start around 10 am",
      blurb: "Parathas, jalebis, Mughlai curries and kulfi in the lanes around Chandni Chowk and Jama Masjid.",
      stops: [
        { place: "paranthe-wale", note: "Stuffed parathas fried in ghee, in the lane named after them." },
        { place: "jalebi-wala", note: "Fat desi ghee jalebis at Dariba corner." },
        { place: "jama-masjid-delhi", note: "Climb the steps of India's largest mosque." },
        { place: "karims", note: "Mutton korma and khamiri roti." },
        { place: "kuremal-kulfi", note: "Stuffed fruit kulfi to finish." },
      ],
    },
    {
      id: "nizamuddin", kind: "heritage", title: "Tombs and gardens", when: "Start at 9 am",
      blurb: "Mughal and Lodi Delhi: Humayun's garden tomb, the Sufi shrine of Nizamuddin and the old tombs in Lodhi Garden.",
      stops: [
        { place: "humayun-tomb", note: "The garden tomb that led to the Taj." },
        { name: "Nizamuddin Dargah", ll: [28.5912, 77.242], note: "Sufi shrine. Qawwali on Thursday evenings." },
        { place: "lodhi-garden", note: "15th-century tombs among lawns. Take an auto." },
      ],
    },
    {
      id: "new-delhi-evening", kind: "sunset", title: "Evening in New Delhi", when: "Start around 4 pm",
      blurb: "A stepwell in the middle of the city, the calm sarovar at Bangla Sahib, then India Gate as it lights up.",
      stops: [
        { place: "agrasen-baoli", note: "The 14th-century stepwell hidden off Connaught Place." },
        { place: "bangla-sahib", note: "Walk around the sarovar as the evening prayers start." },
        { place: "india-gate", note: "Lit up after sunset, with ice-cream carts all around. Go by auto." },
      ],
    },
  ],
  dishes: [
    { id: "paratha", name: "Stuffed paratha", blurb: "Deep-fried parathas stuffed with potato, cauliflower, paneer or even rabri, with chutneys.", price: "₹80 to ₹120", veg: true, when: "Morning to lunch", places: ["paranthe-wale"] },
    { id: "jalebi", name: "Jalebi", blurb: "Thick, crisp spirals fried in desi ghee and soaked in syrup.", price: "Sold by weight", veg: true, places: ["jalebi-wala"] },
    { id: "mutton-korma", name: "Mutton korma and nihari", blurb: "Slow-cooked Mughlai curries from the kitchens near Jama Masjid.", price: "₹300 to ₹500", veg: false, when: "Lunch or dinner", places: ["karims", "changezi"] },
    { id: "kulfi", name: "Kulfi", blurb: "Dense frozen milk dessert. Kuremal's stuffs it inside whole mangoes and oranges.", price: "₹80 to ₹150", veg: true, places: ["kuremal-kulfi", "gianis"] },
    { id: "chur-chur-naan", name: "Chur chur naan", blurb: "Crushed, butter-soaked naan with dal makhani and chole.", price: "Price not checked", veg: true, places: ["kake-di-hatti"] },
    { id: "rabri-falooda", name: "Rabri falooda", blurb: "Vermicelli, kulfi and thick rabri in a glass.", price: "Price not checked", veg: true, places: ["gianis"] },
  ],
  night: {
    lit: ["india-gate", "akshardham", "bangla-sahib", "red-fort", "humayun-tomb"],
    late: ["karims", "changezi", "kake-di-hatti", "kuremal-kulfi"],
  },
};
