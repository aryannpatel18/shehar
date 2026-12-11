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
import { munnar } from "./munnar";
import { alappuzha } from "./alappuzha";
import { ooty } from "./ooty";
import { puducherry } from "./puducherry";
import { darjeeling } from "./darjeeling";
import { gangtok } from "./gangtok";
import { manali } from "./manali";
import { leh } from "./leh";
import { srinagar } from "./srinagar";
import { khajuraho } from "./khajuraho";
import { bodhGaya } from "./bodh-gaya";
import { mountAbu } from "./mount-abu";
import { jaisalmer } from "./jaisalmer";
import { jodhpur } from "./jodhpur";
import { pushkar } from "./pushkar";
import { mysuru } from "./mysuru";
import { hampi } from "./hampi";
import { kochi } from "./kochi";

/** Add a guide: create src/data/guides/<city id>.ts and list it here. Cities without one simply hide these sections. */
const GUIDES: CityGuide[] = [vadodara, jaipur, mumbai, agra, delhi, udaipur, varanasi, amritsar, goa, shimla, dharamshala, kolkata, hyderabad, rishikesh,
  munnar, alappuzha, ooty, puducherry, darjeeling, gangtok, manali, leh, srinagar, khajuraho, bodhGaya, mountAbu,
  jaisalmer, jodhpur, pushkar, mysuru, hampi, kochi];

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
