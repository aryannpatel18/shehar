import type { CityGuide } from "./types";
import { vadodara } from "./vadodara";
import { jaipur } from "./jaipur";
import { mumbai } from "./mumbai";
import { agra } from "./agra";
import { delhi } from "./delhi";
import { udaipur } from "./udaipur";
import { varanasi } from "./varanasi";
import { amritsar } from "./amritsar";

/** Add a guide: create src/data/guides/<city id>.ts and list it here. Cities without one simply hide these sections. */
const GUIDES: CityGuide[] = [vadodara, jaipur, mumbai, agra, delhi, udaipur, varanasi, amritsar];

export const getGuide = (cityId: string) => GUIDES.find((g) => g.city === cityId);
export * from "./types";
