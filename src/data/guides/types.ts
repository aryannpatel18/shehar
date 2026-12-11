/**
 * City guides: trails, dishes, night life and travel extras for each city.
 * Kept apart from the place lists in src/data/cities so either can grow without touching the other.
 * Trail stops and dishes point at places by id; anything not in the place list carries its own name and position.
 */

/** A stop on a trail: an existing place (by id) or a spot with its own name and [lat, lng]. */
export interface TrailStop {
  place?: string;
  name?: string;
  ll?: [number, number];
  /** What to do or eat here. */
  note: string;
  /** How you get here from the previous stop, when the straight-line guess is wrong (a riverside walk, a hill road). */
  by?: "walk" | "ride";
}

export type TrailKind = "food" | "heritage" | "sunset";

export interface Trail {
  id: string;
  kind: TrailKind;
  title: string;
  /** One or two sentences: what the walk is like. */
  blurb: string;
  /** When to start, as text ("Start around 8 am"). */
  when: string;
  stops: TrailStop[];
}

export interface Dish {
  id: string;
  name: string;
  /** Local name or spelling, when different. */
  local?: string;
  /** What it is and why it matters here. */
  blurb: string;
  /** Typical price for a plate, as text. */
  price: string;
  veg: boolean;
  /** Best time of day to eat it. */
  when?: string;
  /** Places on the map that serve it, best first. */
  places: string[];
}

/** A spot that only shows on the night map, such as a night market. */
export interface NightSpot {
  id: string;
  name: string;
  ll: [number, number];
  note: string;
}

export interface NightGuide {
  /** Monuments that are floodlit or best seen after dark. */
  lit: string[];
  /** Food spots open late or best in the evening. */
  late: string[];
  /** Extra night spots that are not in the place list. */
  spots?: NightSpot[];
}

export interface CityGuide {
  city: string;
  trails: Trail[];
  dishes: Dish[];
  night: NightGuide;
}
