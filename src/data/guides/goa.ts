import type { CityGuide } from "./types";

export const goa: CityGuide = {
  city: "goa",
  trails: [
    {
      id: "panjim-food", kind: "food", title: "Panjim lunch crawl", when: "Start around 11 am",
      blurb: "Goan home cooking in the capital: bhaji pao, a fish thali, Portuguese-era recipes in Fontainhas and a drink at a tiny old bar.",
      stops: [
        { place: "cafe-tato", note: "Bhaji pao and a cup of tea, a Panjim morning habit." },
        { place: "ritz-classic", note: "The famous fish thali. Expect a queue at lunch." },
        { place: "hospedaria-venite", note: "Old Goan dishes on a balcony in Fontainhas." },
        { place: "josephs-bar", note: "A hole-in-the-wall bar for an evening feni cocktail." },
      ],
    },
    {
      id: "old-goa", kind: "heritage", title: "Churches of Old Goa and Panjim", when: "Start at 9 am",
      blurb: "The great 16th-century churches of the old Portuguese capital, then the white church and painted lanes of Panjim.",
      stops: [
        { place: "se-cathedral", note: "One of the largest churches in Asia." },
        { place: "bom-jesus", note: "Holds the remains of St Francis Xavier." },
        { place: "panjim-church", note: "The bright white church above Panjim's main square. About 25 min by cab." },
        { place: "fontainhas", note: "Wander the Latin quarter's yellow, blue and green houses." },
      ],
    },
    {
      id: "north-forts-sunset", kind: "sunset", title: "Forts of the north coast", when: "Start around 3 pm",
      blurb: "Three Portuguese forts along the Mandovi and the sea, ending on Chapora's walls as the sun drops into the Arabian Sea.",
      stops: [
        { place: "reis-magos", note: "Small restored fort looking across the river to Panjim." },
        { place: "fort-aguada", note: "The lighthouse fort on the headland." },
        { place: "chapora-fort", note: "Sunset over Vagator beach from the old walls." },
      ],
    },
  ],
  dishes: [
    { id: "fish-thali", name: "Fish curry rice", blurb: "Goa's everyday meal: coconut fish curry, rice, fried fish and a sharp kokum drink.", price: "₹250 to ₹450", veg: false, when: "Lunch", places: ["ritz-classic", "kokni-kanteen", "vinayak", "martins-corner"] },
    { id: "ros-omelette", name: "Ros omelette", blurb: "An omelette drowned in spicy chicken or chickpea gravy, eaten with pao. A Panjim street-cart favourite.", price: "₹60 to ₹100", veg: false, when: "Evening", places: ["ros-omelette"] },
    { id: "bhaji-pao", name: "Bhaji pao", blurb: "Soft bread rolls with a mild potato or pea curry, a Goan breakfast.", price: "₹40 to ₹80", veg: true, when: "Morning", places: ["cafe-tato"] },
    { id: "xacuti", name: "Chicken xacuti", blurb: "A deep, roasted-coconut curry with poppy seeds and many spices.", price: "₹300 to ₹450", veg: false, places: ["hospedaria-venite", "kokni-kanteen", "bhatti-village"] },
    { id: "vindaloo", name: "Pork vindaloo", blurb: "Goan Catholic pork in a sour, garlicky chilli-vinegar sauce.", price: "₹350 to ₹500", veg: false, places: ["martins-corner", "bhatti-village"] },
    { id: "bebinca", name: "Bebinca", blurb: "A layered coconut and egg cake, baked one layer at a time. Most bakeries sell it, especially at Christmas.", price: "Sold by weight", veg: true, places: [] },
  ],
  night: {
    lit: ["panjim-church", "se-cathedral"],
    late: ["josephs-bar", "ros-omelette", "baga", "black-sheep-bistro"],
    spots: [{ id: "arpora-night-market", name: "Saturday Night Market, Arpora", ll: [15.5615, 73.7645], note: "Food stalls, music and shopping on Saturday nights, roughly November to April." }],
  },
  areas: [
    { id: "panjim", name: "Panjim and Fontainhas", ll: [15.497, 73.829], best: "Morning walks, long lunches", vibe: "Goa's small capital: Portuguese houses, old taverns and the best Goan home cooking.", places: ["fontainhas", "panjim-church", "ritz-classic", "kokni-kanteen", "hospedaria-venite", "cafe-tato", "josephs-bar", "black-sheep-bistro"] },
    { id: "old-goa", name: "Old Goa", ll: [15.502, 73.912], best: "Morning", vibe: "The grand churches of the old Portuguese capital, quiet and green.", places: ["bom-jesus", "se-cathedral"] },
    { id: "north-beaches", name: "Calangute to Anjuna", ll: [15.56, 73.75], best: "Afternoon into night", vibe: "The busy north coast: beach shacks, markets, clubs and Goa's liveliest nights.", places: ["calangute", "baga", "anjuna", "fort-aguada", "chapora-fort", "cafe-chocolatti"] },
    { id: "assagao", name: "Assagao and inland Anjuna", ll: [15.595, 73.775], best: "Brunch and dinner", vibe: "Leafy villages with old Portuguese villas and Goa's best new cafes and restaurants.", places: ["gunpowder", "vinayak", "mojigao", "baba-au-rhum", "artjuna", "babka"] },
  ],
  climate: {
    hi: [32, 32, 32, 33, 33, 30, 29, 29, 30, 32, 33, 33], lo: [20, 21, 23, 25, 27, 25, 24, 24, 24, 24, 22, 21], rain: [0, 0, 0, 5, 100, 850, 950, 550, 250, 120, 30, 10],
    best: [10, 11, 0, 1], avoid: [5, 6, 7], note: "November to February is beach season: dry, sunny and lively. The monsoon (June to September) is lush and quiet, but the sea is closed for swimming.",
  },
  festivals: [
    { name: "Christmas and New Year", months: [11], when: "Late December", blurb: "Midnight masses, lit-up churches and parties all along the coast. Book early." },
    { name: "Feast of St Francis Xavier", months: [11], when: "3 December", blurb: "Huge crowds of pilgrims at the Basilica of Bom Jesus." },
    { name: "Goa Carnival", months: [1, 2], when: "Feb or March, before Lent", blurb: "Floats, music and dancing through Panjim and other towns." },
    { name: "Shigmo", months: [2], when: "March", blurb: "The Hindu spring festival with folk dances and colourful parades." },
    { name: "Sao Joao", months: [5], when: "24 June", blurb: "A monsoon feast where young men leap into village wells and ponds." },
  ],
  getting: {
    arrive: [
      { from: "Mopa Airport (North Goa)", distance: "About 40 km from Panjim", options: [{ how: "Prepaid or app taxi", fare: "₹1,500 to ₹2,500", time: "50 to 70 min" }] },
      { from: "Dabolim Airport (South Goa)", distance: "About 28 km from Panjim", options: [{ how: "Prepaid taxi", fare: "₹900 to ₹1,500", time: "35 to 50 min" }] },
      { from: "Madgaon or Thivim station", distance: "Madgaon for the south, Thivim for the north", options: [{ how: "Taxi to the beaches", fare: "₹800 to ₹1,500", time: "30 to 60 min" }] },
    ],
    local: [
      { mode: "Rented scooter", fare: "₹300 to ₹600 a day", note: "How most visitors get around. Carry your licence and wear a helmet." },
      { mode: "Taxi or app cab", fare: "₹400 to ₹1,000 for most hops", note: "Taxis are pricey in Goa; agree fares first." },
      { mode: "Motorcycle taxi (pilot)", fare: "₹100 to ₹300", note: "Goa's own bike taxis, with yellow mudguards." },
      { mode: "Local bus", fare: "₹10 to ₹50", note: "Cheap and colourful, but slow and sparse at night." },
    ],
    tips: ["North and South Goa are far apart: pick a base near what you want to do.", "Old Goa's churches close for a break around midday."],
  },
  costs: { stay: [700, 3500, 14000], food: [450, 1400, 3800], transport: [400, 1000, 2500] },
  gems: ["butterfly-beach", "cola-beach", "kakolem", "galgibaga", "divar-island", "netravali-lake", "cabo-de-rama", "st-augustine", "reis-magos", "mangueshi"],
  photo: ["parra-road", "butterfly-beach", "fontainhas", "panjim-church", "chapora-fort", "dona-paula", "palolem", "bom-jesus"],
};
