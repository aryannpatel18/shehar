import type { CityGuide } from "./types";

export const agra: CityGuide = {
  city: "agra",
  trails: [
    {
      id: "sadar-food", kind: "food", title: "Sadar Bazaar evening eats", when: "Start around 6 pm",
      blurb: "Agra's evening market street: chaat, rolls and a box of petha to take home.",
      stops: [
        { place: "sadar-chaat-gali", note: "Dahi bhalla and aloo tikki in the chaat lane." },
        { place: "mama-franky", note: "Chicken rolls from the grill." },
        { place: "panchhi-petha", note: "Pick up petha and dalmoth for the road." },
      ],
    },
    {
      id: "mughal-agra", kind: "heritage", title: "Taj to the fort", when: "Start at sunrise",
      blurb: "The Taj Mahal in the first light, then the red sandstone fort along the river and the old Jama Masjid.",
      stops: [
        { place: "taj-mahal", note: "Be at the gate before sunrise for soft light and small crowds." },
        { place: "agra-fort", note: "Take an auto along the river. See the view of the Taj from Musamman Burj." },
        { place: "jama-masjid-agra", note: "Shah Jahan's mosque, just across from the fort." },
      ],
    },
    {
      id: "riverside-sunset", kind: "sunset", title: "Across the river at sunset", when: "Start around 4 pm",
      blurb: "The quieter east bank: the 'Baby Taj' in marble inlay, then the Taj glowing across the Yamuna from Mehtab Bagh.",
      stops: [
        { place: "itimad-ud-daulah", note: "The delicate marble tomb that inspired the Taj." },
        { place: "mehtab-bagh", note: "Sunset view of the Taj from the moonlight garden." },
      ],
    },
  ],
  dishes: [
    { id: "petha", name: "Petha", blurb: "Translucent candy made from ash gourd. Agra's famous sweet, in dozens of flavours.", price: "₹10 a piece, or by the kilo", veg: true, places: ["panchhi-petha"] },
    { id: "bedai", name: "Bedai and jalebi", blurb: "Crisp lentil-stuffed puri with spicy potato curry, followed by hot jalebi. Agra's breakfast.", price: "₹40 to ₹80", veg: true, when: "Morning", places: ["deviram"] },
    { id: "dahi-bhalla", name: "Dahi bhalla", blurb: "Soft lentil dumplings in sweet curd with chutneys and spice.", price: "₹30", veg: true, when: "Evening", places: ["sadar-chaat-gali"] },
    { id: "paratha", name: "Ghee paratha", blurb: "Layered paratha fried in ghee, with sabzi and pickle.", price: "₹20", veg: true, places: ["ram-babu-paranthe"] },
  ],
  night: {
    lit: ["taj-mahal", "mehtab-bagh"],
    late: ["mama-franky", "sadar-chaat-gali"],
  },
};
