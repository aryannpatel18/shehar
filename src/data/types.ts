/** Kinds of 3D landmark model the map can draw. Each one is a low-poly "diorama" archetype. */
export type ModelKind =
  | "fort"
  | "palace"
  | "temple"
  | "dome"
  | "geodesic"
  | "gate"
  | "museum"
  | "station"
  | "facade"
  | "yantra"
  | "statue"
  | "tank"
  | "minar"
  | "lotus"
  | "shrine"
  | "tomb"
  | "charminar"
  | "tiers"
  | "durbar"
  | "dzong"
  | "bodhi";

export type Interest = "heritage" | "food" | "museums" | "nature" | "spiritual";

/** Which meals a food spot suits: b = breakfast, l = lunch, s = snack/evening */
export type Meal = "b" | "l" | "s";

export interface Landmark3D {
  kind: ModelKind;
  /** Rough footprint size in metres (longest side). */
  size: number;
  /** Rotation in degrees clockwise from north. */
  rotation?: number;
  /** Main colour of the model (hex). */
  color?: string;
  /** Radius in metres around the pin where OpenStreetMap buildings are hidden. Defaults to 0.6 x size + 10. */
  clear?: number;
}

export interface Place {
  id: string;
  kind: "food" | "sight";
  /** What the place is, shown on its card ("Mausoleum", "Beach"). Defaults to a label from the model kind. */
  label?: string;
  /** For food: a street stall or snack shop (default), or a sit-down cafe. */
  style?: "street" | "cafe";
  name: string;
  area: string;
  /** [lat, lng] in WGS84. */
  ll: [number, number];
  /** Human-readable price text. */
  price: string;
  /** Typical spend per person in INR, null if unknown. */
  cost: number | null;
  /** true when the price was seen in a published source. */
  verified: boolean;
  /** Where the price came from. */
  source?: string;
  hours: string;
  /** Weekdays closed, 0 = Sunday. */
  closed: number[];
  /** Typical visit length in minutes. */
  minutes: number;
  /** Planner priority, 1 to 5. */
  priority?: number;
  tags: Interest[];
  meals?: Meal[];
  /** Best visited in the evening. */
  evening?: boolean;
  /** Outside the city: shown as a day trip. */
  dayTrip?: { label: string };
  model?: Landmark3D;
  /** Camera when the place is opened, for spots a hill or tall buildings would hide (bearing in degrees, 0 = looking north). */
  view?: { bearing: number; pitch?: number };
  /** Override for the Google Maps destination text when name + area + city is ambiguous. */
  mapsQuery?: string;
  /** English Wikipedia article title, used to load photos from Wikimedia Commons. */
  wiki?: string;
  /** Parts of Commons file names to leave out of the gallery (other places, portraits, maps). */
  skipPhotos?: string[];
  menu?: { name: string; price: number | null; note?: string; photo?: string }[];
  menuSource?: { name: string; url?: string; checked: string };
  photoFiles?: string[];
  googlePlaceId?: string;
  description: string;
}

export interface City {
  id: string;
  name: string;
  state: string;
  tagline: string;
  /** [lng, lat] for the camera centre. */
  center: [number, number];
  zoom: number;
  bearing?: number;
  /** Load 3D terrain and hillshade (costs extra tile downloads). */
  hills?: boolean;
  /** Accent colour used on the city card. */
  accent: string;
  /** Parts of a spread-out destination (North Goa, South Goa). Each is a box [[south, west], [north, east]] in lat/lng; the map frames the places inside it. */
  zones?: { name: string; box: [[number, number], [number, number]] }[];
  places: Place[];
}
