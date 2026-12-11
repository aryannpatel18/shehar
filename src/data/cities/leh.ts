import type { City } from "../types";

export const leh: City = {
  id: "leh",
  name: "Leh",
  state: "Ladakh",
  tagline: "Monasteries and moonscapes at 3,500 m",
  center: [77.579, 34.16],
  zoom: 13,
  bearing: 0,
  accent: "#4a7fc1",
  hills: true,
  places: [
    { id: "leh-palace", kind: "sight", label: "Palace", priority: 5, wiki: "Leh Palace", name: "Leh Palace", area: "Above the old town", ll: [34.1655, 77.585], price: "₹25 Indians, ₹500 foreign visitors", cost: 25, verified: true, source: "india-guide.in, 2026", hours: "8 am to 5 pm", closed: [], minutes: 60, tags: ["heritage"], model: { kind: "dzong", size: 75, color: "#a68863", clear: 60 }, description: "Nine-storey 17th-century palace on the hill, like a small Potala." },
    { id: "shanti-stupa", kind: "sight", label: "Stupa", priority: 5, name: "Shanti Stupa", area: "Changspa", ll: [34.17362, 77.575], price: "Free", cost: 0, verified: true, source: "india-guide.in, 2026", hours: "Open daily", closed: [], minutes: 45, tags: ["spiritual", "heritage"], evening: true, model: { kind: "dome", size: 40, color: "#f4f1ea" }, description: "White hilltop stupa for sunset over Leh and the Stok range." },
    { id: "leh-market", kind: "sight", label: "Market", priority: 3, name: "Leh Main Bazaar", area: "Town centre", ll: [34.164, 77.586], price: "Free", cost: 0, verified: false, hours: "Daytime to evening", closed: [], minutes: 60, tags: ["heritage"], evening: true, description: "Pedestrianised bazaar of apricot sellers, pashmina and Tibetan jewellery." },
    { id: "namgyal-tsemo", kind: "sight", priority: 3, name: "Namgyal Tsemo Gompa", area: "Above Leh Palace", ll: [34.16727, 77.59049], price: "Ticket price not verified", cost: null, verified: false, hours: "Timings not verified", closed: [], minutes: 60, tags: ["spiritual", "heritage"], model: { kind: "temple", size: 30, color: "#b8584a" }, description: "Hilltop monastery and fort ruins with prayer flags over the town." },
    { id: "hall-of-fame", kind: "sight", label: "War museum", priority: 3, name: "Hall of Fame", area: "Airport road", ll: [34.13922, 77.5412], price: "Ticket price not verified", cost: null, verified: false, hours: "Timings not verified", closed: [], minutes: 60, tags: ["museums"], model: { kind: "museum", size: 40, color: "#8a8a6a" }, description: "Army museum of the Kargil war and Siachen." },
    { id: "thiksey", kind: "sight", priority: 5, wiki: "Thiksey Monastery", name: "Thiksey Monastery", area: "Thiksey", ll: [34.056, 77.667], price: "₹30 Indians, ₹500 foreign visitors", cost: 30, verified: true, source: "india-guide.in, 2026", hours: "7 am to 7 pm", closed: [], minutes: 90, tags: ["spiritual", "heritage"], dayTrip: { label: "19 km SE" }, model: { kind: "temple", size: 120, color: "#e8e1d0" }, description: "Hill monastery that climbs a ridge in tiers. Go for the morning prayers." },
    { id: "hemis", kind: "sight", priority: 4, wiki: "Hemis Monastery", name: "Hemis Monastery", area: "Hemis", ll: [33.912, 77.703], price: "₹50 Indians, ₹600 foreign visitors", cost: 50, verified: true, source: "india-guide.in, 2026", hours: "9 am to 5 pm", closed: [], minutes: 120, tags: ["spiritual", "heritage"], dayTrip: { label: "45 km SE" }, model: { kind: "temple", size: 80, color: "#d9cdb4" }, description: "Ladakh's richest monastery, home of the summer Hemis festival." },
    { id: "magnetic-hill", kind: "sight", label: "Viewpoint", priority: 3, name: "Magnetic Hill", area: "Srinagar–Leh highway", ll: [34.17638, 77.35505], price: "Free", cost: 0, verified: true, source: "india-guide.in, 2026", hours: "Open daily", closed: [], minutes: 30, tags: ["nature"], dayTrip: { label: "30 km W" }, description: "Stretch of road where cars seem to roll uphill." },
    { id: "pangong", kind: "sight", label: "Mountain lake", priority: 5, wiki: "Pangong Tso", skipPhotos: ["ISS054", "Ladakh-Garhwal", "chushul"], name: "Pangong Tso", area: "Spangmik", ll: [33.927, 78.441], price: "Free; inner line permit needed", cost: 0, verified: true, source: "india-guide.in, 2026", hours: "Open daily", closed: [], minutes: 480, tags: ["nature"], dayTrip: { label: "160 km E" }, description: "Blue lake 134 km long, stretching into Tibet. A long day or overnight trip." },
    { id: "tibetan-kitchen", kind: "food", priority: 4, name: "Tibetan Kitchen", area: "Fort Road", ll: [34.16384, 77.58132], price: "Price not verified", cost: 600, verified: false, hours: "Lunch and dinner", closed: [], minutes: 50, meals: ["l"], tags: ["food"], description: "Long-running Tibetan restaurant for gyakok hotpot and momos." },
    { id: "gesmo", kind: "food", style: "cafe", priority: 4, name: "Gesmo", area: "Fort Road", ll: [34.165, 77.585], price: "Price not verified", cost: 400, verified: false, hours: "Morning to evening", closed: [], minutes: 40, meals: ["b", "s"], tags: ["food"], description: "Bakery cafe for apricot cake and yak cheese pizza." },
    { id: "alchi-kitchen", kind: "food", priority: 4, name: "Alchi Kitchen", area: "Main Bazaar", ll: [34.1655, 77.586], price: "Price not verified", cost: 500, verified: false, hours: "Lunch and dinner", closed: [], minutes: 50, meals: ["l"], tags: ["food"], description: "Ladakhi dishes such as skyu and chutagi, cooked in an open kitchen." },
  ],
};
