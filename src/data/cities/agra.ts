import type { City } from "../types";

const ASI = "tajmahal.gov.in, ASI rates";
const OT = "Outlook Traveller food guide";

export const agra: City = {
  id: "agra",
  name: "Agra",
  state: "Uttar Pradesh",
  tagline: "The Taj, two Mughal forts and the city's petha and bedai",
  center: [78.025, 27.181],
  zoom: 13.3,
  bearing: 20,
  accent: "#7a6fd0",
  places: [
    { id: "taj-mahal", kind: "sight", wiki: "Taj Mahal", name: "Taj Mahal", area: "Taj Ganj, on the Yamuna", ll: [27.1751, 78.0421], price: "₹50 Indians plus ₹200 for the main tomb; ₹1,100 foreign visitors", cost: 250, verified: true, source: ASI, hours: "Sunrise to sunset, closed Fridays", closed: [5], minutes: 150, priority: 5, tags: ["heritage"], model: { kind: "dome", size: 300, rotation: 0, color: "#f4f1ea" }, description: "Shah Jahan's white marble tomb for Mumtaz Mahal. Go at sunrise for soft light and thinner crowds." },
    { id: "agra-fort", kind: "sight", wiki: "Agra Fort", name: "Agra Fort", area: "2.5 km up the river from the Taj", ll: [27.1795, 78.0211], price: "₹50 Indians (₹40 Fridays), ₹650 foreign visitors", cost: 50, verified: true, source: ASI, hours: "Sunrise to sunset", closed: [], minutes: 120, priority: 5, tags: ["heritage"], model: { kind: "fort", size: 320, rotation: 30, color: "#b5523b" }, description: "Red sandstone Mughal fort-city. From the Musamman Burj, Shah Jahan watched the Taj in his last years." },
    { id: "itimad-ud-daulah", kind: "sight", wiki: "Tomb of I'timād-ud-Daulah", name: "Itimad-ud-Daulah (Baby Taj)", area: "East bank of the Yamuna", ll: [27.1929, 78.0311], price: "₹30 Indians, ₹310 foreign visitors", cost: 30, verified: true, source: ASI, hours: "Sunrise to sunset", closed: [], minutes: 45, priority: 4, tags: ["heritage"], model: { kind: "dome", size: 90, color: "#efe7d6" }, description: "A small marble tomb covered in stone inlay, built before the Taj and often called its draft." },
    { id: "mehtab-bagh", kind: "sight", wiki: "Mehtab Bagh", name: "Mehtab Bagh", area: "Across the river from the Taj", ll: [27.1802, 78.0425], price: "₹25 Indians, ₹300 foreign visitors", cost: 25, verified: true, source: ASI, hours: "Sunrise to sunset", closed: [], minutes: 40, priority: 4, tags: ["nature", "heritage"], evening: true, model: { kind: "tank", size: 70, color: "#cbb89a" }, description: "Moonlight garden facing the Taj from the far bank. The calmest sunset view of it." },
    { id: "akbar-tomb", kind: "sight", wiki: "Akbar's tomb", name: "Akbar's Tomb", area: "Sikandra, 10 km north-west", ll: [27.2203, 77.9506], price: "₹30 Indians, ₹310 foreign visitors", cost: 30, verified: true, source: ASI, hours: "Sunrise to sunset", closed: [], minutes: 60, priority: 3, tags: ["heritage"], model: { kind: "palace", size: 160, color: "#b5603f" }, description: "The emperor's red and white tomb in a huge garden where deer and peacocks roam." },
    { id: "jama-masjid-agra", kind: "sight", wiki: "Jama Masjid, Agra", name: "Jama Masjid", area: "Opposite Agra Fort station", ll: [27.1829, 78.0155], price: "Free", cost: 0, verified: false, hours: "Outside prayer times", closed: [], minutes: 30, priority: 3, tags: ["spiritual", "heritage"], model: { kind: "dome", size: 110, color: "#b8603f" }, description: "Shah Jahan's red sandstone mosque, built for his daughter Jahanara, beside the old market." },
    { id: "fatehpur-sikri", kind: "sight", wiki: "Fatehpur Sikri", name: "Fatehpur Sikri", area: "About 37 km west", ll: [27.0945, 77.6679], price: "₹50 Indians, ₹610 foreign visitors", cost: 50, verified: true, source: ASI, hours: "Sunrise to sunset", closed: [], minutes: 300, priority: 4, tags: ["heritage"], dayTrip: { label: "37 km W" }, model: { kind: "palace", size: 240, color: "#b5603f" }, description: "Akbar's abandoned red sandstone capital, with the giant Buland Darwaza gate. A half-day trip." },
    { id: "deviram", kind: "food", priority: 5, name: "Deviram Sweets", area: "Pratap Pura, MG Road", ll: [27.1652, 78.0062], price: "About ₹650 for two (meals); bedai breakfast much less", cost: 120, verified: true, source: "District, 2025", hours: "7:45 am to 9:45 pm", closed: [], minutes: 30, meals: ["b", "l", "s"], tags: ["food"], description: "Agra's breakfast: bedai with spicy aloo, then hot jalebi. Bedai is served in the morning." },
    { id: "panchhi-petha", kind: "food", priority: 5, name: "Panchhi Petha", area: "Sadar Bazaar", ll: [27.1603, 78.0091], price: "₹320 to ₹500 for two", cost: 200, verified: true, source: OT, hours: "Timings not verified", closed: [], minutes: 20, meals: ["s"], tags: ["food"], description: "The original petha shop. Try angoori, paan and chocolate petha, or take a box home." },
    { id: "mama-franky", kind: "food", priority: 4, name: "Mama Franky", area: "Sadar Bazaar", ll: [27.1606, 78.0076], price: "₹400 to ₹600 for two", cost: 250, verified: true, source: OT, hours: "Evenings to late", closed: [], minutes: 30, meals: ["l", "s"], tags: ["food"], description: "Late-night rolls and seekh kebabs. The double chicken roll is the order." },
    { id: "sadar-chaat-gali", kind: "food", priority: 4, name: "Chaat Gali", area: "Sadar Bazaar", ll: [27.1609, 78.0083], price: "About ₹150 for two", cost: 75, verified: true, source: OT, hours: "Evenings", closed: [], minutes: 30, meals: ["s"], tags: ["food"], description: "A lane of chaat stalls: dahi bhalla, gol gappe, chilla and pav bhaji." },
    { id: "ram-babu-paranthe", kind: "food", name: "Ram Babu Paranthe Wale", area: "Belanganj", ll: [27.1903, 78.0138], price: "Price not verified", cost: 120, verified: false, hours: "Timings not verified", closed: [], minutes: 30, meals: ["b", "l"], tags: ["food"], description: "Thick ghee parathas with chutneys and curries, served as a thali." },
  ],
};
