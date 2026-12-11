import type { NextRequest } from "next/server";

/**
 * Photos of a restaurant or cafe from the official Google Places API (New).
 *
 * Needs GOOGLE_MAPS_API_KEY in the server environment (never exposed to the browser).
 * Without it this returns an empty list and the site falls back to Wikimedia photos.
 *
 * Google's rules followed here: only the place ID may be stored; photos and their
 * links are fetched fresh, and every photo is shown with its author's name and a
 * link to Google Maps. Costs: Text Search (IDs only) is free, Place Details with
 * only the photos field is the Essentials tier, and each image actually shown is one
 * "Place Details Photos" request, served lazily through ./media.
 */

const KEY = process.env.GOOGLE_MAPS_API_KEY;

export interface GooglePhoto {
  /** Resource name, passed to ./media to load the image. */
  name: string;
  width: number;
  height: number;
  author: string;
  authorUri?: string;
  mapsUri?: string;
}

type PlacePhoto = { name: string; widthPx: number; heightPx: number; googleMapsUri?: string; authorAttributions?: { displayName?: string; uri?: string }[] };

const json = (body: unknown, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "private, max-age=3600" } });

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  if (!KEY) return json({ photos: [], enabled: false });
  let id = sp.get("id");
  const q = sp.get("q")?.slice(0, 200);
  const lat = Number(sp.get("lat"));
  const lng = Number(sp.get("lng"));

  try {
    if (!id && q) {
      const r = await fetch("https://places.googleapis.com/v1/places:searchText", {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Goog-Api-Key": KEY, "X-Goog-FieldMask": "places.id" },
        body: JSON.stringify({
          textQuery: q,
          pageSize: 1,
          ...(Number.isFinite(lat) && Number.isFinite(lng) && lat && lng
            ? { locationBias: { circle: { center: { latitude: lat, longitude: lng }, radius: 1500 } } }
            : {}),
        }),
      });
      if (!r.ok) return json({ photos: [], error: `search ${r.status}` }, 502);
      id = ((await r.json()) as { places?: { id: string }[] }).places?.[0]?.id ?? null;
    }
    if (!id || !/^[\w-]{10,300}$/.test(id)) return json({ photos: [] });

    const r = await fetch(`https://places.googleapis.com/v1/places/${id}`, {
      headers: { "X-Goog-Api-Key": KEY, "X-Goog-FieldMask": "photos" },
    });
    if (!r.ok) return json({ photos: [], error: `details ${r.status}` }, 502);
    const d = (await r.json()) as { photos?: PlacePhoto[] };
    const photos: GooglePhoto[] = (d.photos ?? []).slice(0, 8).map((p) => ({
      name: p.name,
      width: p.widthPx,
      height: p.heightPx,
      author: p.authorAttributions?.[0]?.displayName ?? "Google Maps user",
      authorUri: p.authorAttributions?.[0]?.uri,
      mapsUri: p.googleMapsUri,
    }));
    return json({ id, photos, enabled: true });
  } catch {
    return json({ photos: [], error: "network" }, 502);
  }
}
