# Shehar

A 3D "diorama" city explorer for Indian cities: famous street food with prices, sights with ticket prices, and a trip planner that draws your days on the map.

## Run it

```bash
npm install
npm run dev
# open http://localhost:3000
```

## How it works

| Part | Where | Notes |
| --- | --- | --- |
| Real map | `src/components/map/style.ts` | OpenFreeMap vector tiles (OpenStreetMap data, free, no key) painted in a warm paper-model palette, with 3D building extrusions and AWS terrain tiles for hills. |
| 3D landmarks | `src/components/map/landmarks.ts`, `landmarkLayer.ts` | three.js models drawn in a MapLibre custom layer at each place's real coordinates and terrain height. Archetypes: fort, palace, temple, dome, geodesic, gate, museum, station, facade, yantra, statue, tank. |
| Cities and places | `src/data/cities/*.ts` | One file per city. Each place has a `verified` flag and a `source` for its price. |
| Trip planner | `src/lib/planner.ts` | Picks sights by interest and priority, chains them by distance within a daily time budget, skips closed days and threads meals near the route. |
| Pages | `src/app` | `/` city picker, `/[city]` explorer. Each city page is statically generated for SEO. |

## Add a city

1. Create `src/data/cities/<id>.ts` exporting a `City` (copy `jaipur.ts`).
2. Give landmarks a `model` with a `kind`, a footprint `size` in metres and a `color`.
3. Add it to `CITIES` in `src/data/index.ts`.

Coordinates should come from OpenStreetMap (right-click → "Show address" on openstreetmap.org, or the place's Wikidata entry).

## Roadmap

- Hand-tuned models for signature landmarks (Laxmi Vilas, Amber, Hawa Mahal, Gateway) and glTF support for detailed models
- Places database (Supabase/Postgres) with an admin screen to edit prices and mark them verified
- User accounts: save trips, share a plan link, reviews and photos
- More cities: Delhi, Agra, Udaipur, Varanasi, Goa, Bengaluru, Hyderabad, Kolkata, Ahmedabad, Amritsar
- Monetization: featured pins for eateries, affiliate hotel and ticket links, premium planner (offline map, PDF)
- Time-of-day lighting (night map with lit landmarks) and seasonal events

Map data © OpenStreetMap contributors. Tiles: OpenFreeMap. Terrain: Mapzen / AWS Terrain Tiles.

## Food photos (optional Google Places key)

Food spots show Wikimedia Commons photos of the shop or its dishes. To show real photos of every restaurant from Google Maps instead, create a Google Maps Platform API key with **Places API (New)** enabled and put it in `.env.local` (never commit it):

```
GOOGLE_MAPS_API_KEY=your-key
```

The key stays on the server (`/api/place-photos`). Restrict it to Places API (New) in Google Cloud and set a daily quota. Google bills about $7 per 1,000 photos shown after the first 1,000 free each month; searches by place name and the photo list are in free tiers.
