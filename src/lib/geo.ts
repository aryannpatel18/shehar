/** Great-circle distance in km between two [lat, lng] points. */
export function km(a: [number, number], b: [number, number]): number {
  const R = 6371, r = Math.PI / 180;
  const dLat = (b[0] - a[0]) * r, dLng = (b[1] - a[1]) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

/** Stops closer than this (straight line, km) are walked rather than driven. */
export const WALK_KM = 0.8;

/** True when the hop between two points is short enough to walk. */
export const isWalk = (a: [number, number], b: [number, number]) => km(a, b) <= WALK_KM;

/**
 * Rough travel time in minutes. Short hops are on foot (about 4 km/h along winding lanes, 1.3x the straight line);
 * longer ones by auto or cab, with open roads beyond 8 km going faster than city streets.
 */
export const travelMinutes = (a: [number, number], b: [number, number]) => {
  const d = km(a, b);
  if (d <= WALK_KM) return Math.max(3, Math.round(((d * 1.3) / 4) * 60));
  return Math.round(10 + Math.min(d, 8) * 4 + Math.max(0, d - 8) * 2.2);
};
