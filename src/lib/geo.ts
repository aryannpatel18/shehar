/** Great-circle distance in km between two [lat, lng] points. */
export function km(a: [number, number], b: [number, number]): number {
  const R = 6371, r = Math.PI / 180;
  const dLat = (b[0] - a[0]) * r, dLng = (b[1] - a[1]) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

/** Rough city travel time in minutes by auto or cab. */
export const travelMinutes = (a: [number, number], b: [number, number]) => Math.round(10 + km(a, b) * 4);
