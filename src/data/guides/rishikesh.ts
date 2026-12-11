import type { CityGuide } from "./types";

export const rishikesh: CityGuide = {
  city: "rishikesh",
  trails: [
    {
      id: "tapovan-cafes", kind: "food", title: "Tapovan cafe hop", when: "Start around 9 am",
      blurb: "Long breakfasts with river views in the cafe village above Laxman Jhula. All vegetarian, as is all of Rishikesh.",
      stops: [
        { place: "ramana-organic", note: "Organic breakfast in a garden." },
        { place: "beatles-cafe", note: "Coffee and Beatles songs on a rooftop." },
        { place: "little-buddha", note: "Treehouse-style cafe over the river." },
        { place: "ganga-beach-cafe", note: "Lunch looking down at the rafts." },
      ],
    },
    {
      id: "two-bridges", kind: "heritage", title: "Between the two bridges", when: "Start at 8 am",
      blurb: "The many-storeyed temple at Laxman Jhula, the riverside path to Ram Jhula, and the jungle ashram where the Beatles stayed in 1968.",
      stops: [
        { place: "tera-manzil", note: "Thirteen storeys of shrines with views from the top." },
        { place: "laxman-jhula", note: "The old suspension bridge. Check locally whether it's open to walkers." },
        { place: "ram-jhula", by: "walk", note: "Walk the Swarg Ashram side of the river, about 2 km." },
        { place: "beatles-ashram", note: "Ruined meditation huts covered in murals." },
      ],
    },
    {
      id: "ganga-aarti", kind: "sunset", title: "Ganga aarti evening", when: "Start around 4:30 pm",
      blurb: "Honey-ginger tea, then the singing and fire of the evening aarti on the river steps, and dinner at a Rishikesh classic.",
      stops: [
        { place: "honey-hut", note: "Honey-ginger-lemon tea." },
        { place: "parmarth-niketan", note: "The sunset aarti with chanting and lamps on the water." },
        { place: "chotiwala", note: "Thali dinner at the famous old restaurant." },
      ],
    },
  ],
  dishes: [
    { id: "thali", name: "Vegetarian thali", blurb: "Dal, sabzi, rice and rotis, refilled until you stop them.", price: "₹200 to ₹350", veg: true, when: "Lunch or dinner", places: ["chotiwala"] },
    { id: "cafe-breakfast", name: "Cafe breakfast with a view", blurb: "Pancakes, muesli bowls and shakshuka in cafes built for long mornings by the river.", price: "₹200 to ₹400", veg: true, when: "Morning", places: ["little-buddha", "beatles-cafe", "ramana-organic", "ganga-view-cafe"] },
    { id: "honey-ginger", name: "Honey-ginger-lemon tea", blurb: "The drink of Rishikesh, good after yoga or rafting.", price: "₹60 to ₹120", veg: true, places: ["honey-hut"] },
    { id: "bakery", name: "German bakery cakes", blurb: "Apple pie, brownies and brown bread from the riverside bakeries.", price: "₹100 to ₹200", veg: true, places: ["german-bakery", "the-pyramid"] },
  ],
  night: {
    lit: ["laxman-jhula", "ram-jhula", "triveni-ghat", "parmarth-niketan"],
    late: ["chotiwala"],
  },
  areas: [
    { id: "tapovan", name: "Tapovan and Laxman Jhula", ll: [30.126, 78.328], best: "Morning", vibe: "Cafes, yoga schools and guesthouses stacked above the river.", places: ["laxman-jhula", "tera-manzil", "little-buddha", "ramana-organic", "beatles-cafe", "ganga-beach-cafe", "german-bakery", "the-pyramid"] },
    { id: "swarg-ashram", name: "Swarg Ashram and Ram Jhula", ll: [30.119, 78.314], best: "Sunset", vibe: "The ashram side of the river: temples, the evening aarti and the Beatles Ashram in the forest.", places: ["ram-jhula", "parmarth-niketan", "beatles-ashram", "chotiwala", "honey-hut", "ganga-view-cafe"] },
    { id: "town", name: "Triveni Ghat and the old town", ll: [30.104, 78.299], best: "Evening", vibe: "Rishikesh town proper, with the busy main ghat and its own aarti.", places: ["triveni-ghat", "bharat-mandir"] },
  ],
  climate: {
    hi: [20, 23, 28, 34, 37, 36, 32, 31, 31, 30, 26, 22], lo: [7, 9, 13, 18, 22, 24, 24, 24, 22, 17, 12, 8], rain: [45, 50, 40, 20, 40, 180, 500, 480, 250, 50, 8, 15],
    best: [1, 2, 9, 10], avoid: [6, 7], note: "February to April and October to November are best, and rafting runs then. July and August are very wet and rafting stops.",
  },
  festivals: [
    { name: "International Yoga Festival", months: [2], when: "Early March", blurb: "A week of classes and talks, centred on Parmarth Niketan." },
    { name: "Ganga Dussehra", months: [4, 5], when: "May or June", blurb: "Pilgrims bathe in the Ganga to celebrate the river's descent to earth." },
    { name: "Kanwar Yatra", months: [6, 7], when: "July or August", blurb: "Huge crowds of Shiva pilgrims; roads and ghats are packed." },
    { name: "Diwali", months: [9, 10], when: "Oct or Nov", blurb: "Lamps floated on the river at the aartis." },
  ],
  getting: {
    arrive: [
      { from: "Dehradun Airport (Jolly Grant)", distance: "About 20 km", options: [{ how: "Cab", fare: "₹800 to ₹1,300", time: "35 to 50 min" }] },
      { from: "Haridwar station", distance: "About 25 km", options: [{ how: "Cab", fare: "₹800 to ₹1,300", time: "45 to 60 min" }, { how: "Bus or shared auto", fare: "₹40 to ₹100", time: "About 1 h" }] },
      { from: "Yog Nagari Rishikesh station", distance: "About 6 km from Ram Jhula", options: [{ how: "Auto", fare: "₹150 to ₹250", time: "15 to 25 min" }] },
    ],
    local: [
      { mode: "Shared auto (vikram)", fare: "₹20 to ₹50", note: "Runs between town, Ram Jhula and Laxman Jhula." },
      { mode: "On foot", fare: "Free", note: "Both banks are best explored on foot." },
      { mode: "Taxi", fare: "₹300 to ₹800", note: "For Neelkanth, Kunjapuri and the rafting points." },
    ],
    tips: ["Rishikesh is vegetarian and alcohol-free by law.", "Book rafting with licensed operators; trips start upstream at Shivpuri."],
  },
  costs: { stay: [500, 2500, 10000], food: [300, 800, 2200], transport: [150, 500, 1500] },
  gems: ["kunjapuri", "bharat-mandir", "honey-hut", "beatles-ashram"],
  photo: ["laxman-jhula", "ram-jhula", "beatles-ashram", "triveni-ghat", "kunjapuri"],
};
