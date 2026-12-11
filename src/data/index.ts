import type { City } from "./types";
import { vadodara } from "./cities/vadodara";
import { jaipur } from "./cities/jaipur";
import { mumbai } from "./cities/mumbai";
import { agra } from "./cities/agra";
import { delhi } from "./cities/delhi";
import { udaipur } from "./cities/udaipur";
import { varanasi } from "./cities/varanasi";
import { amritsar } from "./cities/amritsar";
import { goa } from "./cities/goa";
import { shimla } from "./cities/shimla";
import { dharamshala } from "./cities/dharamshala";

/** Add a city: create src/data/cities/<id>.ts and list it here. */
export const CITIES: City[] = [vadodara, jaipur, mumbai, agra, delhi, udaipur, varanasi, amritsar, goa, shimla, dharamshala];

export const getCity = (id: string) => CITIES.find((c) => c.id === id);
export * from "./types";
