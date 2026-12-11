import type { ExpressionSpecification, LayerSpecification, SourceSpecification, StyleSpecification } from "maplibre-gl";
import type { Place } from "@/data/types";

/**
 * "Diorama" map style on top of OpenFreeMap's free OpenMapTiles vector tiles (no API key).
 * Real geography (water, parks, roads, building footprints and heights), painted in a warm paper-model palette.
 */
export const PALETTE = {
  table: "#0f6e78",
  land: "#fbe7c6",
  land2: "#f8dcae",
  park: "#7fcf6a",
  wood: "#4fb86a",
  water: "#3fa9e6",
  road: "#ffffff",
  roadCase: "#e9b97a",
  roadMajor: "#ffb547",
  roadMajorCase: "#e07a1f",
  rail: "#8a6bd1",
  label: "#4a3020",
  bldLow: "#ffe1c4",
  bldHigh: "#ffb4a2",
};

/** Night palette: deep blue land, dark water, glowing amber streets and lit windows on taller buildings. */
export const NIGHT = {
  land: "#16213a",
  land2: "#1a2743",
  park: "#1d3b3a",
  wood: "#173330",
  water: "#0e3a66",
  road: "#3b4a6b",
  roadCase: "#22304d",
  roadMajor: "#ffb547",
  roadMajorCase: "#a8561a",
  rail: "#7d6cd6",
  label: "#d9e2f2",
};

type Paint = [layer: string, prop: string, value: unknown];

/** The paint values that change between day and night, so the map can switch with a smooth fade. */
export function themePaint(night: boolean, hills = false): Paint[] {
  const P = PALETTE, N = NIGHT;
  const major = ["motorway", "trunk", "primary"];
  const list: Paint[] = [
    ["bg", "background-color", night ? N.land : P.land],
    ["landuse", "fill-color", night
      ? ["match", ["get", "class"], ["residential", "suburb", "neighbourhood"], N.land2, ["commercial", "retail"], "#2a2a4a", "#1b2540"]
      : ["match", ["get", "class"], ["residential", "suburb", "neighbourhood"], P.land2, ["commercial", "retail"], "#ffd3b8", ["industrial"], "#e9d9f2", ["school", "college", "university", "hospital"], "#ffe7a3", "#f6dcb4"]],
    ["park", "fill-color", night ? N.park : P.park],
    ["park", "fill-outline-color", night ? N.park : "#5fb24f"],
    ["landcover", "fill-color", night ? ["match", ["get", "class"], "wood", N.wood, N.park] : ["match", ["get", "class"], "wood", P.wood, P.park]],
    ["water", "fill-color", night ? N.water : P.water],
    ["waterway", "line-color", night ? N.water : P.water],
    ["road-case", "line-color", ["match", ["get", "class"], major, night ? N.roadMajorCase : P.roadMajorCase, night ? N.roadCase : P.roadCase]],
    ["road", "line-color", ["match", ["get", "class"], major, night ? N.roadMajor : P.roadMajor, ["secondary"], night ? "#c98a3a" : "#ffe08a", night ? N.road : P.road]],
    ["rail", "line-color", night ? N.rail : P.rail],
    ["buildings", "fill-extrusion-color", night
      ? ["interpolate", ["linear"], ["coalesce", ["get", "render_height"], 6], 0, "#26324f", 15, "#34406a", 30, "#4a4f86", 80, "#7a6fd0"]
      : ["interpolate", ["linear"], ["coalesce", ["get", "render_height"], 6], 0, P.bldLow, 15, "#ffcfa8", 30, P.bldHigh, 80, "#e98aa0"]],
    ["road-name", "text-color", night ? "#c9d3e6" : "#6b4a2a"],
    ["road-name", "text-halo-color", night ? "#16213a" : "#ffffff"],
    ["water-name", "text-color", night ? "#8fc7ef" : "#0b4f7a"],
    ["water-name", "text-halo-color", night ? N.water : "#bfe6fa"],
    ["place", "text-color", night ? N.label : P.label],
    ["place", "text-halo-color", night ? N.land : P.land],
  ];
  if (hills) list.push(["hillshade", "hillshade-shadow-color", night ? "#0a1022" : "#b0703a"], ["hillshade", "hillshade-highlight-color", night ? "#2c3a5e" : "#fff8e8"]);
  return list;
}

export const themeSky = (night: boolean) => night
  ? { "sky-color": "#0b1230", "horizon-color": "#3a2f6b", "fog-color": "#1a2140", "sky-horizon-blend": 0.7, "horizon-fog-blend": 0.6, "fog-ground-blend": 0.85, "atmosphere-blend": 0 }
  : { "sky-color": "#6cc3ef", "horizon-color": "#d8f0fb", "fog-color": "#fdf1dc", "sky-horizon-blend": 0.6, "horizon-fog-blend": 0.6, "fog-ground-blend": 0.85, "atmosphere-blend": 0 };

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
    sky: themeSky(false),
    // Colour changes (day and night) fade over most of a second
    transition: { duration: 900, delay: 0 },
    light: { anchor: "map", color: "#fff1dc", intensity: 0.45, position: [1.4, 210, 35] },
    layers: [
      { id: "bg", type: "background", paint: { "background-color": P.land } },
      { id: "landuse", type: "fill", source: "omt", "source-layer": "landuse", paint: { "fill-color": ["match", ["get", "class"], ["residential", "suburb", "neighbourhood"], P.land2, ["commercial", "retail"], "#ffd3b8", ["industrial"], "#e9d9f2", ["school", "college", "university", "hospital"], "#ffe7a3", "#f6dcb4"], "fill-opacity": 0.75 } },
      { id: "park", type: "fill", source: "omt", "source-layer": "park", paint: { "fill-color": P.park, "fill-outline-color": "#5fb24f" } },
      { id: "landcover", type: "fill", source: "omt", "source-layer": "landcover", filter: ["in", ["get", "class"], ["literal", ["grass", "wood", "farmland", "scrub"]]], paint: { "fill-color": ["match", ["get", "class"], "wood", P.wood, P.park], "fill-opacity": 0.85 } },
      ...(opts.hills ? [{ id: "hillshade", type: "hillshade", source: "hillshade", paint: { "hillshade-shadow-color": "#b0703a", "hillshade-highlight-color": "#fff8e8", "hillshade-exaggeration": 0.45 } } as LayerSpecification] : []),
      { id: "water", type: "fill", source: "omt", "source-layer": "water", paint: { "fill-color": P.water } },
      { id: "waterway", type: "line", source: "omt", "source-layer": "waterway", paint: { "line-color": P.water, "line-width": ["interpolate", ["linear"], ["zoom"], 10, 1, 15, 8] } },
      { id: "road-case", type: "line", source: "omt", "source-layer": "transportation", filter: ["in", ["get", "class"], ["literal", ["motorway", "trunk", "primary", "secondary", "tertiary", "minor"]]], layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": ["match", ["get", "class"], ["motorway", "trunk", "primary"], P.roadMajorCase, P.roadCase], "line-width": ["interpolate", ["exponential", 1.6], ["zoom"], 10, 1, 16, ["match", ["get", "class"], ["motorway", "trunk", "primary"], 18, ["secondary", "tertiary"], 13, 8]] } },
      { id: "road", type: "line", source: "omt", "source-layer": "transportation", filter: ["in", ["get", "class"], ["literal", ["motorway", "trunk", "primary", "secondary", "tertiary", "minor"]]], layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": ["match", ["get", "class"], ["motorway", "trunk", "primary"], P.roadMajor, ["secondary"], "#ffe08a", P.road], "line-width": ["interpolate", ["exponential", 1.6], ["zoom"], 10, 0.5, 16, ["match", ["get", "class"], ["motorway", "trunk", "primary"], 14, ["secondary", "tertiary"], 10, 5]] } },
      { id: "rail", type: "line", source: "omt", "source-layer": "transportation", filter: ["==", ["get", "class"], "rail"], paint: { "line-color": P.rail, "line-width": 2.5, "line-dasharray": [3, 2] } },
      {
        id: "buildings", type: "fill-extrusion", source: "omt", "source-layer": "building", minzoom: 13,
        ...(keep ? { filter: keep } : {}),
        paint: {
          "fill-extrusion-color": ["interpolate", ["linear"], ["coalesce", ["get", "render_height"], 6], 0, P.bldLow, 15, "#ffcfa8", 30, P.bldHigh, 80, "#e98aa0"],
          "fill-extrusion-height": ["interpolate", ["linear"], ["zoom"], 13, 0, 14.5, ["*", 1.2, ["coalesce", ["get", "render_height"], 6]]],
          "fill-extrusion-base": ["coalesce", ["get", "render_min_height"], 0],
          "fill-extrusion-opacity": 0.95,
          "fill-extrusion-vertical-gradient": true,
        },
      },
      { id: "road-name", type: "symbol", source: "omt", "source-layer": "transportation_name", minzoom: 14, filter: ["in", ["get", "class"], ["literal", ["primary", "secondary", "tertiary", "minor"]]], layout: { "symbol-placement": "line", "text-field": ["coalesce", ["get", "name:en"], ["get", "name"]], "text-font": ["Noto Sans Regular"], "text-size": ["interpolate", ["linear"], ["zoom"], 15, 10.5, 18, 13], "text-letter-spacing": 0.04, "text-max-angle": 30 }, paint: { "text-color": "#6b4a2a", "text-halo-color": "#ffffff", "text-halo-width": 1.4 } },
      { id: "water-name", type: "symbol", source: "omt", "source-layer": "water_name", layout: { "text-field": ["get", "name:en"], "text-font": ["Noto Sans Italic"], "text-size": 13 }, paint: { "text-color": "#0b4f7a", "text-halo-color": "#bfe6fa", "text-halo-width": 1 } },
      { id: "place", type: "symbol", source: "omt", "source-layer": "place", filter: ["in", ["get", "class"], ["literal", ["suburb", "neighbourhood", "quarter", "town", "village"]]], layout: { "text-field": ["coalesce", ["get", "name:en"], ["get", "name"]], "text-font": ["Noto Sans Bold"], "text-size": ["interpolate", ["linear"], ["zoom"], 11, 11, 15, 16], "text-transform": "none" }, paint: { "text-color": P.label, "text-opacity": 0.7, "text-halo-color": P.land, "text-halo-width": 2 } },
    ],
  };
}
