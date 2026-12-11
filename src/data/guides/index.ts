import type { CityExtras, CityGuide } from "./types";
import * as extras from "./extras";
import { vadodara } from "./vadodara";
import { jaipur } from "./jaipur";
import { mumbai } from "./mumbai";
import { agra } from "./agra";
import { delhi } from "./delhi";
import { udaipur } from "./udaipur";
import { varanasi } from "./varanasi";
import { amritsar } from "./amritsar";
import { goa } from "./goa";
import { shimla } from "./shimla";
import { dharamshala } from "./dharamshala";
import { kolkata } from "./kolkata";
import { hyderabad } from "./hyderabad";
import { rishikesh } from "./rishikesh";

/** Add a guide: create src/data/guides/<city id>.ts and list it here. Cities without one simply hide these sections. */
const GUIDES: CityGuide[] = [vadodara, jaipur, mumbai, agra, delhi, udaipur, varanasi, amritsar, goa, shimla, dharamshala, kolkata, hyderabad, rishikesh];

/** A city's guide with its extras (areas, weather, transport, costs) merged in. */
const merged = new Map<string, CityGuide | undefined>();
export const getGuide = (cityId: string): CityGuide | undefined => {
  if (!merged.has(cityId)) {
    const g = GUIDES.find((x) => x.city === cityId);
    const x = (extras as Record<string, CityExtras>)[cityId];
    merged.set(cityId, g ? { ...g, ...x } : undefined);
  }
  return merged.get(cityId);
};
export * from "./types";
