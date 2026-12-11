import type { ExpressionSpecification, LayerSpecification, SourceSpecification, StyleSpecification } from "maplibre-gl";
import type { Place } from "@/data/types";

/**
 * "Diorama" map style on top of OpenFreeMap's free OpenMapTiles vector tiles (no API key).
 * Real geography (water, parks, roads, building footprints and heights), painted in a warm paper-model palette.
 */
export const PALETTE = {
  table: "#efe7d8",
  land: "#efe6d4",
  land2: "#e9dec8",
  park: "#cdd3b1",
  wood: "#b9c49c",
  water: "#a9c7cb",
  road: "#fdfaf3",
  roadCase: "#c9b797",
  rail: "#9a8b78",
  label: "#4d453a",
  bldLow: "#e6d8bf",
  bldHigh: "#d2bb95",
};

/**
 * Filter that drops OpenStreetMap buildings under each 3D landmark model,
 * so the model doesn't fight with the real footprint extrusion (z-fighting).
 */
function clearUnderLandmarks(places: Place[]): ExpressionSpecification | undefined {
  const parts = places
    .filter((p) => p.model && !p.dayTrip)
    .map((p) => [">", ["distance", { type: "Point", coordinates: [p.ll[1], p.ll[0]] }], p.model!.clear ?? p.model!.size * 0.6 + 10] as ExpressionSpecification);
  return parts.length ? (["all", ...parts] as ExpressionSpecification) : undefined;
}

const TERRARIUM = ["https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png"];
/** AWS Terrain Tiles (terrarium). Hillshade gets its own source: MapLibre warns when it shares one with 3D terrain. */
const DEM_SOURCES: Record<string, SourceSpecification> = {
  hillshade: { type: "raster-dem", tiles: TERRARIUM, encoding: "terrarium", tileSize: 256, maxzoom: 13 },
  dem: { type: "raster-dem", tiles: TERRARIUM, encoding: "terrarium", tileSize: 256, maxzoom: 13, attribution: "Terrain: Mapzen / AWS Terrain Tiles" },
};

export function dioramaStyle(places: Place[] = [], opts: { hills?: boolean } = {}): StyleSpecification {
  const P = PALETTE;
  const keep = clearUnderLandmarks(places);
  return {
    version: 8,
    glyphs: "https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf",
    sources: {
      omt: { type: "vector", url: "https://tiles.openfreemap.org/planet" },
      // Terrain tiles load only for cities with hills (Jaipur's Aravallis, for example)
      ...(opts.hills ? DEM_SOURCES : {}),
    },
    sky: {
      "sky-color": "#e6dccb",
      "horizon-color": "#efe6d4",
      "fog-color": "#ece3d2",
      "sky-horizon-blend": 0.6,
      "horizon-fog-blend": 0.6,
      "fog-ground-blend": 0.85,
      "atmosphere-blend": 0,
    },
    light: { anchor: "map", color: "#fff6e8", intensity: 0.35, position: [1.4, 210, 35] },
    layers: [
      { id: "bg", type: "background", paint: { "background-color": P.land } },
      { id: "landuse", type: "fill", source: "omt", "source-layer": "landuse", paint: { "fill-color": ["match", ["get", "class"], ["residential", "suburb", "neighbourhood"], P.land2, "#e6dac2"], "fill-opacity": 0.6 } },
      { id: "park", type: "fill", source: "omt", "source-layer": "park", paint: { "fill-color": P.park, "fill-outline-color": "#b8c098" } },
      { id: "landcover", type: "fill", source: "omt", "source-layer": "landcover", filter: ["in", ["get", "class"], ["literal", ["grass", "wood", "farmland", "scrub"]]], paint: { "fill-color": ["match", ["get", "class"], "wood", P.wood, P.park], "fill-opacity": 0.7 } },
      ...(opts.hills ? [{ id: "hillshade", type: "hillshade", source: "hillshade", paint: { "hillshade-shadow-color": "#8f7a5e", "hillshade-highlight-color": "#fbf5ea", "hillshade-exaggeration": 0.35 } } as LayerSpecification] : []),
      { id: "water", type: "fill", source: "omt", "source-layer": "water", paint: { "fill-color": P.water } },
      { id: "waterway", type: "line", source: "omt", "source-layer": "waterway", paint: { "line-color": P.water, "line-width": ["interpolate", ["linear"], ["zoom"], 10, 1, 15, 8] } },
      { id: "road-case", type: "line", source: "omt", "source-layer": "transportation", filter: ["in", ["get", "class"], ["literal", ["motorway", "trunk", "primary", "secondary", "tertiary", "minor"]]], layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": P.roadCase, "line-width": ["interpolate", ["exponential", 1.6], ["zoom"], 10, 1, 16, ["match", ["get", "class"], ["motorway", "trunk", "primary"], 18, ["secondary", "tertiary"], 13, 8]] } },
      { id: "road", type: "line", source: "omt", "source-layer": "transportation", filter: ["in", ["get", "class"], ["literal", ["motorway", "trunk", "primary", "secondary", "tertiary", "minor"]]], layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": P.road, "line-width": ["interpolate", ["exponential", 1.6], ["zoom"], 10, 0.5, 16, ["match", ["get", "class"], ["motorway", "trunk", "primary"], 14, ["secondary", "tertiary"], 10, 5]] } },
      { id: "rail", type: "line", source: "omt", "source-layer": "transportation", filter: ["==", ["get", "class"], "rail"], paint: { "line-color": P.rail, "line-width": 2, "line-dasharray": [3, 2] } },
      {
        id: "buildings", type: "fill-extrusion", source: "omt", "source-layer": "building", minzoom: 13,
        ...(keep ? { filter: keep } : {}),
        paint: {
          "fill-extrusion-color": ["interpolate", ["linear"], ["coalesce", ["get", "render_height"], 6], 0, P.bldLow, 30, P.bldHigh, 80, "#b99a6e"],
          "fill-extrusion-height": ["interpolate", ["linear"], ["zoom"], 13, 0, 14.5, ["*", 1.2, ["coalesce", ["get", "render_height"], 6]]],
          "fill-extrusion-base": ["coalesce", ["get", "render_min_height"], 0],
          "fill-extrusion-opacity": 0.95,
          "fill-extrusion-vertical-gradient": true,
        },
      },
      { id: "water-name", type: "symbol", source: "omt", "source-layer": "water_name", layout: { "text-field": ["get", "name:en"], "text-font": ["Noto Sans Italic"], "text-size": 13 }, paint: { "text-color": "#4a6a70", "text-halo-color": P.water, "text-halo-width": 1 } },
      { id: "place", type: "symbol", source: "omt", "source-layer": "place", filter: ["in", ["get", "class"], ["literal", ["suburb", "neighbourhood", "quarter", "town", "village"]]], layout: { "text-field": ["coalesce", ["get", "name:en"], ["get", "name"]], "text-font": ["Noto Sans Bold"], "text-size": ["interpolate", ["linear"], ["zoom"], 11, 11, 15, 16], "text-transform": "none" }, paint: { "text-color": P.label, "text-opacity": 0.55, "text-halo-color": P.land, "text-halo-width": 2 } },
    ],
  };
}
