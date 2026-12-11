import type { CityGuide } from "./types";

export const mumbai: CityGuide = {
  city: "mumbai",
  trails: [
    {
      id: "irani-cafes", kind: "food", title: "Irani cafe trail", when: "Start around 9 am",
      blurb: "Bun maska, berry pulao and raspberry soda in the old Parsi and Irani cafes of Fort and Ballard Estate.",
      stops: [
        { place: "kyani", note: "Irani chai and bun maska in a cafe from 1904." },
        { place: "yazdani", note: "Brun maska and apple pie from the wood-fired bakery." },
        { place: "britannia", note: "Berry pulao for lunch. Closes in the afternoon." },
        { place: "cafe-military", note: "Kheema and raspberry soda to finish." },
      ],
    },
    {
      id: "fort-heritage", kind: "heritage", title: "Fort and Kala Ghoda walk", when: "Start at 10 am",
      blurb: "Victorian Gothic Bombay on foot, from the great railway terminus to the Gateway on the harbour.",
      stops: [
        { place: "csmt", note: "Look up at the domes and carved stone of the terminus." },
        { name: "Flora Fountain (Hutatma Chowk)", ll: [18.9322, 72.8317], note: "The old heart of the Fort district." },
        { name: "Kala Ghoda", ll: [18.9285, 72.8318], note: "Art galleries, cafes and the Kala Ghoda street art." },
        { place: "csmvs", note: "The city museum, in a domed Indo-Saracenic building." },
        { place: "gateway-of-india", note: "End at the harbour, with the Taj hotel beside it." },
      ],
    },
    {
      id: "queens-necklace", kind: "sunset", title: "Marine Drive at sunset", when: "Start around 5 pm",
      blurb: "Tea at a Parsi cafe, then the long sea-front walk to Chowpatty as the street lights turn the bay into the Queen's Necklace.",
      stops: [
        { place: "sassanian", note: "Mawa cake and chai to start." },
        { place: "marine-drive", note: "Sit on the sea wall for sunset." },
        { place: "chowpatty-bhel", note: "Bhel puri and kulfi on the beach." },
      ],
    },
  ],
  dishes: [
    { id: "vada-pav", name: "Vada pav", blurb: "A spiced potato fritter in a soft bun with dry garlic chutney. Mumbai's everyday meal.", price: "₹20 to ₹30", veg: true, when: "Any time", places: ["ashok-vada-pav", "aram-cst"] },
    { id: "pav-bhaji", name: "Pav bhaji", blurb: "Mashed vegetable curry cooked on a huge tawa with a lot of butter, with toasted pav.", price: "₹150 to ₹250", veg: true, when: "Evening", places: ["sardar-pav-bhaji", "chowpatty-bhel", "elco"] },
    { id: "bhel-puri", name: "Bhel puri", blurb: "Puffed rice, sev, onion and chutneys tossed together. Eat it on the beach at Chowpatty or Juhu.", price: "₹50 to ₹100", veg: true, when: "Evening", places: ["chowpatty-bhel", "elco"] },
    { id: "bun-maska", name: "Bun maska and Irani chai", blurb: "A soft bun thick with butter, dipped in sweet milky chai. The Irani cafe classic.", price: "₹30 to ₹60", veg: true, when: "Morning", places: ["kyani", "b-merwan", "yazdani", "sassanian"] },
    { id: "berry-pulao", name: "Berry pulao", blurb: "Spiced rice with chicken or mutton, topped with sour Iranian barberries.", price: "Price not checked", veg: false, when: "Lunch", places: ["britannia"] },
    { id: "seekh-kebab", name: "Seekh kebab and baida roti", blurb: "Smoky kebabs and egg-wrapped meat rotis from the Colaba grill that feeds the late crowd.", price: "₹150 to ₹300", veg: false, when: "Late night", places: ["bademiya"] },
  ],
  night: {
    lit: ["gateway-of-india", "csmt", "marine-drive", "haji-ali"],
    late: ["bademiya", "sardar-pav-bhaji", "chowpatty-bhel", "elco"],
    spots: [
      { id: "mohammed-ali-road", name: "Mohammed Ali Road", ll: [18.9548, 72.834], note: "Night food street around Minara Masjid, busiest in the month of Ramzan: malpua, kebabs and phirni until very late." },
    ],
  },
};
