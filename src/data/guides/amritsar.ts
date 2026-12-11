import type { CityGuide } from "./types";

export const amritsar: CityGuide = {
  city: "amritsar",
  trails: [
    {
      id: "kulcha-trail", kind: "food", title: "Kulcha and dal trail", when: "Start around 9 am",
      blurb: "Buttery Amritsari kulcha, saag, lassi and the legendary dal at the dhabas around the Golden Temple.",
      stops: [
        { place: "kulwant-kulche", note: "Crisp stuffed kulcha with chole." },
        { place: "bharawan-da-dhaba", note: "Sarson da saag and a tall lassi." },
        { place: "kesar-da-dhaba", note: "Dal makhani and phirni in a clay bowl." },
      ],
    },
    {
      id: "old-city-heritage", kind: "heritage", title: "Golden Temple and Heritage Street", when: "Start at 8 am",
      blurb: "The Golden Temple, the memorial at Jallianwala Bagh and the Partition Museum, all within a short walk.",
      stops: [
        { place: "golden-temple", note: "Cover your head and walk the marble parikrama. Eat at the langar." },
        { place: "jallianwala-bagh", note: "The 1919 massacre site. Bullet marks are still in the walls." },
        { place: "partition-museum", note: "Moving stories of 1947 in the old Town Hall." },
      ],
    },
    {
      id: "border-and-temple", kind: "sunset", title: "Border ceremony and the temple at night", when: "Leave by 2 pm",
      blurb: "The flag-lowering ceremony at the Attari-Wagah border, then back to the Golden Temple glowing on its pool.",
      stops: [
        { place: "wagah", note: "Arrive early for a seat. About an hour each way by cab." },
        { place: "golden-temple", note: "The temple lit up at night, and the palki ceremony late in the evening." },
      ],
    },
  ],
  dishes: [
    { id: "kulcha", name: "Amritsari kulcha", blurb: "Flaky stuffed bread baked in a tandoor and finished with butter, with chole on the side.", price: "₹80 to ₹120", veg: true, when: "Morning", places: ["kulwant-kulche", "bharawan-da-dhaba"] },
    { id: "dal-makhani", name: "Dal makhani", blurb: "Black lentils slow-cooked overnight with butter and cream.", price: "Price not checked", veg: true, when: "Lunch or dinner", places: ["kesar-da-dhaba"] },
    { id: "lassi", name: "Punjabi lassi", blurb: "A tall steel glass of thick lassi with a slab of malai on top.", price: "₹60 to ₹100", veg: true, places: ["bharawan-da-dhaba", "kanha-sweets"] },
    { id: "puri-chole", name: "Puri chole", blurb: "Puffed puris with spicy chole and halwa, a classic breakfast.", price: "Price not checked", veg: true, when: "Morning", places: ["kanha-sweets"] },
    { id: "tandoori-chicken", name: "Tandoori chicken", blurb: "Charred chicken from the tandoor, best in the evening.", price: "Price not checked", veg: false, when: "Evening", places: ["beera-chicken"] },
    { id: "phirni", name: "Phirni", blurb: "Chilled ground-rice pudding set in a clay bowl.", price: "Price not checked", veg: true, places: ["kesar-da-dhaba"] },
  ],
  night: {
    lit: ["golden-temple", "gobindgarh", "durgiana"],
    late: ["beera-chicken", "giani-tea"],
  },
};
