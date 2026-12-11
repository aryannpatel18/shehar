import type { City } from "../types";

export const mountAbu: City = {
  id: "mount-abu",
  name: "Mount Abu",
  state: "Rajasthan",
  tagline: "Rajasthan's only hill station, with marble Jain temples",
  center: [72.712, 24.596],
  zoom: 13.6,
  bearing: 0,
  accent: "#5a8f4a",
  hills: true,
  places: [
    { id: "dilwara", kind: "sight", priority: 5, wiki: "Dilwara Temples", name: "Dilwara Jain Temples", area: "Dilwara", ll: [24.609, 72.723], price: "Free", cost: 0, verified: true, source: "india-guide.in, 2026", hours: "Noon to 5 pm", closed: [], minutes: 75, tags: ["spiritual", "heritage"], model: { kind: "temple", size: 60, color: "#f2ede2" }, description: "Plain outside, astonishing marble carving inside. No phones allowed." },
    { id: "nakki-lake", kind: "sight", label: "Lake", priority: 5, wiki: "Nakki Lake", name: "Nakki Lake", area: "Town centre", ll: [24.59614, 72.70307], price: "Free", cost: 0, verified: true, source: "india-guide.in, 2026", hours: "Open 24 hours", closed: [], minutes: 60, tags: ["nature"], evening: true, description: "Boating lake ringed by hills and Toad Rock." },
    { id: "sunset-point-abu", kind: "sight", label: "Viewpoint", priority: 4, name: "Sunset Point", area: "West of town", ll: [24.58535, 72.69498], price: "Free", cost: 0, verified: true, source: "india-guide.in, 2026", hours: "Open until sunset", closed: [], minutes: 45, tags: ["nature"], evening: true, description: "Crowded clifftop for the sun dropping over the plains." },
    { id: "toad-rock", kind: "sight", label: "Viewpoint", priority: 3, name: "Toad Rock", area: "Above Nakki Lake", ll: [24.59286, 72.70311], price: "Free", cost: 0, verified: false, hours: "Daytime", closed: [], minutes: 40, tags: ["nature"], description: "Boulder shaped like a toad about to jump into the lake." },
    { id: "trevors-tank", kind: "sight", label: "Nature reserve", priority: 2, name: "Trevor's Tank", area: "Delwara road", ll: [24.62012, 72.72534], price: "₹30 Indians, ₹300 foreign visitors", cost: 30, verified: true, source: "india-guide.in, 2026", hours: "9 am to 5 pm", closed: [], minutes: 60, tags: ["nature"], description: "Forest pond for spotting crocodiles and birds." },
    { id: "guru-shikhar", kind: "sight", label: "Peak", priority: 4, wiki: "Guru Shikhar", skipPhotos: ["Panditji"], name: "Guru Shikhar", area: "Guru Shikhar", ll: [24.649, 72.779], price: "Free", cost: 0, verified: true, source: "india-guide.in, 2026", hours: "8 am to 6 pm", closed: [], minutes: 120, tags: ["nature", "spiritual"], dayTrip: { label: "15 km NE" }, description: "Highest point of the Aravallis, with a small temple on top." },
    { id: "achalgarh", kind: "sight", label: "Fort", priority: 3, wiki: "Achalgarh", name: "Achalgarh Fort", area: "Achalgarh", ll: [24.61647, 72.76575], price: "Free", cost: 0, verified: true, source: "india-guide.in, 2026", hours: "6 am to 6 pm", closed: [], minutes: 90, tags: ["heritage"], dayTrip: { label: "11 km NE" }, model: { kind: "fort", size: 80, color: "#9a8a6e" }, description: "Hilltop fort ruins above the Achaleshwar temple." },
    { id: "arbuda", kind: "food", priority: 3, name: "Arbuda Restaurant", area: "Near Nakki Lake", ll: [24.593, 72.707], price: "Price not verified", cost: 300, verified: false, hours: "Breakfast to dinner", closed: [], minutes: 45, meals: ["b", "l"], tags: ["food"], description: "Gujarati and Punjabi food in a busy veg restaurant." },
    { id: "chacha-cafe", kind: "food", style: "cafe", priority: 3, name: "Chacha Cafe", area: "Nakki Lake road", ll: [24.59112, 72.71055], price: "Price not verified", cost: 400, verified: false, hours: "Breakfast to night", closed: [], minutes: 40, meals: ["l", "s"], tags: ["food"], description: "Pizzas, shakes and Indian food near the lake." },
    { id: "peace-park", kind: "sight", label: "Garden", priority: 2, name: "Peace Park", area: "Brahma Kumaris, Gurushikhar road", ll: [24.63162, 72.76171], price: "Free", cost: 0, verified: false, hours: "Timings not verified", closed: [], minutes: 45, tags: ["nature"], description: "Landscaped meditation garden in the hills." },
    { id: "honeymoon-point", kind: "sight", label: "Viewpoint", priority: 3, name: "Honeymoon Point", area: "North-west of Nakki Lake", ll: [24.59960, 72.69808], price: "Free", cost: 0, verified: true, source: "Public place, no entry ticket", hours: "Open until sunset", closed: [], minutes: 30, tags: ["nature"], evening: true, description: "Cliff viewpoint that rivals Sunset Point, with fewer people." },
    { id: "adhar-devi", kind: "sight", label: "Temple", priority: 3, name: "Arbuda Devi Temple", area: "Above town", ll: [24.60470, 72.71290], price: "Free", cost: 0, verified: true, source: "Public place, no entry ticket", hours: "Daylight hours", closed: [], minutes: 60, tags: ["spiritual", "heritage"], description: "Cave temple up 350 steps, with views over the town." },
    { id: "kanak-dining", kind: "food", priority: 3, name: "Kanak Dining Hall", area: "Near bus stand", ll: [24.58980, 72.71208], price: "Price not verified", cost: 250, verified: false, hours: "Lunch and dinner", closed: [], minutes: 45, meals: ["l", "s"], tags: ["food"], description: "Unlimited Gujarati and Rajasthani thali." },
    { id: "rabri-abu", kind: "food", style: "street", priority: 3, name: "Rabri stalls by Nakki Lake", area: "Nakki Lake", ll: [24.596, 72.704], price: "Price not verified", cost: 80, verified: false, hours: "Afternoon to night", closed: [], minutes: 15, meals: ["s"], tags: ["food"], evening: true, description: "Thick rabri and hot milk sold along the lakefront." },
  ],
};
