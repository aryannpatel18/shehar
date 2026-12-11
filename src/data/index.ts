import type { City } from "./types";
import { vadodara } from "./cities/vadodara";
import { jaipur } from "./cities/jaipur";
import { mumbai } from "./cities/mumbai";

/** Add a city: create src/data/cities/<id>.ts and list it here. */
export const CITIES: City[] = [vadodara, jaipur, mumbai];

export const getCity = (id: string) => CITIES.find((c) => c.id === id);
export * from "./types";
